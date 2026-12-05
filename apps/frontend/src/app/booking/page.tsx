import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/Common";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Book a Duct Inspection",
  description: "Request a duct inspection or cleaning in Dubai. We contact you to confirm the appointment.",
  alternates: { canonical: "/booking" },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <PageHero title="Book a duct inspection" lead="Send a request and we will contact you to confirm a time. A request is not a confirmed appointment." trail={[{ name: "Booking" }]} />
      <Section>
        <div className="max-w-3xl"><BookingForm defaultService={service} /><p className="mt-6 text-sm">Already booked? <a className="underline" href="/booking/manage">Reschedule or cancel</a>, or <a className="underline" href="/account">view your account</a>.</p></div>
      </Section>
    </>
  );
}
