"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { publishedServices } from "@duct/shared-config";
import { Breadcrumbs } from "./Common";
import { Container } from "./ui";

/** Services hero: all service pictures slide from right to left behind a fixed heading. */
export function ServiceHeroSlider({ title, lead }: { title: string; lead: string }) {
  const services = publishedServices();
  const n = services.length;
  // Position n is a copy of the first slide, so the loop keeps moving in one direction.
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [playing, setPlaying] = useState(true);
  const startX = useRef(0);
  const current = pos % n;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (pos === n) {
      // After the copy has slid in, jump back to the real first slide without moving.
      const t = setTimeout(() => { setAnimate(false); setPos(0); }, 750);
      return () => clearTimeout(t);
    }
    if (!animate) {
      const t = setTimeout(() => setAnimate(true), 50);
      return () => clearTimeout(t);
    }
    if (!playing) return;
    const t = setTimeout(() => setPos(pos + 1), 4000);
    return () => clearTimeout(t);
  }, [pos, animate, playing, n]);

  const go = (i: number) => { setPlaying(false); setAnimate(true); setPos((i + n) % n); };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Duct services"
      className="relative isolate overflow-hidden bg-obsidian text-white"
      onTouchStart={(e) => { startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - startX.current;
        if (Math.abs(dx) > 45) go(current + (dx < 0 ? 1 : -1));
      }}
    >
      <div className={`flex ${animate ? "transition-transform duration-700 ease-in-out motion-reduce:transition-none" : ""}`} style={{ transform: `translateX(-${pos * 100}%)` }}>
        {[...services, services[0]].map((s, i) => (
          <div key={i} inert={i !== pos} className="relative h-[34rem] w-full shrink-0 sm:h-[36rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/services/${s.slug}-banner.jpg`} alt="" width={1200} height={729} loading={i < 2 ? "eager" : "lazy"} className="absolute inset-0 h-full w-full object-cover object-[60%_18%]" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/50 to-obsidian/10" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
            <Container className="absolute inset-x-0 bottom-20">
              <h2 className="text-2xl font-semibold text-gold sm:text-4xl">{s.name}</h2>
              <p className="mt-2 max-w-xl text-base text-ivory sm:text-lg">{s.short}</p>
              <Link href={`/services/${s.slug}`} className="mt-3 inline-flex min-h-11 items-center rounded-full bg-gold px-6 text-sm font-semibold text-obsidian">View service</Link>
            </Container>
          </div>
        ))}
      </div>
      <Container className="pointer-events-none absolute inset-x-0 top-0 pt-10 sm:pt-16">
        <div className="pointer-events-auto"><Breadcrumbs trail={[{ name: "Services" }]} /></div>
        <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base text-mist sm:text-lg">{lead}</p>
      </Container>
      <Container className="absolute inset-x-0 bottom-4 flex items-center justify-between gap-2">
        <div className="flex items-center">
          {services.map((s, i) => (
            <button key={s.slug} type="button" aria-label={s.name} aria-pressed={i === current} onClick={() => go(i)} className="grid h-11 w-6 place-items-center sm:w-8">
              <span className={`h-2 rounded-full transition-all ${i === current ? "w-5 bg-gold" : "w-2 bg-white/50"}`} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setPlaying((v) => !v)} className="min-h-11 px-2 text-sm text-mist underline underline-offset-4">
          {playing ? "Pause" : "Play"}
        </button>
      </Container>
    </section>
  );
}
