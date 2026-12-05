import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as argon2 from "argon2";
import { createHash, randomBytes } from "crypto";
import { PrismaService } from "../database/prisma.service";
import { StorageService } from "../storage/storage.service";

const REFRESH_DAYS = 14;
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");
const digits = (s: string) => s.replace(/\D/g, "");
// A real argon2 hash of a throwaway string: used so login time does not reveal whether an email exists.
let dummyHash: Promise<string> | null = null;
const getDummy = () => (dummyHash ??= argon2.hash(randomBytes(16).toString("hex")));

export interface PortalPayload {
  sub: string;
  aud: "customer";
}

/** Customer tokens use a different signing secret from staff tokens, so one can never be accepted as the other. */
export const portalSecret = () => `${process.env.JWT_ACCESS_SECRET}:customer`;

@Injectable()
export class PortalService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService, private readonly storage: StorageService) {}

  private async issue(account: { id: string; email: string; name: string }) {
    const accessToken = await this.jwt.signAsync({ sub: account.id, aud: "customer" } satisfies PortalPayload, { secret: portalSecret(), expiresIn: "30m" });
    const refreshToken = randomBytes(48).toString("hex");
    await this.prisma.customerRefreshToken.create({
      data: { accountId: account.id, tokenHash: hashToken(refreshToken), expiresAt: new Date(Date.now() + REFRESH_DAYS * 864e5) },
    });
    return { accessToken, refreshToken, account: { id: account.id, email: account.email, name: account.name } };
  }

  async register(name: string, email: string, password: string) {
    const exists = await this.prisma.customerAccount.findUnique({ where: { email: email.toLowerCase() } });
    if (exists) throw new ConflictException("An account with this email already exists");
    const acc = await this.prisma.customerAccount.create({ data: { name, email: email.toLowerCase(), passwordHash: await argon2.hash(password) } });
    return this.issue(acc);
  }

  async login(email: string, password: string) {
    const acc = await this.prisma.customerAccount.findUnique({ where: { email: email.toLowerCase() } });
    let ok = false;
    try {
      ok = await argon2.verify(acc?.passwordHash ?? (await getDummy()), password);
    } catch {
      ok = false;
    }
    if (!acc || !acc.isActive || !ok) throw new UnauthorizedException("Invalid email or password");
    await this.prisma.customerAccount.update({ where: { id: acc.id }, data: { lastLoginAt: new Date() } });
    return this.issue(acc);
  }

  async refresh(token: string) {
    const rec = await this.prisma.customerRefreshToken.findUnique({ where: { tokenHash: hashToken(token) }, include: { account: true } });
    if (!rec || rec.revokedAt || rec.expiresAt < new Date() || !rec.account.isActive) throw new UnauthorizedException();
    await this.prisma.customerRefreshToken.update({ where: { id: rec.id }, data: { revokedAt: new Date() } });
    return this.issue(rec.account);
  }

  async logout(token?: string) {
    if (!token) return;
    await this.prisma.customerRefreshToken.updateMany({ where: { tokenHash: hashToken(token), revokedAt: null }, data: { revokedAt: new Date() } });
  }

  async me(accountId: string) {
    const a = await this.prisma.customerAccount.findUnique({ where: { id: accountId }, include: { customer: { select: { name: true, phone: true } } } });
    if (!a) throw new UnauthorizedException();
    return { id: a.id, email: a.email, name: a.name, linked: !!a.customerId, phone: a.customer?.phone ?? null };
  }

  /** Attach a booking's customer record to this account, only when reference AND phone match. */
  async linkBooking(accountId: string, reference: string, phone: string) {
    const b = await this.prisma.booking.findUnique({ where: { reference: reference.toUpperCase() }, include: { customer: true } });
    if (!b || digits(b.customer.phone) !== digits(phone)) throw new NotFoundException("Booking not found");
    const acc = await this.prisma.customerAccount.findUnique({ where: { id: accountId } });
    if (!acc) throw new UnauthorizedException();
    if (acc.customerId && acc.customerId !== b.customerId) throw new ConflictException("This account is already linked to a different phone number. Please contact us.");
    const taken = await this.prisma.customerAccount.findUnique({ where: { customerId: b.customerId } });
    if (taken && taken.id !== accountId) throw new ConflictException("These bookings are already linked to another account. Please contact us.");
    await this.prisma.customerAccount.update({ where: { id: accountId }, data: { customerId: b.customerId } });
    return { linked: true };
  }

  /** Only the signed-in customer's own records. The customer id always comes from the account, never from the request. */
  async bookings(accountId: string) {
    const acc = await this.prisma.customerAccount.findUnique({ where: { id: accountId } });
    if (!acc?.customerId) return [];
    const rows = await this.prisma.booking.findMany({
      where: { customerId: acc.customerId },
      orderBy: { scheduledAt: "desc" },
      include: { items: { include: { service: { select: { name: true } } } }, location: { select: { name: true } }, technician: { select: { name: true } } },
    });
    return rows.map((b) => ({
      reference: b.reference,
      status: b.status,
      scheduledAt: b.scheduledAt,
      durationMin: b.durationMin,
      propertyType: b.propertyType,
      location: b.location?.name ?? null,
      address: b.address,
      services: b.items.map((i) => i.service.name),
      technician: b.technician?.name ?? null,
      isConfirmed: ["CONFIRMED", "ASSIGNED", "IN_PROGRESS", "COMPLETED"].includes(b.status),
    }));
  }

  async quotations(accountId: string) {
    const acc = await this.prisma.customerAccount.findUnique({ where: { id: accountId } });
    if (!acc?.customerId) return [];
    const rows = await this.prisma.quotation.findMany({ where: { customerId: acc.customerId }, orderBy: { createdAt: "desc" } });
    return rows.map((q) => ({
      id: q.id,
      status: q.status,
      // an estimate is never presented as a confirmed price
      totalAed: q.isConfirmed ? q.totalAed : null,
      estimateAed: !q.isConfirmed ? q.totalAed : null,
      isConfirmed: q.isConfirmed,
      validUntil: q.validUntil,
      createdAt: q.createdAt,
    }));
  }

  /** The signed-in customer's own completed job report. Another customer's reference returns 404. */
  async report(accountId: string, reference: string) {
    const acc = await this.prisma.customerAccount.findUnique({ where: { id: accountId } });
    if (!acc?.customerId) throw new NotFoundException();
    const b = await this.prisma.booking.findFirst({
      where: { reference: reference.toUpperCase(), customerId: acc.customerId, status: "COMPLETED" },
      include: { report: true, photos: { orderBy: { createdAt: "asc" } }, items: { include: { service: { select: { name: true } } } }, technician: { select: { name: true } }, location: { select: { name: true } } },
    });
    if (!b?.report) throw new NotFoundException();
    return {
      reference: b.reference,
      services: b.items.map((i) => i.service.name),
      scheduledAt: b.scheduledAt,
      area: b.location?.name ?? null,
      technician: b.technician?.name ?? null,
      startedAt: b.report.startedAt,
      completedAt: b.report.completedAt,
      checklist: b.report.checklist,
      workNotes: b.report.workNotes,
      signedBy: b.report.signatureName,
      signedAt: b.report.signedAt,
      photos: b.photos.map((p) => ({ id: p.id, kind: p.kind })),
    };
  }

  async photo(accountId: string, photoId: string) {
    const acc = await this.prisma.customerAccount.findUnique({ where: { id: accountId } });
    if (!acc?.customerId) throw new NotFoundException();
    const p = await this.prisma.jobPhoto.findFirst({ where: { id: photoId, booking: { customerId: acc.customerId, status: "COMPLETED" } } });
    if (!p) throw new NotFoundException();
    return { mime: p.mime, data: await this.storage.read(p.storedName) };
  }
}
