import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Post, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { z } from "zod";
import { phoneSchema } from "@duct/validation";
import { PrismaService } from "../database/prisma.service";
import { Public } from "../auth/roles";
import { ZodPipe } from "../common/zod.pipe";
import { NotificationsService } from "../notifications/notifications.service";
import { BUSINESS } from "@duct/shared-config";
import { SchedulingService } from "./scheduling.service";

const digits = (s: string) => s.replace(/\D/g, "");
const cancelSchema = z.object({ phone: phoneSchema });
const rescheduleSchema = z.object({ phone: phoneSchema, scheduledAt: z.string().datetime() });

@ApiTags("scheduling")
@Public()
@Throttle({ default: { limit: 20, ttl: 60_000 } })
@Controller()
export class SchedulingController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scheduling: SchedulingService,
    private readonly notify: NotificationsService,
  ) {}

  @Get("availability")
  async availability(@Query("date") date: string, @Query("serviceSlug") serviceSlug?: string) {
    const duration = await this.scheduling.durationFor(serviceSlug ? [serviceSlug] : []);
    return this.scheduling.availability(date, duration);
  }

  /** Finds the booking only when the reference AND phone match. Mismatch looks exactly like not found. */
  private async owned(reference: string, phone: string) {
    const b = await this.prisma.booking.findUnique({ where: { reference }, include: { customer: true } });
    if (!b || digits(b.customer.phone) !== digits(phone)) throw new NotFoundException("Booking not found");
    return b;
  }

  @Post("bookings/:reference/cancel")
  async cancel(@Param("reference") reference: string, @Body(new ZodPipe(cancelSchema)) body: z.infer<typeof cancelSchema>) {
    const b = await this.owned(reference, body.phone);
    if (b.status === "CANCELLED") return { reference, status: "CANCELLED" };
    if (b.status === "IN_PROGRESS" || b.status === "COMPLETED") throw new BadRequestException("This booking can no longer be cancelled online. Please call us.");
    await this.prisma.booking.update({ where: { id: b.id }, data: { status: "CANCELLED" } });
    await this.notify.notify(BUSINESS.email, `Booking ${reference} cancelled by customer`, { reference });
    return { reference, status: "CANCELLED" };
  }

  /** A reschedule goes back to PENDING: staff must confirm the new time. The technician is released. */
  @Post("bookings/:reference/reschedule")
  async reschedule(@Param("reference") reference: string, @Body(new ZodPipe(rescheduleSchema)) body: z.infer<typeof rescheduleSchema>) {
    const b = await this.owned(reference, body.phone);
    if (["CANCELLED", "IN_PROGRESS", "COMPLETED"].includes(b.status)) throw new BadRequestException("This booking cannot be rescheduled online. Please call us.");
    if (new Date(body.scheduledAt).getTime() < Date.now()) throw new BadRequestException("Requested time is in the past");
    const ok = await this.scheduling.isSlotAvailable(body.scheduledAt, b.durationMin);
    if (ok === false) throw new BadRequestException("That time is not available. Please choose another slot.");
    await this.prisma.booking.update({ where: { id: b.id }, data: { scheduledAt: new Date(body.scheduledAt), status: "PENDING", technicianId: null } });
    await this.notify.notify(BUSINESS.email, `Booking ${reference} reschedule request`, { reference, scheduledAt: body.scheduledAt });
    return { reference, status: "PENDING", message: "New time requested. We will contact you to confirm." };
  }
}
