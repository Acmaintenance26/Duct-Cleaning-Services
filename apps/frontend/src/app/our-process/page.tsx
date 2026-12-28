import type { Metadata } from "next";
import { Scene3D } from "@/three/Scene3D";
import { CtaBand, PageHero } from "@/components/Common";
import { Section } from "@/components/ui";
import { PROCESS } from "@/lib/content";

export const metadata: Metadata = {
  title: "How Duct Cleaning Works | Our Process",
  description: "See how professional duct cleaning works step by step, with an interactive 3D walkthrough.",
  alternates: { canonical: "/our-process" },
};

export default function Page() {
  return (
    <>
      <PageHero title="How professional duct cleaning works" lead="Eight steps from inspection to final check. Actual procedures vary with duct design and site conditions." trail={[{ name: "Our process" }]} />
      <Section tone="dark"><Scene3D scene="process" /></Section>
      <Section>
        <ol className="grid gap-5 md:grid-cols-2">
          {PROCESS.map((p, i) => (
            <li key={p.title} className="rounded-2xl border border-gold/20 bg-card p-6">
              <span className="font-display text-4xl text-gold">{i + 1}</span>
              <h2 className="mt-1 font-sans text-xl font-semibold">{p.title}</h2>
              <p className="mt-2 text-muted">{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <CtaBand />
    </>
  );
}
