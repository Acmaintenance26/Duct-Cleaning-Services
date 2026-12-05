import type { Metadata } from "next";
import { PageHero } from "@/components/Common";
import { ManageBooking } from "@/components/ManageBooking";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Manage your booking",
  description: "Reschedule or cancel a duct cleaning booking request using your reference and phone number.",
  alternates: { canonical: "/booking/manage" },
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <PageHero title="Manage your booking" lead="Use the reference we gave you and the phone number you booked with." trail={[{ name: "Booking", href: "/booking" }, { name: "Manage" }]} />
      <Section>
        <ManageBooking />
      </Section>
    </>
  );
}
