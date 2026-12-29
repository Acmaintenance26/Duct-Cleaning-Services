"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { detectTier, hasWebGL, prefersReducedMotion, type Tier } from "./device";
import { Lights } from "./parts";

export interface ShellProps {
  title: string;
  /** Plain-language description for screen readers and the no-WebGL fallback. */
  description: string;
  children: ReactNode;
  /** UI controls rendered below the canvas (real HTML, keyboard accessible). */
  controls?: ReactNode;
  camera?: [number, number, number];
  target?: [number, number, number];
  autoRotate?: boolean;
  height?: string;
  /** How much to widen the view on phones. Lower shows the model bigger. */
  fit?: number;
}

/** Widens the view on narrow (phone) canvases so the model is not cut off at the sides. */
function FitWidth({ fit }: { fit: number }) {
  const { camera, size, invalidate } = useThree();
  useEffect(() => {
    const cam = camera as unknown as { fov: number; updateProjectionMatrix: () => void };
    const aspect = size.width / size.height;
    cam.fov = size.width < 600 && aspect < fit ? (2 * Math.atan((Math.tan(Math.PI / 8) * fit) / aspect) * 180) / Math.PI : 45;
    cam.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate, fit]);
  return null;
}

/** Lets a vertical swipe over a model scroll the page on phones; a sideways drag still rotates. */
function TouchScroll() {
  const canvas = useThree((s) => s.gl.domElement);
  // The orbit controls attach to the canvas wrapper and set touch-action "none" there, so override both.
  const wrapper = useThree((s) => s.events.connected) as HTMLElement | undefined;
  useEffect(() => {
    const apply = () => {
      for (const el of [canvas, wrapper]) if (el) el.style.touchAction = "pan-y";
    };
    apply();
    const id = requestAnimationFrame(apply);
    return () => cancelAnimationFrame(id);
  }, [canvas, wrapper]);
  return null;
}

export function ScenePoster({ title, description }: { title: string; description: string }) {
  return (
    <div role="img" aria-label={`${title}. ${description}`} className="grid h-full w-full place-items-center bg-gradient-to-br from-obsidian via-steel to-obsidian p-6 text-center text-mist">
      <svg viewBox="0 0 200 90" className="w-64 max-w-full opacity-80" aria-hidden>
        <rect x="10" y="30" width="60" height="30" rx="4" fill="none" stroke="#38a6d9" strokeWidth="2" />
        <path d="M70 45H150M110 45V15M150 45V70M110 15H180" fill="none" stroke="#c5a46d" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <p className="mt-3 text-sm">{title}</p>
    </div>
  );
}

/**
 * Wraps a scene: mounts the WebGL canvas only when scrolled into view, pauses rendering when off screen,
 * caps pixel ratio on weak devices, respects reduced motion and falls back to a poster when WebGL is missing.
 */
export function SceneShell({ title, description, children, controls, camera = [6, 4, 8], target = [0, 0, 0], autoRotate = true, height = "h-[420px] sm:h-[560px]", fit = 1.7 }: ShellProps) {
  const host = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [tier, setTier] = useState<Tier>("low");
  const [reduced, setReduced] = useState(false);
  const [gl, setGl] = useState<boolean | null>(null);

  useEffect(() => {
    setTier(detectTier());
    setReduced(prefersReducedMotion());
    setGl(hasWebGL());
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <div ref={host} className={`relative w-full overflow-hidden rounded-3xl border border-white/10 bg-obsidian ${height}`}>
        {!gl || !inView ? (
          <ScenePoster title={title} description={description} />
        ) : (
          <Canvas
            dpr={tier === "low" ? [1, 1.5] : [1, 2]}
            frameloop={!inView ? "never" : reduced ? "demand" : "always"}
            camera={{ position: camera, fov: 45 }}
            gl={{ antialias: tier === "high", powerPreference: tier === "high" ? "high-performance" : "low-power" }}
            role="group"
            aria-label={`${title}. ${description}`}
          >
            <color attach="background" args={["#070a12"]} />
            <Lights />
            <FitWidth fit={fit} />
            <Suspense fallback={null}>{children}</Suspense>
            <OrbitControls target={target} enablePan={false} minDistance={3} maxDistance={22} autoRotate={autoRotate && !reduced} autoRotateSpeed={0.6} makeDefault />
            <TouchScroll />
          </Canvas>
        )}
        {gl && !inView && <span className="sr-only">3D scene loads when scrolled into view</span>}
        <span className="pointer-events-none absolute bottom-3 left-4 rounded-full bg-black/40 px-3 py-1 text-[11px] text-mist">
          <span className="sm:hidden">Swipe sideways to rotate · pinch to zoom</span>
          <span className="hidden sm:inline">Drag to rotate, scroll or pinch to zoom</span>
        </span>
      </div>
      {controls && <div className="mt-4">{controls}</div>}
    </div>
  );
}

export function Toggle({ pressed, onClick, children }: { pressed: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`min-h-11 self-start rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        pressed ? "border-gold bg-gold text-obsidian" : "border-white/25 text-mist hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

export function InfoPanel({ title, body }: { title: string; body: string }) {
  return (
    <div className="glass rounded-2xl p-4 text-mist" aria-live="polite">
      <p className="font-display text-lg text-white">{title}</p>
      <p className="mt-1 text-sm leading-relaxed">{body}</p>
    </div>
  );
}
