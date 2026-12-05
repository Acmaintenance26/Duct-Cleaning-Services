import { describe, it, expect } from "vitest";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { ForbiddenException, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "./jwt.guard";
import { ROLES_KEY } from "./roles";

const jwt = new JwtService({ secret: "test-secret-test-secret" });

function ctx(headers: Record<string, string>, meta: Record<string, unknown>) {
  const req: any = { headers };
  const reflector = { getAllAndOverride: (k: string) => meta[k] } as unknown as Reflector;
  const context: any = { getHandler: () => 1, getClass: () => 2, switchToHttp: () => ({ getRequest: () => req }) };
  return { guard: new AuthGuard(jwt, reflector), context, req };
}

describe("AuthGuard", () => {
  it("allows @Public routes without a token", async () => {
    const { guard, context } = ctx({}, { isPublic: true });
    expect(await guard.canActivate(context)).toBe(true);
  });

  it("rejects protected routes without a token", async () => {
    const { guard, context } = ctx({}, {});
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("rejects an invalid token", async () => {
    const { guard, context } = ctx({ authorization: "Bearer nope" }, {});
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it("forbids a role not in @Roles", async () => {
    const token = await jwt.signAsync({ sub: "u1", email: "a@b.co", role: "TECHNICIAN" });
    const { guard, context } = ctx({ authorization: `Bearer ${token}` }, { [ROLES_KEY]: ["ADMIN"] });
    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(ForbiddenException);
  });

  it("allows a permitted role and attaches the user", async () => {
    const token = await jwt.signAsync({ sub: "u1", email: "a@b.co", role: "ADMIN" });
    const { guard, context, req } = ctx({ authorization: `Bearer ${token}` }, { [ROLES_KEY]: ["ADMIN", "SUPER_ADMIN"] });
    expect(await guard.canActivate(context)).toBe(true);
    expect(req.user).toEqual({ id: "u1", email: "a@b.co", role: "ADMIN" });
  });
});
