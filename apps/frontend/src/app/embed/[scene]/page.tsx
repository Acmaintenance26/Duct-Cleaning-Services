import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { SceneKey } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";

/** Chrome-free, iframe-friendly versions of the interactive 3D scenes, for embedding on partner pages. */
const SCENES: Record<string, string> = {
  "hvac-system": "A complete HVAC duct system",
  "dirty-vs-clean": "Dirty versus clean ducts",
  process: "How professional duct cleaning works",
  residential: "Residential duct layout",
  commercial: "Commercial duct network",
  equipment: "Typical cleaning equipment",
  airflow: "How air moves through the system",
  explorer: "HVAC component explorer",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SCENES).map((scene) => ({ scene }));
}

export async function generateMetadata({ params }: { params: Promise<{ scene: string }> }): Promise<Metadata> {
  const { scene } = await params;
  return { title: SCENES[scene] ?? "3D view", robots: { index: false, follow: false } };
}

export default async function EmbedPage({ params }: { params: Promise<{ scene: string }> }) {
  const { scene } = await params;
  if (!SCENES[scene]) notFound();
  return (
    <div className="min-h-screen bg-obsidian p-2 sm:p-3">
      <Scene3D scene={scene as SceneKey} />
      <p className="mt-3 text-center text-xs text-mist">
        Illustration only.{" "}
        <a className="underline" href="/3d-experience" target="_blank" rel="noopener">
          Explore all 3D views
        </a>
      </p>
    </div>
  );
}
