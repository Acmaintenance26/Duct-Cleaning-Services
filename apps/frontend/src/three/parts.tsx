"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { axisOf, pointAt, runLength, seeded, type V3 } from "./math";

export const COLORS = {
  metal: "#9fb4c8",
  metalDark: "#8aa3bd",
  clean: "#d6e6f3",
  dirtyWall: "#5b4a3c",
  debris: "#3a2c22",
  supply: "#38a6d9",
  returnAir: "#c5a46d",
  highlight: "#38a6d9",
  ok: "#079b70",
};

const mid = (a: V3, b: V3): V3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];

export interface DuctRunProps {
  from: V3;
  to: V3;
  w?: number;
  h?: number;
  t?: number;
  dirty?: boolean;
  highlight?: boolean;
  xray?: boolean;
  seed?: number;
}

/** Hollow rectangular duct between two axis-aligned points. Dirty state shows grime and debris inside. */
export function DuctRun({ from, to, w = 0.8, h = 0.6, t = 0.05, dirty = false, highlight = false, xray = false, seed = 1 }: DuctRunProps) {
  const axis = axisOf(from, to);
  const len = runLength(from, to);
  const rot: V3 = axis === "x" ? [0, 0, 0] : axis === "z" ? [0, Math.PI / 2, 0] : [0, 0, Math.PI / 2];

  const wall = (
    <meshStandardMaterial
      color={dirty ? COLORS.dirtyWall : COLORS.metal}
      metalness={dirty ? 0.1 : 0.7}
      roughness={dirty ? 0.95 : 0.35}
      emissive={highlight ? COLORS.highlight : "#000000"}
      emissiveIntensity={highlight ? 0.45 : 0}
      transparent={xray}
      opacity={xray ? 0.22 : 1}
      depthWrite={!xray}
    />
  );

  return (
    <group position={mid(from, to)} rotation={rot}>
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[len, t, w]} />
        {wall}
      </mesh>
      <mesh position={[0, -h / 2, 0]}>
        <boxGeometry args={[len, t, w]} />
        {wall}
      </mesh>
      <mesh position={[0, 0, w / 2]}>
        <boxGeometry args={[len, h, t]} />
        {wall}
      </mesh>
      <mesh position={[0, 0, -w / 2]}>
        <boxGeometry args={[len, h, t]} />
        {wall}
      </mesh>
      {dirty && <Debris len={len} w={w} h={h} t={t} seed={seed} />}
    </group>
  );
}

