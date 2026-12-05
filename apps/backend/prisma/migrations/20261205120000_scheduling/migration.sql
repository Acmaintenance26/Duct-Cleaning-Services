-- AlterTable
ALTER TABLE "Booking" ADD COLUMN "durationMin" INTEGER NOT NULL DEFAULT 120;

-- AlterTable
ALTER TABLE "Service" ADD COLUMN "durationMin" INTEGER;
