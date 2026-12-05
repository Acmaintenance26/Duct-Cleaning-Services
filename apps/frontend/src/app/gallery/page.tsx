import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/Common";
import { ButtonLink, Card, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of completed duct cleaning jobs and our equipment, and an interactive 3D gallery.",
  alternates: { canonical: "/gallery" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Gallery" lead="Real job photographs will be published here once supplied and approved." trail={[{ name: "Gallery" }]} />
      <Section>
        <Card className="mx-auto max-w-2xl p-8 text-center">
          <p className="font-display text-2xl">Job photographs coming soon</p>
          <p className="mt-3 opacity-80">
            We only publish real before and after photographs from completed jobs, with customer permission. We do not use stock or generated images as job photos.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/3d-experience">Explore the 3D models</ButtonLink>
            <Link href="/contact" className="inline-flex min-h-11 items-center underline">Contact us</Link>
          </div>
        </Card>
      </Section>
      <CtaBand />
    </>
  );
}
