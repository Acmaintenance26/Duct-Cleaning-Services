import { BadRequestException, ConflictException, Global, Injectable, Module, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import { DUBAI_OFFSET_HOURS, dubaiToUtc, generateSlots, overlaps, type Slot } from "./slots";

/** Booking statuses that occupy a technician's time. PENDING requests do not block anyone. */
export const BLOCKING = ["CONFIRMED", "ASSIGNED", "IN_PROGRESS"] as const;

const num = (v: string | undefined, d: number) => (v && Number.isFinite(Number(v)) ? Number(v) : d);

@Injectable()
export class SchedulingService {
  constructor(private readonly prisma: PrismaService) {}

  config() {
    return {
      openHour: num(process.env.BOOKING_OPEN_HOUR, 9),
      closeHour: num(process.env.BOOKING_CLOSE_HOUR, 18),
      stepMin: num(process.env.BOOKING_STEP_MIN, 60),
      defaultDurationMin: num(process.env.BOOKING_DEFAULT_DURATION_MIN, 120),
    };
  }

  private activeTechnicians() {
    return this.prisma.user.findMany({ where: { isActive: true, role: { name: "TECHNICIAN" } }, select: { id: true, name: true } });
  }

  async durationFor(serviceSlugs: string[]): Promise<number> {
    const cfg = this.config();
    if (!serviceSlugs.length) return cfg.defaultDurationMin;
    const services = await this.prisma.service.findMany({ where: { slug: { in: serviceSlugs } }, select: { durationMin: true } });
    return Math.max(cfg.defaultDurationMin, ...services.map((s) => s.durationMin ?? 0));
  }

  /** Real availability: a slot is returned only if at least one active technician is free. No technicians means no slots. */
  async availability(date: string, durationMin?: number): Promise<{ date: string; live: true; slots: Slot[]; reason?: string }> {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new BadRequestException("date must be YYYY-MM-DD");
    const cfg = this.config();
    const technicians = await this.activeTechnicians();
    if (!technicians.length) return { date, live: true, slots: [], reason: "NO_TECHNICIANS_CONFIGURED" };
    const dayStart = dubaiToUtc(date, 0);
    const dayEnd = new Date(dayStart.getTime() + 24 * 3600_000);
    const busyRows = await this.prisma.booking.findMany({
      where: { technicianId: { in: technicians.map((t) => t.id) }, status: { in: [...BLOCKING] }, scheduledAt: { gte: new Date(dayStart.getTime() - 12 * 3600_000), lt: dayEnd } },
      select: { technicianId: true, scheduledAt: true, durationMin: true },
    });
    const slots = generateSlots({
      date,
      openHour: cfg.openHour,
      closeHour: cfg.closeHour,
      stepMin: cfg.stepMin,
      durationMin: durationMin ?? cfg.defaultDurationMin,
      now: new Date(),
      technicians: technicians.map((t) => ({
        id: t.id,
        busy: busyRows
          .filter((b) => b.technicianId === t.id)
          .map((b) => ({ start: b.scheduledAt, end: new Date(b.scheduledAt.getTime() + b.durationMin * 60_000) })),
      })),
    });
    return { date, live: true, slots, ...(slots.length ? {} : { reason: "FULLY_BOOKED_OR_CLOSED" }) };
  }

  /** True when a requested start is a genuinely available slot. If no technicians exist, the request is accepted as a plain request. */
  async isSlotAvailable(startIso: string, durationMin: number): Promise<boolean | "NO_TECHNICIANS"> {
    const technicians = await this.activeTechnicians();
    if (!technicians.length) return "NO_TECHNICIANS";
    const start = new Date(startIso);
    const local = new Date(start.getTime() + DUBAI_OFFSET_HOURS * 3600_000).toISOString().slice(0, 10);
    const { slots } = await this.availability(local, durationMin);
    return slots.some((s) => s.start === start.toISOString());
  }

  /** Update a booking, refusing double-booking a technician. Runs in a serialisable transaction. */
  async applyUpdate(id: string, patch: { status?: string; scheduledAt?: Date; technicianId?: string | null; internalNotes?: string }) {
    return this.prisma.$transaction(
      async (tx) => {
        const cur = await tx.booking.findUnique({ where: { id } });
        if (!cur) throw new NotFoundException();
        const technicianId = patch.technicianId === undefined ? cur.technicianId : patch.technicianId;
        const scheduledAt = patch.scheduledAt ?? cur.scheduledAt;
        let status = (patch.status ?? cur.status) as string;
        if (patch.technicianId && !patch.status && cur.status === "PENDING") status = "ASSIGNED";
        if (technicianId && (BLOCKING as readonly string[]).includes(status)) {
          const me = { start: scheduledAt, end: new Date(scheduledAt.getTime() + cur.durationMin * 60_000) };
          const others = await tx.booking.findMany({
            where: { technicianId, id: { not: id }, status: { in: [...BLOCKING] }, scheduledAt: { gte: new Date(me.start.getTime() - 24 * 3600_000), lt: new Date(me.end.getTime() + 24 * 3600_000) } },
            select: { scheduledAt: true, durationMin: true, reference: true },
          });
          const clash = others.find((o) => overlaps(me, { start: o.scheduledAt, end: new Date(o.scheduledAt.getTime() + o.durationMin * 60_000) }));
          if (clash) throw new ConflictException(`Technician already has booking ${clash.reference} at that time`);
        }
        return tx.booking.update({
          where: { id },
          data: { status: status as never, scheduledAt, technicianId, ...(patch.internalNotes !== undefined ? { internalNotes: patch.internalNotes } : {}) },
        });
      },
      { isolationLevel: "Serializable" },
    );
  }
}

@Global()
@Module({ providers: [SchedulingService], exports: [SchedulingService] })
export class SchedulingModule {}
