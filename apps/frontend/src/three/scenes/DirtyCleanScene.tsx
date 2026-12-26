"use client";

import { useMemo, useState } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneShell } from "../SceneShell";
import { Floor, COLORS } from "../parts";
import { seeded } from "../math";

const LEN = 8;
const W = 1.6;
const H = 1.2;

function Compare({ split }: { split: number }) {
  const { gl } = useThree();
  gl.localClippingEnabled = true;
  const x = -LEN / 2 + split * LEN;

  // keep the left of the slider "dirty", right "clean": each duct copy is clipped by an opposing plane
  const [dirtyPlane, cleanPlane] = useMemo(
    () => [new THREE.Plane(new THREE.Vector3(-1, 0, 0), x), new THREE.Plane(new THREE.Vector3(1, 0, 0), -x)],
    [x],
  );

  const debris = useMemo(() => {
    const rnd = seeded(42);
    return Array.from({ length: 140 }, () => ({
      p: [(rnd() - 0.5) * (LEN - 0.2), -H / 2 + 0.05, (rnd() - 0.5) * (W - 0.2)] as [number, number, number],
      s: 0.04 + rnd() * 0.09,
      r: [rnd() * 3, rnd() * 3, rnd() * 3] as [number, number, number],
    }));
  }, []);

  const shell = (color: string, plane: THREE.Plane, rough: number, metal: number) => (
    <meshStandardMaterial color={color} roughness={rough} metalness={metal} clippingPlanes={[plane]} side={THREE.DoubleSide} />
  );

  return (
    <>
      <Floor y={-1.4} />
      {[0, 1].map((k) => {
        const plane = k === 0 ? dirtyPlane : cleanPlane;
        const color = k === 0 ? COLORS.dirtyWall : COLORS.clean;
        const rough = k === 0 ? 0.95 : 0.3;
        const metal = k === 0 ? 0.1 : 0.7;
        return (
          <group key={k}>
            {/* open-top duct: floor, two side walls, back lid is omitted so the inside is visible */}
            <mesh position={[0, -H / 2, 0]}>
              <boxGeometry args={[LEN, 0.06, W]} />
              {shell(color, plane, rough, metal)}
            </mesh>
            <mesh position={[0, 0, -W / 2]}>
              <boxGeometry args={[LEN, H, 0.06]} />
              {shell(color, plane, rough, metal)}
            </mesh>
            <mesh position={[0, H / 2, 0]}>
              <boxGeometry args={[LEN, 0.06, W]} />
              <meshStandardMaterial color={color} roughness={rough} metalness={metal} clippingPlanes={[plane]} transparent opacity={0.18} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
          </group>
        );
      })}
      {debris.map((d, i) => (
        <mesh key={i} position={d.p} rotation={d.r} scale={d.s} visible={d.p[0] < x}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={COLORS.debris} roughness={1} />
        </mesh>
      ))}
      {/* divider handle */}
      <mesh position={[x, 0, 0]}>
        <boxGeometry args={[0.03, H + 0.4, W + 0.4]} />
        <meshBasicMaterial color={COLORS.highlight} transparent opacity={0.35} />
      </mesh>
    </>
  );
}

export default function DirtyCleanScene() {
  const [split, setSplit] = useState(0.5);
  return (
    <SceneShell
      title="Dirty versus clean duct comparison"
      description="A cut-away duct. The left of the slider shows an illustrative dust-laden interior, the right shows a clean interior."
      camera={[0, 3.2, 6.5]}
      autoRotate={false}
      controls={
        <div className="glass rounded-2xl p-4 text-mist">
          <label htmlFor="cmp" className="text-sm font-medium text-white">Compare: before (left) and after (right)</label>
          <input id="cmp" type="range" min={0} max={100} value={Math.round(split * 100)} onChange={(e) => setSplit(Number(e.target.value) / 100)} className="mt-1 h-11 w-full accent-[#38a6d9]" aria-valuetext={`${Math.round(split * 100)} percent`} />
          <p className="mt-2 text-xs">Illustration only. The contamination shown is not a result from any real customer property.</p>
        </div>
      }
    >
      <Compare split={split} />
    </SceneShell>
  );
}
