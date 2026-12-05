import {
  BadRequestException, Body, Controller, Get, NotFoundException, Param, Post, Put, Query, Req, Res, StreamableFile, UploadedFile, UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import type { Request, Response } from "express";
import { memoryStorage } from "multer";
import { z } from "zod";
import { BUSINESS } from "@duct/shared-config";
import { PrismaService } from "../database/prisma.service";
import { AuditService } from "../audit/audit.service";
import { NotificationsService } from "../notifications/notifications.service";
import { Roles, type AuthUser } from "../auth/roles";
import { ZodPipe } from "../common/zod.pipe";
import { MAX_UPLOAD_BYTES, StorageService } from "../storage/storage.service";
import { dubaiToUtc } from "../scheduling/slots";
import { freshChecklist, mergeChecklist, type ChecklistItem } from "./checklist";

type AuthedReq = Request & { user: AuthUser };

const reportSchema = z.object({
  checklist: z.array(z.object({ label: z.string().max(200), done: z.boolean() })).max(50).optional(),
  workNotes: z.string().trim().max(4000).optional(),
  signatureName: z.string().trim().min(2).max(100).optional(),
});
const MAX_PHOTOS_PER_KIND = 15;

@ApiTags("technician")
@ApiBearerAuth()
@Roles("TECHNICIAN", "SUPER_ADMIN", "ADMIN", "MANAGER")
@Controller("tech")
export class TechController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly notify: NotificationsService,
    private readonly storage: StorageService,
  ) {}

  /** A technician can only reach bookings assigned to them. Staff roles can reach any job. */
  private async job(id: string, user: AuthUser) {
    const where = user.role === "TECHNICIAN" ? { id, technicianId: user.id } : { id };
    const b = await this.prisma.booking.findFirst({
      where,
      include: { customer: { select: { name: true, phone: true } }, items: { include: { service: { select: { name: true } } } }, location: { select: { name: true } }, report: true, photos: { orderBy: { createdAt: "asc" } } },
    });
    if (!b) throw new NotFoundException();
    return b;
  }

  private shape(b: Awaited<ReturnType<TechController["job"]>>) {
    const place = [b.address, b.location?.name, "Dubai"].filter(Boolean).join(", ");
    return {
      id: b.id,
      reference: b.reference,
      status: b.status,
      scheduledAt: b.scheduledAt,
      durationMin: b.durationMin,
      propertyType: b.propertyType,
      services: b.items.map((i) => i.service.name),
      customer: b.customer, // name and phone only, for the assigned job
      address: b.address,
      area: b.location?.name ?? null,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`,
      customerNotes: b.customerNotes,
      report: b.report ? { checklist: b.report.checklist as unknown as ChecklistItem[], workNotes: b.report.workNotes, signatureName: b.report.signatureName, signedAt: b.report.signedAt, startedAt: b.report.startedAt, completedAt: b.report.completedAt } : null,
      photos: b.photos.map((p) => ({ id: p.id, kind: p.kind, createdAt: p.createdAt })),
    };
  }

  @Get("jobs")
  async jobs(@Query("date") date: string | undefined, @Req() req: AuthedReq) {
    const day = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : new Date(Date.now() + 4 * 3600_000).toISOString().slice(0, 10);
    const start = dubaiToUtc(day, 0);
    const where: Record<string, unknown> = { scheduledAt: { gte: start, lt: new Date(start.getTime() + 864e5) }, technicianId: req.user.role === "TECHNICIAN" ? req.user.id : { not: null }, status: { not: "CANCELLED" } };
    const rows = await this.prisma.booking.findMany({
      where,
      orderBy: { scheduledAt: "asc" },
      include: { customer: { select: { name: true, phone: true } }, items: { include: { service: { select: { name: true } } } }, location: { select: { name: true } }, report: true, photos: true },
    });
    return { date: day, jobs: rows.map((b) => this.shape(b)) };
  }

  @Get("jobs/:id")
  async detail(@Param("id") id: string, @Req() req: AuthedReq) {
    return this.shape(await this.job(id, req.user));
  }

  @Post("jobs/:id/start")
  async start(@Param("id") id: string, @Req() req: AuthedReq) {
    const b = await this.job(id, req.user);
    if (!["CONFIRMED", "ASSIGNED"].includes(b.status)) throw new BadRequestException(`A ${b.status} job cannot be started`);
    await this.prisma.$transaction([
      this.prisma.booking.update({ where: { id }, data: { status: "IN_PROGRESS" } }),
      this.prisma.jobReport.upsert({ where: { bookingId: id }, create: { bookingId: id, checklist: freshChecklist() as never, startedAt: new Date() }, update: { startedAt: new Date() } }),
    ]);
    await this.audit.log(req.user.id, "job.start", "Booking", id, undefined, req.ip);
    return this.shape(await this.job(id, req.user));
  }

  @Put("jobs/:id/report")
  async saveReport(@Param("id") id: string, @Body(new ZodPipe(reportSchema)) body: z.infer<typeof reportSchema>, @Req() req: AuthedReq) {
    const b = await this.job(id, req.user);
    if (b.status !== "IN_PROGRESS" || !b.report) throw new BadRequestException("Start the job before filling in the report");
    const checklist = body.checklist ? mergeChecklist(b.report.checklist as unknown as ChecklistItem[], body.checklist) : undefined;
    await this.prisma.jobReport.update({
      where: { bookingId: id },
      data: {
        ...(checklist ? { checklist: checklist as never } : {}),
        ...(body.workNotes !== undefined ? { workNotes: body.workNotes } : {}),
        ...(body.signatureName ? { signatureName: body.signatureName, signedAt: new Date() } : {}),
      },
    });
    return this.shape(await this.job(id, req.user));
  }

  @Post("jobs/:id/photos")
  @UseInterceptors(FileInterceptor("file", { storage: memoryStorage(), limits: { fileSize: MAX_UPLOAD_BYTES, files: 1 } }))
  async uploadPhoto(@Param("id") id: string, @Query("kind") kind: string, @UploadedFile() file: { buffer: Buffer } | undefined, @Req() req: AuthedReq) {
    if (kind !== "BEFORE" && kind !== "AFTER") throw new BadRequestException("kind must be BEFORE or AFTER");
    if (!file) throw new BadRequestException("No file uploaded");
    const b = await this.job(id, req.user);
    if (b.status !== "IN_PROGRESS") throw new BadRequestException("Photos can only be added while the job is in progress");
    if (b.photos.filter((p) => p.kind === kind).length >= MAX_PHOTOS_PER_KIND) throw new BadRequestException(`At most ${MAX_PHOTOS_PER_KIND} ${kind.toLowerCase()} photos per job`);
    const saved = await this.storage.saveImage(file.buffer);
    const p = await this.prisma.jobPhoto.create({ data: { bookingId: id, kind, mime: saved.mime, sizeBytes: saved.sizeBytes, storedName: saved.storedName, uploadedById: req.user.id } });
    await this.audit.log(req.user.id, "job.photo", "Booking", id, { kind, photoId: p.id }, req.ip);
    return { id: p.id, kind: p.kind };
  }

  @Get("jobs/:id/photos/:photoId")
  async photo(@Param("id") id: string, @Param("photoId") photoId: string, @Req() req: AuthedReq, @Res({ passthrough: true }) res: Response) {
    await this.job(id, req.user);
    const p = await this.prisma.jobPhoto.findFirst({ where: { id: photoId, bookingId: id } });
    if (!p) throw new NotFoundException();
    res.set({ "Content-Type": p.mime, "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" });
    return new StreamableFile(await this.storage.read(p.storedName));
  }

  @Post("jobs/:id/complete")
  async complete(@Param("id") id: string, @Req() req: AuthedReq) {
    const b = await this.job(id, req.user);
    if (b.status !== "IN_PROGRESS" || !b.report) throw new BadRequestException("Only a job in progress can be completed");
    const items = b.report.checklist as unknown as ChecklistItem[];
    if (!items.every((i) => i.done)) throw new BadRequestException("Complete every checklist item first");
    if (!b.photos.some((p) => p.kind === "BEFORE") || !b.photos.some((p) => p.kind === "AFTER")) throw new BadRequestException("Add at least one before photo and one after photo");
    await this.prisma.$transaction([
      this.prisma.booking.update({ where: { id }, data: { status: "COMPLETED" } }),
      this.prisma.jobReport.update({ where: { bookingId: id }, data: { completedAt: new Date() } }),
    ]);
    await this.audit.log(req.user.id, "job.complete", "Booking", id, undefined, req.ip);
    await this.notify.notify(BUSINESS.email, `Job ${b.reference} completed`, { reference: b.reference });
    return this.shape(await this.job(id, req.user));
  }
}
