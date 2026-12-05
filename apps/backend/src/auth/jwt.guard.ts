import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { ROLES_KEY, type AuthUser } from "./roles";
import type { RoleName } from "@duct/shared-types";

/** Global guard. Routes are protected unless marked @Public(). @Roles() narrows by role. */
@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtService, private readonly reflector: Reflector) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const targets = [ctx.getHandler(), ctx.getClass()];
    if (this.reflector.getAllAndOverride<boolean>("isPublic", targets)) return true;

    const req = ctx.switchToHttp().getRequest();
    const header: string | undefined = req.headers["authorization"];
    const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    if (!token) throw new UnauthorizedException();

    let payload: { sub: string; email: string; role: RoleName };
    try {
      payload = await this.jwt.verifyAsync(token);
    } catch {
      throw new UnauthorizedException();
    }
    const user: AuthUser = { id: payload.sub, email: payload.email, role: payload.role };
    req.user = user;

    const roles = this.reflector.getAllAndOverride<RoleName[]>(ROLES_KEY, targets);
    if (roles && roles.length > 0 && !roles.includes(user.role)) throw new ForbiddenException();
    return true;
  }
}
