import { Global, Injectable, Logger, Module } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import { PrismaService } from "../database/prisma.service";

@Injectable()
export class NotificationsService {
  private readonly log = new Logger(NotificationsService.name);
  private transport = process.env.SMTP_HOST && !process.env.SMTP_HOST.startsWith("CONFIG_PLACEHOLDER")
    ? nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT ?? 587),
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      })
    : null;

  constructor(private readonly prisma: PrismaService) {}

  /** Always records a dashboard notification. Sends email only if SMTP is configured; status reflects the truth. */
  async notify(recipient: string, subject: string, payload: Record<string, unknown>) {
    const rec = await this.prisma.notification.create({
      data: { channel: this.transport ? "email" : "dashboard", recipient, subject, payload: payload as never, status: "QUEUED" },
    });
    if (!this.transport) {
      await this.prisma.notification.update({ where: { id: rec.id }, data: { status: "RECORDED_ONLY" } });
      return rec;
    }
    try {
      await this.transport.sendMail({
        from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
        to: recipient,
        subject,
        text: JSON.stringify(payload, null, 2),
      });
      await this.prisma.notification.update({ where: { id: rec.id }, data: { status: "SENT", sentAt: new Date() } });
    } catch (e) {
      this.log.error(`Email failed: ${(e as Error).message}`);
      await this.prisma.notification.update({ where: { id: rec.id }, data: { status: "FAILED", error: (e as Error).message.slice(0, 500) } });
    }
    return rec;
  }
}

@Global()
@Module({ providers: [NotificationsService], exports: [NotificationsService] })
export class NotificationsModule {}
