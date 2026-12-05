import { BadRequestException, Global, Injectable, Module, NotFoundException, PayloadTooLargeException } from "@nestjs/common";
import { randomBytes } from "crypto";
import { promises as fs } from "fs";
import { join, resolve } from "path";

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

/** Detects the real image type from the file's first bytes. The browser-supplied mime type is never trusted. */
export function sniffImage(buf: Buffer): { mime: string; ext: string } | null {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { mime: "image/png", ext: "png" };
  if (buf.length > 12 && buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP") return { mime: "image/webp", ext: "webp" };
  return null;
}

/**
 * Local-disk storage. Files get random names and are served only through authenticated endpoints.
 * On hosts with ephemeral disks (most PaaS), point UPLOAD_DIR at a persistent volume or replace this class with an
 * S3-compatible implementation exposing the same save/read methods.
 */
@Injectable()
export class StorageService {
  private dir = resolve(process.env.UPLOAD_DIR ?? "./uploads");

  async saveImage(buf: Buffer): Promise<{ storedName: string; mime: string; sizeBytes: number }> {
    if (buf.length > MAX_UPLOAD_BYTES) throw new PayloadTooLargeException("Image is larger than 5 MB");
    const kind = sniffImage(buf);
    if (!kind) throw new BadRequestException("Only JPEG, PNG or WebP images are accepted");
    await fs.mkdir(this.dir, { recursive: true });
    const storedName = `${randomBytes(16).toString("hex")}.${kind.ext}`;
    await fs.writeFile(join(this.dir, storedName), buf, { mode: 0o600 });
    return { storedName, mime: kind.mime, sizeBytes: buf.length };
  }

  async read(storedName: string): Promise<Buffer> {
    if (!/^[0-9a-f]{32}\.(jpg|png|webp)$/.test(storedName)) throw new NotFoundException();
    try {
      return await fs.readFile(join(this.dir, storedName));
    } catch {
      throw new NotFoundException();
    }
  }
}

@Global()
@Module({ providers: [StorageService], exports: [StorageService] })
export class StorageModule {}
