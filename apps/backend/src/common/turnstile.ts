import { ForbiddenException, Injectable } from "@nestjs/common";

/** Cloudflare Turnstile check for public forms. In production a secret is mandatory. */
@Injectable()
export class TurnstileService {
  async verify(token?: string) {
    const secret = process.env.TURNSTILE_SECRET;
    if (!secret) {
      if (process.env.NODE_ENV === "production") throw new ForbiddenException("Bot protection not configured");
      return;
    }
    if (!token) throw new ForbiddenException("Bot check failed");
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = (await res.json()) as { success: boolean };
    if (!data.success) throw new ForbiddenException("Bot check failed");
  }
}
