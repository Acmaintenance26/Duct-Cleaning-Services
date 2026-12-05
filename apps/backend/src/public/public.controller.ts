import { BadRequestException, Body, ConflictException, Controller, NotFoundException, Post, Req } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { randomBytes } from "crypto";
import type { Request } from "express";
import { bookingSchema, contactSchema, enquirySchema, type BookingInput, type EnquiryInput } from "@duct/validation";
import { BUSINESS } from "@duct/shared-config";
import { PrismaService } from "../database/prisma.service";
import { Public } from "../auth/roles";
import { ZodPipe } from "../common/zod.pipe";
import { TurnstileService } from "../common/turnstile";
import { NotificationsService } from "../notifications/notifications.service";
import { SchedulingService } from "../scheduling/scheduling.service";

const newReference = () => `DC-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;

@ApiTags("public")
@Public()
@Throttle({ default: { limit: 10, ttl: 60_000 } })
@Controller()
export class PublicController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly turnstile: TurnstileService,
    private readonly notify: NotificationsService,
    private readonly scheduling: SchedulingService,
  ) {}

  private async upsertCustomer(name: string, phone: string, email?: string) {
    const existing = await this.prisma.customer.findFirst({ where: { phone } });
    if (existing) return existing;
    return this.prisma.customer.create({ data: { name, phone, email: email ?? null } });
  }

  @Post("enquiries")
  async enquiry(@Body(new ZodPipe(enquirySchema)) body: EnquiryInput) {
    await this.turnstile.verify(body.turnstileToken);
    const customer = await this.upsertCustomer(body.name, body.phone, body.email);
    const service = body.serviceSlug ? await this.prisma.service.findUnique({ where: { slug: body.serviceSlug } }) : null;
    const location = body.locationSlug ? await this.prisma.location.findUnique({ where: { slug: body.locationSlug } }) : null;
    const e = await this.prisma.enquiry.create({
      data: {
        customerId: customer.id,
        name: body.name,
        phone: body.phone,
        email: body.email ?? null,
        serviceId: service?.id ?? null,
        locationId: location?.id ?? null,
        message: body.message ?? null,
        source: body.source ?? "website",
      },
    });
    await this.notify.notify(BUSINESS.email, "New enquiry", { id: e.id, name: body.name, phone: body.phone, service: body.serviceSlug });
    return { id: e.id, status: "RECEIVED" };
  }

  @Post("bookings")
  async booking(@Body(new ZodPipe(bookingSchema)) body: BookingInput) {
    await this.turnstile.verify(body.turnstileToken);
    if (new Date(body.scheduledAt).getTime() < Date.now()) throw new BadRequestException("Requested time is in the past");

    const slugs = [...new Set(body.items.map((i) => i.serviceSlug))];
    const services = await this.prisma.service.findMany({ where: { slug: { in: slugs }, isActive: true } });
    if (services.length !== slugs.length) throw new NotFoundException("One or more services not found");
    const bySlug = new Map(services.map((s) => [s.slug, s.id]));

    const durationMin = await this.scheduling.durationFor(slugs);
    const slotOk = await this.scheduling.isSlotAvailable(body.scheduledAt, durationMin);
    if (slotOk === false) throw new ConflictException("That time slot is no longer available. Please choose another.");

    const customer = await this.upsertCustomer(body.name, body.phone, body.email);
    const location = body.locationSlug ? await this.prisma.location.findUnique({ where: { slug: body.locationSlug } }) : null;

    const booking = await this.prisma.booking.create({
      data: {
        reference: newReference(),
        customerId: customer.id,
        locationId: location?.id ?? null,
        propertyType: body.propertyType,
        address: body.address ?? null,
        scheduledAt: new Date(body.scheduledAt),
        durationMin,
        customerNotes: body.customerNotes ?? null,
        items: {
          create: body.items.map((i) => ({
            serviceId: bySlug.get(i.serviceSlug)!,
            quantity: i.quantity,
            vents: i.vents ?? null,
            rooms: i.rooms ?? null,
            areaSqm: i.areaSqm ?? null,
          })),
        },
      },
    });
    await this.notify.notify(BUSINESS.email, `New booking request ${booking.reference}`, { reference: booking.reference, phone: body.phone });
    // The booking is a REQUEST (PENDING). It is not a confirmation until staff confirm it.
    return { reference: booking.reference, status: booking.status, message: "Request received. We will contact you to confirm." };
  }

  @Post("contact")
  async contact(@Body(new ZodPipe(contactSchema)) body: { name: string; email?: string; phone?: string; message: string; turnstileToken?: string }, @Req() _req: Request) {
    await this.turnstile.verify(body.turnstileToken);
    const m = await this.prisma.contactMessage.create({ data: { name: body.name, email: body.email ?? null, phone: body.phone ?? null, message: body.message } });
    await this.notify.notify(BUSINESS.email, "New contact message", { id: m.id, name: body.name });
    return { id: m.id, status: "RECEIVED" };
  }
}
