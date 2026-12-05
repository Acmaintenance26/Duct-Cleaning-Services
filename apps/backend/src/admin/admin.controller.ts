import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Query, Req } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import * as argon2 from "argon2";
import type { Request } from "express";
import {
  blogUpsertSchema, bookingUpdateSchema, enquiryUpdateSchema, paginationSchema, pricingRuleSchema, serviceUpsertSchema,
} from "@duct/validation";
import { PrismaService } from "../database/prisma.service";
import { SchedulingService } from "../scheduling/scheduling.service";
import { AuditService } from "../audit/audit.service";
import { Roles, type AuthUser } from "./../auth/roles";
import { ZodPipe } from "../common/zod.pipe";
import { z } from "zod";

type AuthedReq = Request & { user: AuthUser };

@ApiTags("admin")
@ApiBearerAuth()
@Roles("SUPER_ADMIN", "ADMIN", "MANAGER", "TECHNICIAN")
@Controller("admin")
export class AdminController {
  constructor(private readonly prisma: PrismaService, private readonly audit: AuditService, private readonly scheduling: SchedulingService) {}

  // ---------- dashboard ----------
  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Get("dashboard")
  async dashboard() {
    const count = (status: string) => this.prisma.booking.count({ where: { status: status as never } });
    const [total, pending, confirmed, completed, cancelled, newEnquiries, pendingQuotes, recent, popular] = await Promise.all([
      this.prisma.booking.count(),
      count("PENDING"),
      count("CONFIRMED"),
      count("COMPLETED"),
      count("CANCELLED"),
      this.prisma.enquiry.count({ where: { status: "NEW" } }),
      this.prisma.quotation.count({ where: { status: { in: ["ESTIMATE", "SENT"] } } }),
      this.prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
      this.prisma.bookingItem.groupBy({ by: ["serviceId"], _count: { serviceId: true }, orderBy: { _count: { serviceId: "desc" } }, take: 5 }),
    ]);
    // Revenue is intentionally absent: no payment data is stored, so no figure is shown.
    return { totals: { total, pending, confirmed, completed, cancelled, newEnquiries, pendingQuotes }, revenue: null, popularServices: popular, recentActivity: recent };
  }

  // ---------- bookings ----------
  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER", "TECHNICIAN")
  @Get("bookings")
  async bookings(@Query() q: Record<string, string>, @Req() req: AuthedReq) {
    const { page, limit } = paginationSchema.parse(q);
    const where: Record<string, unknown> = {};
    if (q.status) where.status = q.status;
    if (q.serviceSlug) where.items = { some: { service: { slug: q.serviceSlug } } };
    if (q.from || q.to) where.scheduledAt = { ...(q.from ? { gte: new Date(q.from) } : {}), ...(q.to ? { lte: new Date(q.to) } : {}) };
    if (q.search) where.OR = [{ reference: { contains: q.search, mode: "insensitive" } }, { customer: { name: { contains: q.search, mode: "insensitive" } } }, { customer: { phone: { contains: q.search } } }];
    if (req.user.role === "TECHNICIAN") where.technicianId = req.user.id;
    const [data, total] = await Promise.all([
      this.prisma.booking.findMany({ where, include: { customer: true, items: { include: { service: true } }, technician: { select: { id: true, name: true } } }, orderBy: { scheduledAt: "desc" }, skip: (page - 1) * limit, take: limit }),
      this.prisma.booking.count({ where }),
    ]);
    return { data, meta: { page, limit, total } };
  }

  @Get("bookings/:id")
  async booking(@Param("id") id: string, @Req() req: AuthedReq) {
    const b = await this.prisma.booking.findUnique({ where: { id }, include: { customer: true, items: { include: { service: true } }, location: true } });
    if (!b || (req.user.role === "TECHNICIAN" && b.technicianId !== req.user.id)) throw new NotFoundException();
    return b;
  }

