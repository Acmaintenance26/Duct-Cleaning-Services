import type { Metadata } from "next";
import { BUSINESS, whatsappLink } from "@duct/shared-config";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/Common";
import { ButtonLink, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call ${BUSINESS.phone} or message us. JLT, Dubai. 8 AM to 8 PM, Sunday off. 24-hour emergency service available.`,
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Contact us" lead={`${BUSINESS.hours}. Call, message or send a request.`} trail={[{ name: "Contact" }]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <address className="space-y-3 not-italic text-lg">
              <p>{BUSINESS.address.street && `${BUSINESS.address.street}, `}{BUSINESS.address.area}, {BUSINESS.address.city}</p>
              <p>P.O. Box {BUSINESS.address.poBox}</p>
              <p><a className="underline underline-offset-4" href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></p>
              <p><a className="underline underline-offset-4" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href={whatsappLink("Hello, I have a question about your duct services.")} variant="whatsapp">WhatsApp us</ButtonLink>
              <ButtonLink href={BUSINESS.phoneHref} variant="dark">Call now</ButtonLink>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
