"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { COLORS } from "../parts";

const ITEMS = [
  { id: "vacuum", name: "Industrial vacuum unit", text: "Creates negative pressure so loosened dust is pulled out of the duct system instead of into the room." },
  { id: "brush", name: "Rotary duct brush", text: "A spinning brush head that loosens build-up from the inside walls of a duct." },
  { id: "camera", name: "Inspection camera", text: "A camera on a flexible cable that lets the technician see inside ducts before and after cleaning." },
  { id: "hose", name: "Flexible hose", text: "Connects the vacuum unit to the duct opening so debris can be carried away." },
  { id: "filter", name: "Air filter", text: "Pleated filter media that traps dust before it enters the air handling unit." },
  { id: "gauge", name: "HVAC inspection gauge", text: "A handheld instrument used to check the condition and airflow of the system." },
] as const;
type Id = (typeof ITEMS)[number]["id"];

function Tube({ points, r = 0.08, color = "#222c3d" }: { points: [number, number, number][]; r?: number; color?: string }) {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), 64, r, 12, false), [points, r]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

function Vacuum() {
  return (
    <group>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[1.8, 0.2, 1.4]} />
        <meshStandardMaterial color="#1b2a45" />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 1.4, 32]} />
        <meshStandardMaterial color={COLORS.metalDark} metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.75, 0.75, 0.15, 32]} />
        <meshStandardMaterial color={COLORS.supply} />
      </mesh>
      {[-0.7, 0.7].map((x) => (
        <mesh key={x} position={[x, 0.15, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.12, 20]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      ))}
      <Tube points={[[0.7, 1.2, 0], [1.4, 1.5, 0.3], [1.8, 0.6, 0.8], [1.2, 0.2, 1.4]]} r={0.12} />
    </group>
  );
}

function Brush() {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current) g.current.rotation.x += dt * 8;
  });
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-1.5, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 2, 12]} />
        <meshStandardMaterial color={COLORS.metalDark} />
      </mesh>
      <group ref={g}>
        {Array.from({ length: 60 }).map((_, i) => (
          <mesh key={i} rotation={[(i / 60) * Math.PI * 2, 0, 0]} position={[0.4 + (i % 5) * 0.12, 0, 0]}>
            <boxGeometry args={[0.04, 1.1, 0.02]} />
            <meshStandardMaterial color={COLORS.returnAir} />
          </mesh>
        ))}
        <mesh rotation={[0, 0, Math.PI / 2]} position={[0.65, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.8, 12]} />
          <meshStandardMaterial color={COLORS.metalDark} />
        </mesh>
      </group>
    </group>
  );
}

function Camera() {
  return (
    <group>
      <mesh position={[-1.4, 0.5, 0]}>
        <boxGeometry args={[1.3, 0.9, 0.12]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[-1.4, 0.5, 0.07]}>
        <boxGeometry args={[1.1, 0.7, 0.01]} />
        <meshStandardMaterial color="#38a6d9" emissive="#38a6d9" emissiveIntensity={0.5} />
      </mesh>
      <Tube points={[[-0.8, 0.1, 0], [0, -0.3, 0.6], [1, 0.2, 0.2], [1.8, 0.1, 0]]} r={0.04} color="#d6e6f3" />
      <mesh position={[1.9, 0.1, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.3, 16]} />
        <meshStandardMaterial color="#e8eef4" emissive="#ffffff" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Hose() {
  const pts: [number, number, number][] = [[-1.8, 0, 0], [-0.8, 0.8, 0.4], [0.5, -0.3, 0.2], [1.8, 0.6, -0.2]];
  const rings = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return c.getSpacedPoints(36).map((p, i, arr) => ({ p, t: c.getTangent(i / (arr.length - 1)) }));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group>
      <Tube points={pts} r={0.22} color="#2b3547" />
      {rings.map((r, i) => (
        <mesh key={i} position={r.p} quaternion={new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), r.t)}>
          <torusGeometry args={[0.23, 0.03, 8, 16]} />
          <meshStandardMaterial color={COLORS.metalDark} />
        </mesh>
      ))}
    </group>
  );
}

function Filter() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[2, 2, 0.2]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {Array.from({ length: 16 }).map((_, i) => (
        <mesh key={i} position={[-0.85 + i * 0.113, 0, 0.12]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.05, 1.8, 0.1]} />
          <meshStandardMaterial color="#f4f1e8" />
        </mesh>
      ))}
    </group>
  );
}

function Gauge() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.2, 1.8, 0.4]} />
        <meshStandardMaterial color="#1b2a45" />
      </mesh>
      <mesh position={[0, 0.4, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.04, 32]} />
        <meshStandardMaterial color="#f5f7fa" />
      </mesh>
      <mesh position={[0.1, 0.45, 0.26]} rotation={[0, 0, -0.9]}>
        <boxGeometry args={[0.03, 0.35, 0.01]} />
        <meshStandardMaterial color="#c0392b" />
      </mesh>
      <mesh position={[0, -0.4, 0.21]}>
        <boxGeometry args={[0.8, 0.3, 0.02]} />
        <meshStandardMaterial color={COLORS.supply} emissive={COLORS.supply} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 1.2, 10]} />
        <meshStandardMaterial color={COLORS.metalDark} />
      </mesh>
    </group>
  );
}

const MODELS: Record<Id, () => React.JSX.Element> = { vacuum: Vacuum, brush: Brush, camera: Camera, hose: Hose, filter: Filter, gauge: Gauge };

function Turntable({ id, spin }: { id: Id; spin: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (g.current && spin) g.current.rotation.y += dt * 0.5;
  });
  const Model = MODELS[id];
  return (
    <group>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[2.6, 2.8, 0.1, 48]} />
        <meshStandardMaterial color="#10192b" metalness={0.3} roughness={0.6} />
      </mesh>
      <group ref={g} position={[0, 0.3, 0]}>
        <Model />
      </group>
    </group>
  );
}

export default function EquipmentScene({ compact = false }: { compact?: boolean }) {
  const [id, setId] = useState<Id>("vacuum");
  const [spin, setSpin] = useState(true);
  const item = ITEMS.find((i) => i.id === id)!;
  return (
    <SceneShell
      title="Duct cleaning equipment showcase"
      description="Illustrative 3D models of typical duct cleaning equipment you can rotate and inspect."
      camera={[2.6, 2.2, 4.2]}
      target={[0, 1, 0]}
      autoRotate={false}
      height={compact ? "h-[300px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-wrap gap-2">
            {ITEMS.map((i) => (
              <button key={i.id} type="button" aria-pressed={id === i.id} onClick={() => setId(i.id)} className={`min-h-11 rounded-full border px-4 py-2 text-sm ${id === i.id ? "border-gold text-gold" : "border-white/25 text-mist hover:bg-white/10"}`}>
                {i.name}
              </button>
            ))}
            <Toggle pressed={spin} onClick={() => setSpin((v) => !v)}>Turntable</Toggle>
          </div>
          <div>
            <InfoPanel title={item.name} body={item.text} />
            <p className="mt-2 text-xs text-mist/80">Illustrative models of typical equipment. The company confirms the exact equipment it uses.</p>
          </div>
        </div>
      )}
    >
      <Turntable id={id} spin={spin} />
    </SceneShell>
  );
}
