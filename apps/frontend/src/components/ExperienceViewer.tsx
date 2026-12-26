"use client";

import Link from "next/link";
import { useState } from "react";
import { publishedServices } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";

export function ExperienceViewer() {
  const services = publishedServices();
  const [slug, setSlug] = useState(services[0].slug);
  const current = services.find((s) => s.slug === slug) ?? services[0];
  return (
    <>
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Choose a duct service">
        {services.map((s) => (
          <button key={s.slug} type="button" aria-pressed={s.slug === slug} onClick={() => setSlug(s.slug)}
            className={`min-h-12 rounded-xl border px-3 py-2 text-sm font-medium ${s.slug === slug ? "border-arctic bg-arctic text-obsidian" : "border-white/25 text-mist hover:bg-white/10"}`}>
            {s.name}
          </button>
        ))}
      </div>
      <Scene3D key={current.slug} scene={current.scene} />
      <p className="mt-4 text-mist">{current.short} <Link className="underline" href={`/services/${current.slug}`}>Open the {current.name} page</Link></p>
    </>
  );
}
