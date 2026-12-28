"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { usePlaying } from "../auto";
import { Ahu, Damper, DuctRun, Floor, Vent, COLORS } from "../parts";
import type { V3 } from "../math";

type Id = "ahu" | "filter" | "damper" | "trunk" | "vent" | "return";

interface Part {
  name: string;
  text: string;
  note: string;
  hotspot: V3;
  cam: V3;
  look: V3;
}

const PARTS: Record<Id, Part> = {
  ahu: { name: "Air handling unit", text: "Contains the fan and cooling coil. It moves air through the whole duct system.", note: "Dust on the coil and fan can reduce airflow. Coil and unit cleaning is a separate service from duct cleaning.", hotspot: [-3.3, 1.2, 0], cam: [-5.5, 2.5, 4], look: [-3.3, 0.3, 0] },
  filter: { name: "Filter", text: "Catches airborne dust before it reaches the coil and ducts.", note: "A dirty or missing filter lets more dust into the system. Check and replace filters as the manufacturer advises.", hotspot: [-4.4, 0.6, 0], cam: [-6.5, 1.8, 3], look: [-4.2, 0.1, 0] },
  damper: { name: "Damper", text: "An adjustable blade that balances how much air each branch receives.", note: "Dampers should only be adjusted by someone who understands the system, as it changes room airflow.", hotspot: [-1.2, 1.1, 0], cam: [-1.2, 2.2, 3.5], look: [-1.2, 0.2, 0] },
  trunk: { name: "Main duct", text: "The largest duct. It carries conditioned air away from the unit and feeds the branches.", note: "Accessibility of the main duct affects how a cleaning job is carried out.", hotspot: [0.3, 1.1, 0], cam: [0.5, 3, 4.5], look: [0.3, 0.2, 0] },
  vent: { name: "Supply vent", text: "The outlet where air enters the room.", note: "Visible dust around vents is a sign that an inspection may be useful, but it does not prove the ducts are dirty.", hotspot: [0.6, 1.0, 3.1], cam: [0.6, 2.6, 6], look: [0.6, 0.2, 3] },
  return: { name: "Return duct", text: "Carries air from the room back to the unit so it can be filtered and cooled again.", note: "Return paths pull in dust from the room, so they are included in an inspection.", hotspot: [-1, -0.3, -2.5], cam: [0, 1.5, -6], look: [-1, -1.2, -2.5] },
};

function CameraRig({ goal }: { goal: { cam: V3; look: V3 } | null }) {
  const { camera, controls } = useThree();
  const target = useRef<{ cam: THREE.Vector3; look: THREE.Vector3 } | null>(null);
  useEffect(() => {
    target.current = goal ? { cam: new THREE.Vector3(...goal.cam), look: new THREE.Vector3(...goal.look) } : null;
  }, [goal]);
  useFrame((_, dt) => {
    const t = target.current;
    if (!t) return;
    const k = 1 - Math.pow(0.001, dt);
    camera.position.lerp(t.cam, k);
    const c = controls as unknown as { target?: THREE.Vector3; update?: () => void } | null;
    if (c?.target) {
      c.target.lerp(t.look, k);
      c.update?.();
    }
    if (camera.position.distanceTo(t.cam) < 0.05) target.current = null;
  });
  return null;
}

function Hotspot({ pos, active, onPick }: { pos: V3; active: boolean; onPick: () => void }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 3) * 0.15);
  });
  return (
    <mesh ref={ref} position={pos} onClick={(e) => { e.stopPropagation(); onPick(); }}>
      <sphereGeometry args={[0.16, 16, 16]} />
      <meshStandardMaterial color={active ? COLORS.returnAir : COLORS.highlight} emissive={active ? COLORS.returnAir : COLORS.highlight} emissiveIntensity={0.9} />
    </mesh>
  );
}

export default function ComponentExplorerScene({ compact = false }: { compact?: boolean }) {
  const [sel, setSel] = useState<Id>("ahu");
  const [goal, setGoal] = useState<{ cam: V3; look: V3 } | null>(null);
  const [playing, setPlaying] = usePlaying();
  const ids = Object.keys(PARTS) as Id[];
  const show = (id: Id) => {
    setSel(id);
    setGoal({ cam: PARTS[id].cam, look: PARTS[id].look });
  };
  const pick = (id: Id) => {
    setPlaying(false);
    show(id);
  };

  // Guided tour: fly to each part in turn until the visitor picks one.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => show(ids[(ids.indexOf(sel) + 1) % ids.length]), 3500);
    return () => clearTimeout(t);
  }, [sel, playing]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <SceneShell
      title="Interactive HVAC component explorer"
      description="A duct system with six glowing hotspots: air handling unit, filter, damper, main duct, supply vent and return duct. Select a hotspot or a button to fly the camera to that part and read about it."
      camera={[4.5, 3.2, 6]}
      target={[0, -0.3, 0.5]}
      autoRotate={false}
      height={compact ? "h-[380px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-wrap gap-2">
            {ids.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => pick(id)}
                aria-pressed={sel === id}
                className={`min-h-11 self-start rounded-full border px-4 py-2 text-sm ${sel === id ? "border-gold text-gold" : "border-white/25 text-mist hover:bg-white/10"}`}
              >
                {PARTS[id].name}
              </button>
            ))}
            <Toggle pressed={playing} onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play tour"}</Toggle>
            <button type="button" onClick={() => { setPlaying(false); setGoal({ cam: [4.5, 3.2, 6], look: [0, -0.3, 0.5] }); }} className="min-h-11 self-start rounded-full border border-white/25 px-4 py-2 text-sm text-mist hover:bg-white/10">
              Reset view
            </button>
          </div>
          <InfoPanel title={PARTS[sel].name} body={`${PARTS[sel].text} ${PARTS[sel].note}`} />
        </div>
      )}
    >
      <CameraRig goal={goal} />
      <Floor />
      <Ahu pos={[-3.3, 0.1, 0]} highlight={sel === "ahu"} filterHighlight={sel === "filter"} />
      <DuctRun from={[-2.2, 0.2, 0]} to={[1.8, 0.2, 0]} w={1} h={0.7} xray highlight={sel === "trunk"} seed={1} />
      <Damper pos={[-1.2, 0.2, 0]} highlight={sel === "damper"} />
      {[-0.6, 0.6, 1.5].map((x, i) => (
        <DuctRun key={x} from={[x, 0.2, 0.5]} to={[x, 0.2, 3]} w={0.55} h={0.5} xray seed={i + 2} />
      ))}
      {[-0.6, 0.6, 1.5].map((x) => (
        <Vent key={x} pos={[x, 0.2, 3.1]} size={0.6} facing="up" highlight={sel === "vent"} />
      ))}
      <DuctRun from={[3.5, -1.2, -2.5]} to={[-4, -1.2, -2.5]} w={0.9} h={0.6} xray highlight={sel === "return"} seed={7} />
      <DuctRun from={[-4, -1.2, -2.5]} to={[-4, -1.2, 0]} w={0.9} h={0.6} xray highlight={sel === "return"} seed={8} />
      <DuctRun from={[-4, -1.2, 0]} to={[-4, -0.6, 0]} w={0.9} h={0.6} xray highlight={sel === "return"} seed={9} />
      {ids.map((id) => (
        <Hotspot key={id} pos={PARTS[id].hotspot} active={sel === id} onPick={() => pick(id)} />
      ))}
    </SceneShell>
  );
}
