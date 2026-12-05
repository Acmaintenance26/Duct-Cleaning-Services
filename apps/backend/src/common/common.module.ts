import { Global, Module } from "@nestjs/common";
import { TurnstileService } from "./turnstile";

@Global()
@Module({ providers: [TurnstileService], exports: [TurnstileService] })
export class CommonModule {}
