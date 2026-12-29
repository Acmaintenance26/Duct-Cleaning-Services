"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { SceneKey } from "@duct/shared-config";
import { Scene3D } from "@/three/Scene3D";

export interface ShowcaseItem { key: string; tab: string; title: string; lead: string; href: string; link: string }

/** Phones: one 3D viewer with tabs instead of three long sections. */
export function MobileShowcase({ items }: { items: ShowcaseItem[] }) {
  const [i, setI] = useState(0);
  const item = items[i];
  return (
    <div>
      <div className="grid grid-cols-3 gap-1 rounded-full border border-gold/25 bg-card p-1" role="group" aria-label="Choose a 3D model">
        {items.map((x, n) => (
          <button key={x.key} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded-full text-sm font-semibold transition-colors ${n === i ? "bg-gold text-obsidian" : "text-mist"}`}>
            {x.tab}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <Scene3D key={item.key} scene={item.key as SceneKey} compact />
      </div>
      <h3 className="mt-5 text-2xl">{item.title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{item.lead}</p>
      <Link href={item.href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-gold">
        {item.link} <ArrowRight size={16} aria-hidden />
      </Link>
    </div>
  );
}
