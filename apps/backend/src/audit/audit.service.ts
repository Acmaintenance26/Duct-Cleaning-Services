import { Global, Injectable, Module } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaService) {}
  log(userId: string | undefined, action: string, entity: string, entityId?: string, diff?: unknown, ip?: string) {
    return this.prisma.auditLog.create({
      data: { userId: userId ?? null, action, entity, entityId: entityId ?? null, diff: (diff ?? undefined) as never, ip: ip ?? null },
    });
  }
}

@Global()
@Module({ providers: [AuditService], exports: [AuditService] })
export class AuditModule {}
