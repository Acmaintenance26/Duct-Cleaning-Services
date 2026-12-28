"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { AirFlow, DuctRun, Floor, COLORS } from "../parts";
import { clampStep, type V3 } from "../math";
import { usePlaying } from "../auto";

export const STEPS = [
  { title: "1. Initial duct inspection", text: "A technician looks inside the ducts, often with an inspection camera, to see the condition and plan the work.", cam: [0, 2.4, 5.5] as V3 },
  { title: "2. Access panel preparation", text: "Small access openings are made or opened so cleaning tools can reach the duct run.", cam: [-2, 3, 4.5] as V3 },
  { title: "3. Protective covering", text: "Floors and furnishings near vents and work areas are covered to keep the property clean.", cam: [3, 3.5, 5.5] as V3 },
  { title: "4. Negative-pressure vacuum setup", text: "A vacuum unit is connected so air is drawn through the duct, carrying loosened dust away from the room.", cam: [5, 2.5, 5] as V3 },
  { title: "5. Mechanical agitation and brushing", text: "Rotary or air-driven brushes loosen build-up from the duct walls while the vacuum runs.", cam: [0, 1.8, 4.5] as V3 },
  { title: "6. Removal of debris", text: "Loosened debris is drawn into the vacuum unit and contained for disposal.", cam: [4, 2.5, 4] as V3 },
  { title: "7. Filter inspection", text: "The filter is checked and the technician advises whether it should be cleaned or replaced.", cam: [-5, 2.5, 4] as V3 },
  { title: "8. Final inspection", text: "The duct is checked again and the result is shown to the customer.", cam: [0, 2.4, 5.5] as V3 },
];

function CameraRig({ step }: { step: number }) {
  const { camera, controls } = useThree();
  const anim = useRef<{ t: number; from: THREE.Vector3; to: THREE.Vector3 } | null>(null);
  useEffect(() => {
    anim.current = { t: 0, from: camera.position.clone(), to: new THREE.Vector3(...STEPS[step].cam) };
  }, [step, camera]);
  useFrame((_, dt) => {
    const a = anim.current;
    if (!a) return;
    a.t = Math.min(1, a.t + dt / 1.1);
    const k = 1 - Math.pow(1 - a.t, 3);
    camera.position.lerpVectors(a.from, a.to, k);
    (controls as unknown as { update?: () => void } | null)?.update?.();
    if (a.t >= 1) anim.current = null;
  });
  return null;
}

function Brush({ active }: { active: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    g.current.position.x = -1.5 + (Math.sin(clock.elapsedTime * 1.2) * 0.5 + 0.5) * 3;
    g.current.rotation.x = clock.elapsedTime * 10;
  });
  return (
    <group visible={active} ref={g} position={[0, -0.05, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.9, 10]} />
        <meshStandardMaterial color={COLORS.metalDark} />
      </mesh>
      {Array.from({ length: 24 }).map((_, i) => (
        <mesh key={i} rotation={[(i / 24) * Math.PI * 2, 0, 0]} position={[0, 0, 0]}>
          <boxGeometry args={[0.7, 0.01, 0.01]} />
          <meshStandardMaterial color={COLORS.returnAir} />
        </mesh>
      ))}
    </group>
  );
}

const ductFrom: V3 = [-3, 0.6, 0];
const ductTo: V3 = [3, 0.6, 0];

