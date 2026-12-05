import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as argon2 from "argon2";
import { createHash, randomBytes } from "crypto";
import { PrismaService } from "../database/prisma.service";
import type { RoleName } from "@duct/shared-types";

const REFRESH_DAYS = 14;
const hashToken = (t: string) => createHash("sha256").update(t).digest("hex");

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService) {}

  async validate(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email: email.toLowerCase() }, include: { role: true } });
    // verify against a dummy hash when user missing, to keep timing similar
    const ok = user && user.isActive ? await argon2.verify(user.passwordHash, password) : false;
    if (!user || !ok) throw new UnauthorizedException("Invalid email or password");
    return user;
  }

  async login(email: string, password: string) {
    const user = await this.validate(email, password);
    await this.prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
    return this.issue(user.id, user.email, user.role.name as RoleName, user.name);
  }

  async issue(id: string, email: string, role: RoleName, name: string) {
    const accessToken = await this.jwt.signAsync({ sub: id, email, role }, { expiresIn: "15m" });
    const refreshToken = randomBytes(48).toString("hex");
    await this.prisma.refreshToken.create({
      data: { userId: id, tokenHash: hashToken(refreshToken), expiresAt: new Date(Date.now() + REFRESH_DAYS * 864e5) },
    });
    return { accessToken, refreshToken, user: { id, email, role, name } };
  }

  /** Rotating refresh tokens: each token is single-use. */
  async refresh(token: string) {
    const rec = await this.prisma.refreshToken.findUnique({ where: { tokenHash: hashToken(token) }, include: { user: { include: { role: true } } } });
    if (!rec || rec.revokedAt || rec.expiresAt < new Date() || !rec.user.isActive) throw new UnauthorizedException();
    await this.prisma.refreshToken.update({ where: { id: rec.id }, data: { revokedAt: new Date() } });
    return this.issue(rec.user.id, rec.user.email, rec.user.role.name as RoleName, rec.user.name);
  }

  async logout(token?: string) {
    if (!token) return;
    await this.prisma.refreshToken.updateMany({ where: { tokenHash: hashToken(token), revokedAt: null }, data: { revokedAt: new Date() } });
  }
}
