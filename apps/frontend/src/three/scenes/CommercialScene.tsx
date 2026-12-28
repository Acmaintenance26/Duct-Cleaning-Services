"use client";

import { useState } from "react";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { Ahu, AirFlow, DuctRun, Vent, COLORS } from "../parts";
import type { V3 } from "../math";

const ZONES = [
  { id: "open", name: "Open-plan office", xs: [-3.5, -1.5, 0.5], desc: "Large open areas are served by several ceiling diffusers fed from a shared trunk duct." },
  { id: "meeting", name: "Meeting rooms", xs: [3, 5], desc: "Enclosed rooms have their own branch and diffusers so temperature can differ from the open office." },
] as const;

const TRUNK_Y = 3;
const TRUNK_Z = 0;

export default function CommercialScene({ compact = false }: { compact?: boolean }) {
  const [zone, setZone] = useState<string>("open");
  const [supply, setSupply] = useState(true);
  const [ret, setRet] = useState(true);
  const [ceiling, setCeiling] = useState(true);
  const z = ZONES.find((x) => x.id === zone)!;

  const supplyPath: V3[] = [[-6.4, TRUNK_Y, 0], [6, TRUNK_Y, 0]];
  const returnPath: V3[] = [[6, 3.7, -2.5], [-6.6, 3.7, -2.5], [-6.6, 2.4, -2.5]];

  return (
    <SceneShell
      title="Commercial office HVAC duct network"
      description="An office floor with a ceiling trunk duct, branch ducts and diffusers, a return plenum above the ceiling and a large air handling unit."
      camera={compact ? [11.9, 8.4, 13.3] : [8.5, 6, 9.5]}
      fit={compact ? 1.2 : undefined}
      target={[0, 2, 0]}
      height={compact ? "h-[300px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-wrap gap-2">
            {ZONES.map((x) => (
              <button key={x.id} type="button" aria-pressed={zone === x.id} onClick={() => setZone(x.id)} className={`min-h-11 rounded-full border px-4 py-2 text-sm ${zone === x.id ? "border-gold text-gold" : "border-white/25 text-mist hover:bg-white/10"}`}>
                {x.name}
              </button>
            ))}
            <Toggle pressed={supply} onClick={() => setSupply((v) => !v)}>Supply air</Toggle>
            <Toggle pressed={ret} onClick={() => setRet((v) => !v)}>Return air</Toggle>
            <Toggle pressed={ceiling} onClick={() => setCeiling((v) => !v)}>Ceiling</Toggle>
          </div>
          <InfoPanel title={z.name} body={z.desc} />
        </div>
      )}
    >
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[15, 0.1, 8]} />
        <meshStandardMaterial color="#1b2a45" />
      </mesh>
      {ceiling && (
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[15, 0.06, 8]} />
          <meshStandardMaterial color="#cfe3f2" transparent opacity={0.16} depthWrite={false} />
        </mesh>
      )}
      {/* desks */}
      {[-4, -2, 0].flatMap((x) => [-2, 2].map((zz) => (
        <mesh key={`${x}-${zz}`} position={[x, 0.4, zz]}>
          <boxGeometry args={[1.4, 0.06, 0.8]} />
          <meshStandardMaterial color="#2a3b5c" />
        </mesh>
      )))}
      {/* meeting room glass */}
      <mesh position={[4, 1.2, 0]}>
        <boxGeometry args={[4, 2.4, 6]} />
        <meshStandardMaterial color="#38a6d9" transparent opacity={0.07} depthWrite={false} />
      </mesh>

      <group visible={supply}>
        <Ahu pos={[-7.4, 3.3, 0]} />
        <DuctRun from={[-6.4, TRUNK_Y, TRUNK_Z]} to={[6, TRUNK_Y, TRUNK_Z]} w={1.1} h={0.6} xray seed={3} highlight />
        {[...ZONES[0].xs, ...ZONES[1].xs].map((x) => {
          const on = (ZONES[0].xs as readonly number[]).includes(x) ? zone === "open" : zone === "meeting";
          return (
            <group key={x}>
              <DuctRun from={[x, TRUNK_Y, 0.4]} to={[x, TRUNK_Y, 2.2]} w={0.45} h={0.35} xray highlight={on} seed={x + 20} />
              <Vent pos={[x, TRUNK_Y - 0.05, 2.3]} size={0.55} highlight={on} facing="up" />
              <DuctRun from={[x, TRUNK_Y, -0.4]} to={[x, TRUNK_Y, -2.2]} w={0.45} h={0.35} xray highlight={on} seed={x + 40} />
              <Vent pos={[x, TRUNK_Y - 0.05, -2.3]} size={0.55} highlight={on} facing="up" />
            </group>
          );
        })}
        <AirFlow path={supplyPath} active count={34} speed={0.1} />
      </group>
      <group visible={ret}>
        <DuctRun from={[6, 3.7, -2.5]} to={[-6.6, 3.7, -2.5]} w={1.2} h={0.5} xray seed={9} />
        <Vent pos={[5.5, 2.45, -2.5]} size={0.7} kind="return" facing="up" />
        <AirFlow path={returnPath} active color={COLORS.returnAir} count={26} speed={0.1} />
      </group>
    </SceneShell>
  );
}
