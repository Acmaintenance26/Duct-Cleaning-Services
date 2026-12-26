import type { Metadata } from "next";
import { PropertyPage } from "@/components/PropertyPage";

export const metadata: Metadata = {
  title: "Office and Shop Duct Services Dubai",
  description: "AC duct services for offices, shops and commercial premises in Dubai, arranged around opening hours.",
  alternates: { canonical: "/office-shop-ducts" },
};

export default function Page() {
  return (
    <PropertyPage
      title="Office and shop duct services"
      lead="We are open 24 hours, so work can be arranged outside your business hours."
      scene="commercial"
      points={["Evening and night slots can be requested.", "Tell us the building so access approval can be arranged.", "Planned maintenance suits premises with long AC hours."]}
    />
  );
}
