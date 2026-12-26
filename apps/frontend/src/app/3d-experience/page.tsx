import type { Metadata } from "next";
import { ExperienceViewer } from "@/components/ExperienceViewer";
import { CtaBand, PageHero } from "@/components/Common";
import { Section, SectionHeading } from "@/components/ui";
import { Scene3D } from "@/three/Scene3D";

export const metadata: Metadata = {
  title: "Interactive 3D AC Duct Services",
  description: "See duct inspection, cleaning, repair, insulation, installation and more as interactive 3D models.",
  alternates: { canonical: "/3d-experience" },
};

const blocks = [
  { key: "hvac-system", eyebrow: "Explore", title: "A complete HVAC duct system", lead: "Rotate the system, select parts, hide components and switch between clean and contaminated states." },
  { key: "dirty-vs-clean", eyebrow: "Compare", title: "Dirty versus clean ducts", lead: "Drag the slider to compare an illustrative contaminated duct with a cleaned one." },
  { key: "process", eyebrow: "Process", title: "How professional duct cleaning works", lead: "Eight steps from inspection to final check." },
  { key: "residential", eyebrow: "Homes", title: "Residential duct layout", lead: "See how ducts reach each room of a typical villa." },
  { key: "commercial", eyebrow: "Business", title: "Commercial duct network", lead: "Explore the ceiling trunk, branches and return plenum of an office floor." },
  { key: "equipment", eyebrow: "Equipment", title: "Typical cleaning equipment", lead: "Rotate and inspect the tools used in duct cleaning." },
  { key: "airflow", eyebrow: "Airflow", title: "How air moves through the system", lead: "Watch supply and return air travel through the ducts. An illustration, not a simulation." },
  { key: "explorer", eyebrow: "Components", title: "HVAC component explorer", lead: "Select a glowing hotspot or button to fly to a part and read what it does." },
] as const;

export default function Page() {
  return (
    <>
      <PageHero title="Our duct services in 3D" lead="Choose a service, then rotate, zoom and step through it. Illustrations only." trail={[{ name: "3D Experience" }]} />
      <Section tone="dark" className="!pt-0"><ExperienceViewer /></Section>
      {blocks.map((b) => (
        <Section key={b.key} tone="dark">
          <SectionHeading dark eyebrow={b.eyebrow} title={b.title} lead={b.lead} />
          <Scene3D scene={b.key} />
        </Section>
      ))}
      <CtaBand />
    </>
  );
}