function Debris({ len, w, h, t, seed }: { len: number; w: number; h: number; t: number; seed: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = Math.min(400, Math.max(6, Math.floor(len * 22)));
  useEffect(() => {
    const m = ref.current;
    if (!m) return;
    const rnd = seeded(seed * 97 + 13);
    const o = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const s = 0.03 + rnd() * 0.07;
      o.position.set((rnd() - 0.5) * (len - t * 2), -h / 2 + t / 2 + s / 2, (rnd() - 0.5) * (w - t * 2));
      o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      o.scale.set(s * (1 + rnd()), s * 0.6, s * (1 + rnd()));
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, [count, len, w, h, t, seed]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={COLORS.debris} roughness={1} />
    </instancedMesh>
  );
}

export function Vent({ pos, size = 0.7, kind = "supply", highlight = false, facing = "down" }: { pos: V3; size?: number; kind?: "supply" | "return"; highlight?: boolean; facing?: "down" | "up" }) {
  const color = kind === "supply" ? COLORS.supply : COLORS.returnAir;
  const slats = 5;
  return (
    <group position={pos} rotation={[facing === "up" ? Math.PI : 0, 0, 0]}>
      <mesh>
        <boxGeometry args={[size, 0.05, size]} />
        <meshStandardMaterial color="#e8eef4" metalness={0.3} roughness={0.4} emissive={highlight ? color : "#000"} emissiveIntensity={highlight ? 0.6 : 0} />
      </mesh>
      {Array.from({ length: slats }).map((_, i) => (
        <mesh key={i} position={[0, -0.03, -size / 2 + ((i + 0.5) * size) / slats]}>
          <boxGeometry args={[size * 0.88, 0.02, (size / slats) * 0.45]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}

export function Damper({ pos, axis = "x", size = 0.6, highlight = false, animate = true }: { pos: V3; axis?: "x" | "z"; size?: number; highlight?: boolean; animate?: boolean }) {
  const blade = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (blade.current && animate) blade.current.rotation.z = Math.sin(clock.elapsedTime * 0.8) * 0.5 + 0.7;
  });
  return (
    <group position={pos} rotation={[0, axis === "z" ? Math.PI / 2 : 0, 0]}>
      <mesh ref={blade}>
        <boxGeometry args={[0.04, size * 0.85, size * 1.1]} />
        <meshStandardMaterial color={COLORS.returnAir} emissive={highlight ? COLORS.highlight : "#000"} emissiveIntensity={highlight ? 0.5 : 0} />
      </mesh>
    </group>
  );
}

export function Ahu({ pos = [0, 0, 0], dirty = false, highlight = false, filterHighlight = false, fan = true }: { pos?: V3; dirty?: boolean; highlight?: boolean; filterHighlight?: boolean; fan?: boolean }) {
  const rotor = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (rotor.current && fan) rotor.current.rotation.x += dt * 6;
  });
  return (
    <group position={pos}>
      <mesh>
        <boxGeometry args={[2.2, 1.5, 1.5]} />
        <meshStandardMaterial color="#cdd8e3" metalness={0.5} roughness={0.45} emissive={highlight ? COLORS.highlight : "#000"} emissiveIntensity={highlight ? 0.4 : 0} />
      </mesh>
      {/* filter bank */}
      <mesh position={[-1.18, 0, 0]}>
        <boxGeometry args={[0.16, 1.2, 1.2]} />
        <meshStandardMaterial color={dirty ? "#6b5a4a" : "#f4f1e8"} roughness={1} emissive={filterHighlight ? COLORS.highlight : "#000"} emissiveIntensity={filterHighlight ? 0.6 : 0} />
      </mesh>
      {/* fan, visible on the +x face */}
      <group ref={rotor} position={[1.12, 0, 0]}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} rotation={[(i * Math.PI) / 3, 0, 0]} position={[0, 0, 0]}>
            <boxGeometry args={[0.04, 0.9, 0.12]} />
            <meshStandardMaterial color={COLORS.metalDark} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Small moving dots that show air direction along a polyline path. */
export function AirFlow({ path, count = 36, speed = 0.08, color = COLORS.supply, active = true, size = 0.07 }: { path: V3[]; count?: number; speed?: number; color?: string; active?: boolean; size?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(() => Array.from({ length: count }, (_, i) => i / count), [count]);

  const place = (time: number) => {
    const m = ref.current;
    if (!m) return;
    for (let i = 0; i < count; i++) {
      const [x, y, z] = pointAt(path, offsets[i] + time * speed);
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  };

  useEffect(() => place(0), []); // eslint-disable-line react-hooks/exhaustive-deps
  useFrame(({ clock }) => {
    if (active) place(clock.elapsedTime);
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} visible={active}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </instancedMesh>
  );
}

export function Floor({ y = -2.2, size = 40, color = "#0e1b33" }: { y?: number; size?: number; color?: string }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}>
      <planeGeometry args={[size, size]} />
      <meshStandardMaterial color={color} roughness={1} />
    </mesh>
  );
}

export function Lights() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <hemisphereLight args={["#cfe4ff", "#1b2a45", 1.0]} />
      <directionalLight position={[6, 9, 5]} intensity={2.6} />
      <directionalLight position={[-6, 4, -6]} intensity={0.5} color="#8fc9ff" />
    </>
  );
}
