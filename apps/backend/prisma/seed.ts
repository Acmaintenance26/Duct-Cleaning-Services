/* Seed: roles, services and locations from the shared catalog, first super admin from env.
   No prices and no reviews are seeded. */
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import * as argon2 from "argon2";
import { LOCATIONS, SERVICES } from "@duct/shared-config";
import { ROLES } from "@duct/shared-types";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
  for (const name of ROLES) await prisma.role.upsert({ where: { name }, update: {}, create: { name } });

  let order = 0;
  for (const s of SERVICES) {
    await prisma.service.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        slug: s.slug,
        name: s.name,
        summary: s.short,
        description: s.description,
        scene3d: s.scene,
        faq: s.faq,
        isActive: !s.needsConfirmation, // unconfirmed services stay hidden until the owner enables them
        sortOrder: order++,
      },
    });
  }
  for (const l of LOCATIONS) {
    await prisma.location.upsert({ where: { slug: l.slug }, update: {}, create: { slug: l.slug, name: l.name, description: l.intro } });
  }

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 12) {
    console.warn("ADMIN_EMAIL / ADMIN_PASSWORD (min 12 chars) not set: no admin user created.");
    return;
  }
  const role = await prisma.role.findUniqueOrThrow({ where: { name: "SUPER_ADMIN" } });
  await prisma.user.upsert({
    where: { email: email.toLowerCase() },
    update: {},
    create: { email: email.toLowerCase(), name: "Super Admin", passwordHash: await argon2.hash(password), roleId: role.id },
  });
}

main().finally(() => prisma.$disconnect());
