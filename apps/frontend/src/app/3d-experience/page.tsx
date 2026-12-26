import type { Metadata } from "next";
import { ExperienceViewer } from "@/components/ExperienceViewer";
import { CtaBand, PageHero } from "@/components/Common";
import { Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Interactive 3D AC Duct Services",
  description: "See duct inspection, cleaning, repair, insulation, installation and more as interactive 3D models.",
  alternates: { canonical: "/3d-experience" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Our duct services in 3D" lead="Choose a service, then rotate, zoom and step through it. Illustrations only." trail={[{ name: "3D Experience" }]} />
      <Section tone="dark" className="!pt-0"><ExperienceViewer /></Section>
      <CtaBand />
    </>
  );
}
