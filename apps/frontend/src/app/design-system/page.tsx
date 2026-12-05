import type { Metadata } from "next";
import { Button, ButtonLink, Card, Field, Section, SectionHeading, SelectField, TextArea } from "@/components/ui";

export const metadata: Metadata = { title: "Design system", robots: { index: false } };

const swatches = [
  ["Obsidian Navy", "bg-obsidian text-white"],
  ["Royal Steel Blue", "bg-steel text-white"],
  ["Arctic Blue", "bg-arctic text-obsidian"],
  ["Champagne Gold", "bg-gold text-obsidian"],
  ["Platinum White", "bg-platinum text-obsidian border border-mist"],
  ["Silver Mist", "bg-mist text-obsidian"],
  ["Emerald Green", "bg-emerald text-white"],
];

export default function DesignSystemPage() {
  return (
    <>
      <Section>
        <SectionHeading eyebrow="Design system" title="Colours, type and components" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {swatches.map(([n, c]) => (
            <div key={n} className={`rounded-xl p-5 text-sm font-medium ${c}`}>
              {n}
            </div>
          ))}
        </div>
      </Section>
      <Section tone="mist">
        <h2 className="text-4xl">Heading display</h2>
        <p className="mt-2 max-w-prose">Body copy in the sans stack for readability.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="gold">Gold</Button>
          <Button variant="dark">Dark</Button>
          <ButtonLink href="https://wa.me/" variant="whatsapp">
            WhatsApp
          </ButtonLink>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card>Card</Card>
          <Field id="a" label="Name" placeholder="Your name" />
          <SelectField id="b" label="Type">
            <option>Villa</option>
          </SelectField>
          <TextArea id="c" label="Message" />
        </div>
      </Section>
      <Section tone="dark">
        <SectionHeading dark eyebrow="Dark section" title="Premium dark surface" lead="Used for hero and 3D sections." />
        <div className="glass rounded-2xl p-6">Glass panel, used sparingly.</div>
      </Section>
    </>
  );
}
