import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/Common";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Book a Duct Service",
  description: "Book an AC duct service in Dubai on WhatsApp or by email.",
  alternates: { canonical: "/booking" },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero title="Book a duct service" lead="Fill in the details and send them on WhatsApp. We reply to confirm a time." trail={[{ name: "Booking" }]} />
      <Section>
        <div className="max-w-3xl"><BookingForm defaultService={service} /></div>
      </Section>
    </>
  );
}
