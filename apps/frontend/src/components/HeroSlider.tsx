"use client";

import { useEffect, useState } from "react";
import type { SceneKey } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";

const SLIDES: { key: SceneKey; title: string }[] = [
  { key: "hvac-system", title: "Complete duct system" },
  { key: "residential", title: "Residential duct layout" },
  { key: "commercial", title: "Commercial duct network" },
  { key: "equipment", title: "Cleaning equipment" },
];

/** Hero 3D slider. Each model slides in from the right, moving left; only one canvas is mounted at a time. */
export function HeroSlider() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((v) => (v + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [i, playing]);

  const slide = SLIDES[i];
  return (
    <div className="min-w-0" role="region" aria-roledescription="carousel" aria-label="3D duct models">
      {/* Touching a model stops the slider so it can be rotated. */}
      <div className="overflow-hidden rounded-3xl" onPointerDown={() => setPlaying(false)}>
        <div key={slide.key} className="hero-slide">
          <Scene3D scene={slide.key} compact />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {SLIDES.map((s, n) => (
          <button key={s.key} type="button" aria-pressed={n === i} onClick={() => { setI(n); setPlaying(false); }}
            className={`min-h-11 rounded-full border px-4 py-2 text-sm ${n === i ? "border-gold text-gold" : "border-white/25 text-mist hover:bg-white/10"}`}>
            {s.title}
          </button>
        ))}
        <button type="button" onClick={() => setPlaying((v) => !v)} className="min-h-11 rounded-full px-3 py-2 text-sm text-mist underline underline-offset-4">
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
