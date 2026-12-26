import type { Metadata } from "next";
import { PropertyPage } from "@/components/PropertyPage";

export const metadata: Metadata = {
  title: "Villa and Apartment Duct Services Dubai",
  description: "AC duct inspection, cleaning, repair and installation for villas, apartments and townhouses in Dubai.",
  alternates: { canonical: "/villa-apartment-ducts" },
};

export default function Page() {
  return (
    <PropertyPage
      title="Villa and apartment duct services"
      lead="For tenants, homeowners and landlords. We work around your household and explain what we find."
      scene="residential"
      points={["Floors and furnishings near the work are covered.", "Rented property: check your building's contractor access rules.", "Villas often have several duct runs and more than one unit."]}
    />
  );
}
