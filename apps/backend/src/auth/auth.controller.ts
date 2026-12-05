import { Body, Controller, Get, HttpCode, Post, Req, Res, UnauthorizedException } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";
import type { Request, Response } from "express";
import { loginSchema } from "@duct/validation";
import { ZodPipe } from "../common/zod.pipe";
import { AuthService } from "./auth.service";
import { Public } from "./roles";

const COOKIE = "duct_refresh";
const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/api/v1/auth",
  maxAge: 14 * 864e5,
};

@ApiTags("auth")
@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post("login")
  @HttpCode(200)
  async login(@Body(new ZodPipe(loginSchema)) body: { email: string; password: string }, @Res({ passthrough: true }) res: Response) {
    const { refreshToken, ...rest } = await this.auth.login(body.email, body.password);
    res.cookie(COOKIE, refreshToken, cookieOpts);
    return rest;
  }

  @Public()
  @Post("refresh")
  @HttpCode(200)
  async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    const token = req.cookies?.[COOKIE];
    if (!token) throw new UnauthorizedException();
    const { refreshToken, ...rest } = await this.auth.refresh(token);
    res.cookie(COOKIE, refreshToken, cookieOpts);
    return rest;
  }

  @Public()
  @Post("logout")
  @HttpCode(204)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await this.auth.logout(req.cookies?.[COOKIE]);
    res.clearCookie(COOKIE, { path: cookieOpts.path });
  }

  @Get("me")
  me(@Req() req: Request & { user: unknown }) {
    return req.user;
  }
}
