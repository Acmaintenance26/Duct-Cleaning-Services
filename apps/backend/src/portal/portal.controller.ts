import { Body, CanActivate, Controller, ExecutionContext, Get, HttpCode, Injectable, Param, Post, StreamableFile, Req, Res, UnauthorizedException, UseGuards } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import { JwtService } from "@nestjs/jwt";
import type { Request, Response } from "express";
import { portalLinkSchema, portalLoginSchema, portalRegisterSchema } from "@duct/validation";
import { Public } from "../auth/roles";
import { ZodPipe } from "../common/zod.pipe";
import { PortalService, portalSecret, type PortalPayload } from "./portal.service";

const COOKIE = "duct_cref";
const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api/v1/portal/auth",
  maxAge: 14 * 864e5,
};

@Injectable()
export class PortalGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}
  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const h: string | undefined = req.headers["authorization"];
    const token = h?.startsWith("Bearer ") ? h.slice(7) : undefined;
    if (!token) throw new UnauthorizedException();
    try {
      const p = await this.jwt.verifyAsync<PortalPayload>(token, { secret: portalSecret() });
      if (p.aud !== "customer") throw new Error("wrong audience");
      req.portalAccountId = p.sub;
      return true;
    } catch {
      throw new UnauthorizedException();
    }
  }
}

type PortalReq = Request & { portalAccountId: string };

@ApiTags("portal")
@Public() // bypasses the staff guard; protected routes use PortalGuard instead
@Controller("portal")
export class PortalController {
  constructor(private readonly portal: PortalService) {}

  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post("auth/register")
  async register(@Body(new ZodPipe(portalRegisterSchema)) b: { name: string; email: string; password: string }, @Res({ passthrough: true }) res: Response) {
    const { refreshToken, ...rest } = await this.portal.register(b.name, b.email, b.password);
    res.cookie(COOKIE, refreshToken, cookieOpts);
    return rest;
  }

  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post("auth/login")
  @HttpCode(200)
  async login(@Body(new ZodPipe(portalLoginSchema)) b: { email: string; password: string }, @Res({ passthrough: true }) res: Response) {
    const { refreshToken, ...rest } = await this.portal.login(b.email, b.password);
    res.cookie(COOKIE, refreshToken, cookieOpts);
    return rest;
  }

  @Post("auth/refresh")
  @HttpCode(200)
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const t = req.cookies?.[COOKIE];
    if (!t) throw new UnauthorizedException();
    const { refreshToken, ...rest } = await this.portal.refresh(t);
    res.cookie(COOKIE, refreshToken, cookieOpts);
    return rest;
  }

  @Post("auth/logout")
  @HttpCode(204)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.portal.logout(req.cookies?.[COOKIE]);
    res.clearCookie(COOKIE, { path: cookieOpts.path });
  }

  @UseGuards(PortalGuard)
  @Get("me")
  me(@Req() req: PortalReq) {
    return this.portal.me(req.portalAccountId);
  }

  @UseGuards(PortalGuard)
  @Throttle({ default: { limit: 10, ttl: 60_000 } })
  @Post("link-booking")
  @HttpCode(200)
  link(@Req() req: PortalReq, @Body(new ZodPipe(portalLinkSchema)) b: { reference: string; phone: string }) {
    return this.portal.linkBooking(req.portalAccountId, b.reference, b.phone);
  }

  @UseGuards(PortalGuard)
  @Get("bookings")
  bookings(@Req() req: PortalReq) {
    return this.portal.bookings(req.portalAccountId);
  }

  @UseGuards(PortalGuard)
  @Get("quotations")
  quotations(@Req() req: PortalReq) {
    return this.portal.quotations(req.portalAccountId);
  }

  @UseGuards(PortalGuard)
  @Get("bookings/:reference/report")
  report(@Req() req: PortalReq, @Param("reference") reference: string) {
    return this.portal.report(req.portalAccountId, reference);
  }

  @UseGuards(PortalGuard)
  @Get("photos/:photoId")
  async photo(@Req() req: PortalReq, @Param("photoId") photoId: string, @Res({ passthrough: true }) res: Response) {
    const p = await this.portal.photo(req.portalAccountId, photoId);
    res.set({ "Content-Type": p.mime, "Cache-Control": "private, max-age=300", "X-Content-Type-Options": "nosniff" });
    return new StreamableFile(p.data);
  }
}
