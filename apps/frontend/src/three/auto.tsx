"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { prefersReducedMotion } from "./device";

/** True by default, false for visitors who ask for reduced motion. */
export function usePlaying() {
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (prefersReducedMotion()) setPlaying(false);
  }, []);
  return [playing, setPlaying] as const;
}

/** Loops through steps on a timer until the visitor picks one. */
export function useAutoStep(count: number, ms = 3500) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = usePlaying();
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % count), ms);
    return () => clearTimeout(t);
  }, [step, playing, count, ms]);
  const pick = (i: number) => {
    setStep(i);
    setPlaying(false);
  };
  return { step, pick, playing, toggle: () => setPlaying((p) => !p) };
}

/** Parts glide into place (from above by default) when they are added to the scene. */
export function Appear({ from = [0, 1.6, 0], children }: { from?: [number, number, number]; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const t = useRef(prefersReducedMotion() ? 1 : 0);
  useFrame((_, dt) => {
    if (!ref.current) return;
    t.current = Math.min(1, t.current + dt / 0.9);
    const k = Math.pow(1 - t.current, 3);
    ref.current.position.set(from[0] * k, from[1] * k, from[2] * k);
  });
  return <group ref={ref}>{children}</group>;
}