export default function ProcessScene() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = usePlaying();

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 4500);
    return () => clearInterval(id);
  }, [playing]);
  const go = (next: (x: number) => number) => {
    setPlaying(false);
    setStep(next);
  };

  const dirty = step <= 4;
  const s = STEPS[step];

  return (
    <SceneShell
      title="Professional duct cleaning process walkthrough"
      description="An animated 3D walkthrough in eight steps: inspection, access, protection, vacuum setup, brushing, debris removal, filter check and final inspection."
      camera={STEPS[0].cam}
      target={[0, 0.5, 0]}
      autoRotate={false}
      controls={
        <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="flex flex-wrap gap-2">
              <Toggle pressed={playing} onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play walkthrough"}</Toggle>
              <button type="button" className="min-h-11 rounded-full border border-white/25 px-4 text-sm text-mist hover:bg-white/10" onClick={() => go((x) => clampStep(x - 1, STEPS.length))}>Previous</button>
              <button type="button" className="min-h-11 rounded-full border border-white/25 px-4 text-sm text-mist hover:bg-white/10" onClick={() => go((x) => clampStep(x + 1, STEPS.length))}>Next</button>
            </div>
            <ol className="mt-3 grid grid-cols-4 gap-2 text-xs text-mist sm:grid-cols-8">
              {STEPS.map((st, i) => (
                <li key={st.title}>
                  <button type="button" onClick={() => go(() => i)} aria-current={i === step} className={`w-full rounded-lg border px-1 py-2 ${i === step ? "border-gold text-gold" : "border-white/15 hover:bg-white/10"}`}>
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <InfoPanel title={s.title} body={s.text} />
            <p className="mt-2 text-xs text-mist/80">Actual procedures vary with duct design and site conditions.</p>
          </div>
        </div>
      }
    >
      <CameraRig step={step} />
      <Floor y={-1} />
      <DuctRun from={ductFrom} to={ductTo} w={1.2} h={1} dirty={dirty} xray seed={5} highlight={step === 0 || step === 7} />
      {/* access panel */}
      <mesh position={[-0.2, step >= 1 ? 1.35 : 1.12, step >= 1 ? 0.8 : 0]} rotation={[step >= 1 ? 0.9 : 0, 0, 0]}>
        <boxGeometry args={[0.9, 0.04, 0.7]} />
        <meshStandardMaterial color={COLORS.metalDark} />
      </mesh>
      {/* floor protection */}
      <mesh visible={step >= 2 && step <= 6} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.97, 0]}>
        <planeGeometry args={[9, 4]} />
        <meshStandardMaterial color={COLORS.supply} transparent opacity={0.35} />
      </mesh>
      {/* vacuum unit and hose */}
      <group visible={step >= 3 && step <= 6} position={[5, -0.3, 0]}>
        <mesh>
          <cylinderGeometry args={[0.7, 0.7, 1.3, 24]} />
          <meshStandardMaterial color={COLORS.metalDark} metalness={0.5} roughness={0.5} />
        </mesh>
        <mesh position={[-0.9, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.18, 0.18, 2.2, 12]} />
          <meshStandardMaterial color="#222c3d" />
        </mesh>
      </group>
      <Brush active={step === 4} />
      <AirFlow path={[[-3, 0.6, 0], [3, 0.6, 0], [4.3, 0.6, 0]]} active={step >= 3 && step <= 5} color={COLORS.returnAir} count={30} speed={0.25} size={0.06} />
      {/* inspection camera head */}
      <mesh visible={step === 0 || step === 7} position={[step === 0 ? -1.2 : 1.2, 0.35, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.2, 12]} />
        <meshStandardMaterial color="#e8eef4" emissive="#38a6d9" emissiveIntensity={0.6} />
      </mesh>
      {/* filter slab */}
      <mesh visible={step === 6} position={[-3.4, 0.6, 1.1]}>
        <boxGeometry args={[0.12, 1.1, 1.1]} />
        <meshStandardMaterial color="#f4f1e8" emissive="#38a6d9" emissiveIntensity={0.4} />
      </mesh>
      {/* final check marker */}
      <mesh visible={step === 7} position={[0, 2.2, 0]}>
        <torusGeometry args={[0.35, 0.05, 12, 40]} />
        <meshStandardMaterial color={COLORS.ok} emissive={COLORS.ok} emissiveIntensity={0.6} />
      </mesh>
    </SceneShell>
  );
}
