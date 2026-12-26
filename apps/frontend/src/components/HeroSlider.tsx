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
      {/* Tapping or turning a model stops the slider. */}
      <div className="overflow-hidden rounded-3xl" onClick={() => setPlaying(false)}>
        <div key={slide.key} className="hero-slide">
          <Scene3D scene={slide.key} compact />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-gold" aria-live="polite">{slide.title}</p>
        <div className="flex items-center">
          {SLIDES.map((s, n) => (
            <button key={s.key} type="button" aria-label={s.title} aria-pressed={n === i} onClick={() => { setI(n); setPlaying(false); }} className="grid h-11 w-9 place-items-center">
              <span className={`h-2.5 rounded-full transition-all ${n === i ? "w-6 bg-gold" : "w-2.5 bg-white/40"}`} />
            </button>
          ))}
          <button type="button" onClick={() => setPlaying((v) => !v)} className="min-h-11 px-2 text-sm text-mist underline underline-offset-4">
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </div>
  );
}
