import Link from "next/link";
import { publishedServices, type SceneKey } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";
import { CtaBand, PageHero } from "./Common";
import { Card, Section, SectionHeading } from "./ui";

export function PropertyPage({ title, lead, scene, points }: { title: string; lead: string; scene: SceneKey; points: string[] }) {
  return (
    <>
      <PageHero title={title} lead={lead} trail={[{ name: title }]} />
      <Section tone="dark" className="!pt-0"><Scene3D scene={scene} /></Section>
      <Section>
        <ul className="grid gap-4 sm:grid-cols-3">
          {points.map((p) => <li key={p} className="rounded-2xl border border-gold/20 bg-card p-5">{p}</li>)}
        </ul>
        <div className="mt-12"><SectionHeading title="Duct services" /></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {publishedServices().map((s) => (
            <Card key={s.slug}>
              <h3 className="text-xl">{s.name}</h3>
              <p className="mt-2 text-sm text-muted">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">View</Link>
            </Card>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
