"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneShell, Toggle } from "../SceneShell";
import { usePlaying } from "../auto";
import { AirFlow, Floor, COLORS } from "../parts";
import { seeded } from "../math";

const LEN = 8;
const W = 1.6;
const H = 1.2;

/** Spinning brush that travels with the divider, so the duct looks cleaned as it passes. */
function Scrubber({ x }: { x: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.x = clock.elapsedTime * 7;
  });
  return (
    <group ref={ref} position={[x, 0, 0]}>
      {Array.from({ length: 18 }, (_, i) => (
        <group key={i} rotation={[(i / 18) * Math.PI * 2, 0, 0]}>
          <mesh position={[0, 0.27, 0]}>
            <boxGeometry args={[0.05, 0.54, 0.03]} />
            <meshStandardMaterial color={COLORS.returnAir} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Dust drifting in the dirty side of the duct. */
function Dust({ x }: { x: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const motes = useMemo(() => {
    const rnd = seeded(7);
    return Array.from({ length: 70 }, () => ({ x: (rnd() - 0.5) * LEN, y: rnd(), z: (rnd() - 0.5) * (W - 0.3), v: 0.08 + rnd() * 0.18 }));
  }, []);
  useFrame(({ clock }) => {
    motes.forEach((m, i) => {
      const mesh = refs.current[i];
      if (mesh) mesh.position.set(m.x + Math.sin(clock.elapsedTime * m.v * 6 + i) * 0.12, -H / 2 + 0.1 + ((m.y + clock.elapsedTime * m.v) % 1) * (H - 0.2), m.z);
    });
  });
  return (
    <>
      {motes.map((m, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} position={[m.x, 0, m.z]} visible={m.x < x}>
          <sphereGeometry args={[0.03, 6, 6]} />
          <meshStandardMaterial color="#c2a27c" />
        </mesh>
      ))}
    </>
  );
}

/** Moves the divider back and forth while playing. */
function AutoSweep({ playing, split, onChange }: { playing: boolean; split: number; onChange: (v: number) => void }) {
  const phase = useRef(0);
  const was = useRef(false);
  useFrame((_, dt) => {
    if (playing) {
      // carry on from wherever the divider is now
      if (!was.current) phase.current = Math.asin(Math.max(-1, Math.min(1, (split - 0.5) / 0.4)));
      phase.current += Math.min(dt, 0.1) * 0.7;
      onChange(0.5 + Math.sin(phase.current) * 0.4);
    }
    was.current = playing;
  });
  return null;
}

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
      <Dust x={x} />
      <Scrubber x={x} />
      {split < 0.95 && [-0.3, 0.25].map((z) => <AirFlow key={z} path={[[x + 0.1, 0, z], [LEN / 2, 0, z]]} count={14} speed={0.3} size={0.045} />)}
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
  const [playing, setPlaying] = usePlaying();
  return (
    <SceneShell
      title="Dirty versus clean duct comparison"
      description="A cut-away duct. The left of the slider shows an illustrative dust-laden interior, the right shows a clean interior."
      camera={[0, 3.2, 6.5]}
      autoRotate={false}
      height="h-[300px] sm:h-[560px]"
      fit={1.2}
      controls={
        <div className="glass rounded-2xl p-4 text-mist">
          <label htmlFor="cmp" className="text-sm font-medium text-white">Compare: before (left) and after (right)</label>
          <input id="cmp" type="range" min={0} max={100} value={Math.round(split * 100)} onChange={(e) => { setPlaying(false); setSplit(Number(e.target.value) / 100); }} className="mt-1 h-11 w-full accent-[#cfae6d]" aria-valuetext={`${Math.round(split * 100)} percent`} />
          <Toggle pressed={playing} onClick={() => setPlaying((p) => !p)}>{playing ? "Pause animation" : "Play animation"}</Toggle>
          <p className="mt-2 text-xs">Illustration only. The contamination shown is not a result from any real customer property.</p>
        </div>
      }
    >
      <AutoSweep playing={playing} split={split} onChange={setSplit} />
      <Compare split={split} />
    </SceneShell>
  );
}
