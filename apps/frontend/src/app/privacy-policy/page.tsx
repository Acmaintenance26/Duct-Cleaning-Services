import type { Metadata } from "next";
import { BUSINESS } from "@duct/shared-config";
import { PageHero } from "@/components/Common";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" }, robots: { index: true } };

export default function Page() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <Section>
        <div className="mx-auto max-w-3xl space-y-4 text-steel">
          <p className="rounded-lg bg-mist p-3 text-sm text-obsidian">Draft text. Have this reviewed by a legal adviser against UAE data protection requirements before launch.</p>
          <h2 className="text-2xl text-obsidian">What we collect</h2>
          <p>When you send an enquiry, booking request or message we collect your name, phone number, optional email address, address or building, preferred time and any notes you write.</p>
          <h2 className="text-2xl text-obsidian">How we use it</h2>
          <p>We use it to reply to you, arrange and carry out your service, and keep a record of enquiries and jobs. We do not sell your data. We do not collect payment card details through this website.</p>
          <h2 className="text-2xl text-obsidian">Sharing and storage</h2>
          <p>Your details are stored securely and are visible only to staff who need them. We may use service providers (for example email delivery and hosting) to operate the website.</p>
          <h2 className="text-2xl text-obsidian">Your choices</h2>
          <p>You can ask us to correct or delete your details by contacting us at {BUSINESS.email}.</p>
        </div>
      </Section>
    </>
  );
}
