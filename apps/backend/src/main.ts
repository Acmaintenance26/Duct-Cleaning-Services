import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("api/v1");
  app.use(helmet());
  app.use(cookieParser());
  const origins = (process.env.CORS_ORIGINS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  app.enableCors({ origin: origins, credentials: true });

  if (process.env.NODE_ENV !== "production") {
    const doc = SwaggerModule.createDocument(app, new DocumentBuilder().setTitle("Duct Cleaning API").setVersion("1.0").addBearerAuth().build());
    SwaggerModule.setup("api/docs", app, doc);
  }
  await app.listen(Number(process.env.PORT ?? 4000));
}
bootstrap();