  @Patch("bookings/:id")
  async updateBooking(@Param("id") id: string, @Body(new ZodPipe(bookingUpdateSchema)) body: z.infer<typeof bookingUpdateSchema>, @Req() req: AuthedReq) {
    const existing = await this.prisma.booking.findUnique({ where: { id } });
    if (!existing || (req.user.role === "TECHNICIAN" && existing.technicianId !== req.user.id)) throw new NotFoundException();
    // technicians may only change status; everyone else goes through the conflict-checked update
    const patch = req.user.role === "TECHNICIAN" ? { status: body.status } : { ...body, scheduledAt: body.scheduledAt ? new Date(body.scheduledAt) : undefined };
    const updated = await this.scheduling.applyUpdate(id, patch);
    await this.audit.log(req.user.id, "booking.update", "Booking", id, body, req.ip);
    return updated;
  }

  // ---------- customers / enquiries ----------
  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Get("customers")
  async customers(@Query() q: Record<string, string>) {
    const { page, limit } = paginationSchema.parse(q);
    const where = q.search ? { OR: [{ name: { contains: q.search, mode: "insensitive" as const } }, { phone: { contains: q.search } }] } : {};
    const [data, total] = await Promise.all([this.prisma.customer.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit }), this.prisma.customer.count({ where })]);
    return { data, meta: { page, limit, total } };
  }

  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Get("customers/:id")
  async customer(@Param("id") id: string) {
    const c = await this.prisma.customer.findUnique({ where: { id }, include: { bookings: true, enquiries: true } });
    if (!c) throw new NotFoundException();
    return c;
  }

  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Get("enquiries")
  async enquiries(@Query() q: Record<string, string>) {
    const { page, limit } = paginationSchema.parse(q);
    const where = q.status ? { status: q.status as never } : {};
    const [data, total] = await Promise.all([this.prisma.enquiry.findMany({ where, orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit, include: { service: true } }), this.prisma.enquiry.count({ where })]);
    return { data, meta: { page, limit, total } };
  }

  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Patch("enquiries/:id")
  async updateEnquiry(@Param("id") id: string, @Body(new ZodPipe(enquiryUpdateSchema)) body: { status: string }, @Req() req: AuthedReq) {
    const e = await this.prisma.enquiry.update({ where: { id }, data: { status: body.status as never } });
    await this.audit.log(req.user.id, "enquiry.update", "Enquiry", id, body, req.ip);
    return e;
  }

  // ---------- services ----------
  @Roles("SUPER_ADMIN", "ADMIN")
  @Get("services")
  allServices() {
    return this.prisma.service.findMany({ orderBy: { sortOrder: "asc" } });
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Post("services")
  async createService(@Body(new ZodPipe(serviceUpsertSchema)) body: z.infer<typeof serviceUpsertSchema>, @Req() req: AuthedReq) {
    const s = await this.prisma.service.create({ data: body as never });
    await this.audit.log(req.user.id, "service.create", "Service", s.id, body, req.ip);
    return s;
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Patch("services/:id")
  async updateService(@Param("id") id: string, @Body(new ZodPipe(serviceUpsertSchema.partial())) body: Partial<z.infer<typeof serviceUpsertSchema>>, @Req() req: AuthedReq) {
    const s = await this.prisma.service.update({ where: { id }, data: body as never });
    await this.audit.log(req.user.id, "service.update", "Service", id, body, req.ip);
    return s;
  }

  // ---------- pricing ----------
  @Roles("SUPER_ADMIN", "ADMIN")
  @Get("pricing")
  pricing() {
    return this.prisma.pricingRule.findMany({ include: { service: { select: { name: true, slug: true } } } });
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Post("pricing")
  async createRule(@Body(new ZodPipe(pricingRuleSchema)) body: z.infer<typeof pricingRuleSchema>, @Req() req: AuthedReq) {
    const r = await this.prisma.pricingRule.create({ data: body as never });
    await this.audit.log(req.user.id, "pricing.create", "PricingRule", r.id, body, req.ip);
    return r;
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Patch("pricing/:id")
  async updateRule(@Param("id") id: string, @Body(new ZodPipe(pricingRuleSchema.partial())) body: Partial<z.infer<typeof pricingRuleSchema>>, @Req() req: AuthedReq) {
    const r = await this.prisma.pricingRule.update({ where: { id }, data: body as never });
    await this.audit.log(req.user.id, "pricing.update", "PricingRule", id, body, req.ip);
    return r;
  }

  // ---------- reviews ----------
  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Get("reviews")
  reviews() {
    return this.prisma.review.findMany({ orderBy: { createdAt: "desc" } });
  }

  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Patch("reviews/:id")
  async approveReview(@Param("id") id: string, @Body(new ZodPipe(z.object({ isApproved: z.boolean(), verified: z.boolean().optional() }))) body: { isApproved: boolean; verified?: boolean }, @Req() req: AuthedReq) {
    const r = await this.prisma.review.update({ where: { id }, data: body });
    await this.audit.log(req.user.id, "review.moderate", "Review", id, body, req.ip);
    return r;
  }

  // ---------- blog ----------
  @Roles("SUPER_ADMIN", "ADMIN")
  @Get("blog")
  allPosts() {
    return this.prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Post("blog")
  async createPost(@Body(new ZodPipe(blogUpsertSchema)) body: z.infer<typeof blogUpsertSchema>, @Req() req: AuthedReq) {
    const p = await this.prisma.blogPost.create({ data: { ...body, authorId: req.user.id, publishedAt: body.status === "PUBLISHED" ? new Date() : null } });
    await this.audit.log(req.user.id, "blog.create", "BlogPost", p.id, { slug: body.slug }, req.ip);
    return p;
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Patch("blog/:id")
  async updatePost(@Param("id") id: string, @Body(new ZodPipe(blogUpsertSchema.partial())) body: Partial<z.infer<typeof blogUpsertSchema>>, @Req() req: AuthedReq) {
    const p = await this.prisma.blogPost.update({ where: { id }, data: { ...body, ...(body.status === "PUBLISHED" ? { publishedAt: new Date() } : {}) } });
    await this.audit.log(req.user.id, "blog.update", "BlogPost", id, { slug: body.slug }, req.ip);
    return p;
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Delete("blog/:id")
  async deletePost(@Param("id") id: string, @Req() req: AuthedReq) {
    await this.prisma.blogPost.delete({ where: { id } });
    await this.audit.log(req.user.id, "blog.delete", "BlogPost", id, undefined, req.ip);
    return { deleted: true };
  }

  @Roles("SUPER_ADMIN", "ADMIN", "MANAGER")
  @Get("technicians")
  technicians() {
    return this.prisma.user.findMany({ where: { isActive: true, role: { name: "TECHNICIAN" } }, select: { id: true, name: true } });
  }

  // ---------- users (super admin only) ----------
  @Roles("SUPER_ADMIN")
  @Get("users")
  users() {
    return this.prisma.user.findMany({ select: { id: true, email: true, name: true, isActive: true, role: { select: { name: true } }, lastLoginAt: true } });
  }

  @Roles("SUPER_ADMIN")
  @Post("users")
  async createUser(
    @Body(new ZodPipe(z.object({ email: z.string().email(), name: z.string().min(2), password: z.string().min(12).max(200), role: z.enum(["ADMIN", "MANAGER", "TECHNICIAN"]) })))
    body: { email: string; name: string; password: string; role: string },
    @Req() req: AuthedReq,
  ) {
    const role = await this.prisma.role.findUnique({ where: { name: body.role } });
    if (!role) throw new NotFoundException("Role not found");
    const u = await this.prisma.user.create({ data: { email: body.email.toLowerCase(), name: body.name, passwordHash: await argon2.hash(body.password), roleId: role.id } });
    await this.audit.log(req.user.id, "user.create", "User", u.id, { email: u.email, role: body.role }, req.ip);
    return { id: u.id, email: u.email };
  }

  @Roles("SUPER_ADMIN", "ADMIN")
  @Get("audit-logs")
  async auditLogs(@Query() q: Record<string, string>) {
    const { page, limit } = paginationSchema.parse(q);
    const [data, total] = await Promise.all([this.prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit }), this.prisma.auditLog.count()]);
    return { data, meta: { page, limit, total } };
  }
}
