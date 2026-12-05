import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { DatabaseModule } from "./database/database.module";
import { AuthModule } from "./auth/auth.module";
import { AuditModule } from "./audit/audit.service";
import { NotificationsModule } from "./notifications/notifications.service";
import { CommonModule } from "./common/common.module";
import { HealthController } from "./health/health.controller";
import { CatalogController } from "./catalog/catalog.controller";
import { QuotesController } from "./quotes/quotes.controller";
import { PublicController } from "./public/public.controller";
import { AdminController } from "./admin/admin.controller";

@Module({
  imports: [
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    DatabaseModule, AuthModule, AuditModule, NotificationsModule, CommonModule,
  ],
  controllers: [HealthController, CatalogController, QuotesController, PublicController, AdminController],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
