import type { Metadata } from "next";
import { BUSINESS } from "@duct/shared-config";
import { PageHero } from "@/components/Common";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", description: "How AC Duct Services in Dubai handles the details you send by website, phone or WhatsApp.", alternates: { canonical: "/privacy-policy" }, robots: { index: true } };

export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4 text-muted">
          <p className="rounded-lg bg-card p-3 text-sm text-ivory">Draft text. Have this reviewed by a legal adviser against UAE data protection requirements before launch.</p>
          <h2 className="text-2xl text-ivory">What we collect</h2>
          <p>The booking and contact forms on this website do not store your details. They prepare a message which you send to us yourself through WhatsApp or your email app. We then receive what you send: for example your name, phone number, address and notes.</p>
          <h2 className="text-2xl text-ivory">How we use it</h2>
          <p>We use it to reply to you and to arrange and carry out your service. We do not sell your data. We do not collect payment card details through this website.</p>
          <h2 className="text-2xl text-ivory">Other services</h2>
          <p>WhatsApp, email providers and our website host process data under their own privacy policies.</p>
          <h2 className="text-2xl text-ivory">Your choices</h2>
          <p>You can ask us to correct or delete your details by contacting us at {BUSINESS.email}.</p>
        </div>
      </Section>
    </>
  );
}
