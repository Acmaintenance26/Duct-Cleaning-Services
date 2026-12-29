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
      lead="Normal hours are 8:00 AM to 8:00 PM, Sunday off. 24-hour emergency service available."
      scene="commercial"
      points={["Visits can be requested around your business hours.", "Tell us the building so access approval can be arranged.", "Planned maintenance suits premises with long AC hours."]}
    />
  );
}
