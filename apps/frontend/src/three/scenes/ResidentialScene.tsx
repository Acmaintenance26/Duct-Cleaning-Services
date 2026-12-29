"use client";

import { useState } from "react";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { AirFlow, DuctRun, Vent, COLORS } from "../parts";
import type { V3 } from "../math";

interface Room {
  id: string;
  name: string;
  x: number;
  floor: 0 | 1;
  z: number; // branch direction offset
}

const ROOMS: Room[] = [
  { id: "living", name: "Living room", x: -2.8, floor: 0, z: 1.6 },
  { id: "kitchen", name: "Kitchen and dining", x: 0, floor: 0, z: -1.6 },
  { id: "majlis", name: "Majlis", x: 2.8, floor: 0, z: 1.6 },
  { id: "master", name: "Master bedroom", x: -2.8, floor: 1, z: -1.6 },
  { id: "bed2", name: "Bedroom 2", x: 0, floor: 1, z: 1.6 },
  { id: "bed3", name: "Bedroom 3", x: 2.8, floor: 1, z: -1.6 },
];

const TRUNK_Y = [2.15, 4.95];
const RISER_X = -4.4;

export default function ResidentialScene({ compact = false }: { compact?: boolean }) {
  const [sel, setSel] = useState<string>("living");
  const [flow, setFlow] = useState(true);
  const [shell, setShell] = useState(true);
  const room = ROOMS.find((r) => r.id === sel)!;

  const flowPath: V3[] = [
    [RISER_X, 0.9, 0],
    [RISER_X, TRUNK_Y[room.floor], 0],
    [room.x, TRUNK_Y[room.floor], 0],
    [room.x, TRUNK_Y[room.floor], room.z],
  ];

  return (
    <SceneShell
      title="Residential villa HVAC duct layout"
      description="A two-storey villa cut-away. Select a room to highlight the duct route from the air handling unit to that room's air outlet."
      camera={compact ? [8.75, 6.88, 11.25] : [7, 5.5, 9]}
      fit={compact ? 1.2 : undefined}
      target={[0, 2.4, 0]}
      height={compact ? "h-[300px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-wrap gap-2">
            {ROOMS.map((r) => (
              <button key={r.id} type="button" aria-pressed={sel === r.id} onClick={() => setSel(r.id)} className={`min-h-11 rounded-full border px-4 py-2 text-sm ${sel === r.id ? "border-gold text-gold" : "border-white/25 text-mist hover:bg-white/10"}`}>
                {r.name}
              </button>
            ))}
            <Toggle pressed={flow} onClick={() => setFlow((v) => !v)}>Airflow</Toggle>
            <Toggle pressed={shell} onClick={() => setShell((v) => !v)}>Show walls</Toggle>
          </div>
          <InfoPanel title={room.name} body={`${room.floor === 0 ? "Ground" : "First"} floor. Air reaches this room through a branch duct from the ceiling trunk and leaves through the supply outlet. Layouts in real villas differ; this is a typical example.`} />
        </div>
      )}
    >
      {/* slabs and walls */}
      {[0, 1].map((f) => (
        <group key={f}>
          <mesh position={[0, f * 2.8 - 0.05, 0]}>
            <boxGeometry args={[9, 0.1, 6]} />
            <meshStandardMaterial color="#1b2a45" />
          </mesh>
          {shell && (
            <mesh position={[0, f * 2.8 + 1.25, 0]}>
              <boxGeometry args={[9, 2.5, 6]} />
              <meshStandardMaterial color="#38a6d9" transparent opacity={0.07} depthWrite={false} wireframe={false} />
            </mesh>
          )}
        </group>
      ))}
      <mesh position={[0, 5.55, 0]}>
        <boxGeometry args={[9.2, 0.12, 6.2]} />
        <meshStandardMaterial color="#10192b" />
      </mesh>

      {/* AHU and riser */}
      <mesh position={[RISER_X, 0.8, 0]}>
        <boxGeometry args={[1, 1.4, 1.2]} />
        <meshStandardMaterial color="#cdd8e3" metalness={0.5} roughness={0.5} />
      </mesh>
      <DuctRun from={[RISER_X, 1.5, 0]} to={[RISER_X, TRUNK_Y[1], 0]} w={0.5} h={0.5} xray />
      {TRUNK_Y.map((y, f) => (
        <DuctRun key={y} from={[RISER_X, y, 0]} to={[3.6, y, 0]} w={0.6} h={0.45} xray highlight={room.floor === f && sel !== ""} seed={f + 1} />
      ))}

      {ROOMS.map((r) => {
        const y = TRUNK_Y[r.floor];
        const on = r.id === sel;
        return (
          <group key={r.id} onClick={(e) => { e.stopPropagation(); setSel(r.id); }}>
            <DuctRun from={[r.x, y, 0]} to={[r.x, y, r.z]} w={0.4} h={0.35} xray highlight={on} seed={11} />
            <Vent pos={[r.x, y - 0.05, r.z]} size={0.5} highlight={on} facing="up" />
            <mesh position={[r.x, r.floor * 2.8 + 1.2, r.z * 0.4]}>
              <boxGeometry args={[2.5, 2.3, 4.2]} />
              <meshStandardMaterial color={on ? COLORS.supply : "#ffffff"} transparent opacity={on ? 0.1 : 0.02} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
      <AirFlow path={flowPath} active={flow} count={30} speed={0.12} />
    </SceneShell>
  );
}
