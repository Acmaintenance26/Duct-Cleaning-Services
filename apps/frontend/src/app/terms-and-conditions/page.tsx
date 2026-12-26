import type { Metadata } from "next";
import { PageHero } from "@/components/Common";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms-and-conditions" } };

export default function Page() {
  return (
    <>
      <PageHero title="Terms and Conditions" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4 text-steel">
          <p className="rounded-lg bg-mist p-3 text-sm text-obsidian">Draft text. Have this reviewed by a legal adviser before launch.</p>
          <h2 className="text-2xl text-obsidian">Estimates and quotations</h2>
          <p>Prices shown on this website are estimates. The final price is decided after a site visit and is confirmed only when we send you a written quotation.</p>
          <h2 className="text-2xl text-obsidian">Booking requests</h2>
          <p>A booking message is a request. An appointment is confirmed only when our team contacts you to confirm it.</p>
          <h2 className="text-2xl text-obsidian">Illustrations</h2>
          <p>3D models and contamination visuals on this website are illustrations. They do not represent results at any specific property.</p>
          <h2 className="text-2xl text-obsidian">Service conditions</h2>
          <p>Procedures vary with duct design and site conditions. Access, building rules and system condition may affect what work can be done.</p>
        </div>
      </Section>
    </>
  );
}
