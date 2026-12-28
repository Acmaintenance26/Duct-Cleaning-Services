"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneShell, InfoPanel, Toggle } from "../SceneShell";
import { Ahu, AirFlow, Damper, DuctRun, Floor, Vent, COLORS } from "../parts";
import type { V3 } from "../math";
import { Appear, useAutoStep } from "../auto";

/** Eases its children from the loose position into line. */
function Refit({ loose, children }: { loose: boolean; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.pow(0.02, dt);
    g.rotation.z += ((loose ? -0.09 : 0) - g.rotation.z) * k;
    g.position.x += ((loose ? 0.35 : 0) - g.position.x) * k;
    g.position.y += ((loose ? -0.2 : 0) - g.position.y) * k;
  });
  return <group ref={ref}>{children}</group>;
}

/** Illustrative models for the service pages. Each one is a short sequence of stages the visitor can step through. */
interface Stage { label: string; text: string }

function Stepper({ title, stages, camera, target, compact, children }: { title: string; stages: Stage[]; camera: V3; target: V3; compact?: boolean; children: (step: number) => ReactNode }) {
  const { step, pick, playing, toggle } = useAutoStep(stages.length);
  return (
    <SceneShell
      title={title}
      description={stages.map((s) => `${s.label}: ${s.text}`).join(" ")}
      camera={camera}
      target={target}
      autoRotate={false}
      height={compact ? "h-[380px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-wrap content-start gap-2">
            {stages.map((s, i) => (
              <button key={s.label} type="button" aria-pressed={step === i} onClick={() => pick(i)}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm ${step === i ? "border-gold bg-gold text-obsidian" : "border-white/25 text-mist hover:bg-white/10"}`}>
                {i + 1}. {s.label}
              </button>
            ))}
            <Toggle pressed={playing} onClick={toggle}>{playing ? "Pause" : "Play"}</Toggle>
          </div>
          <InfoPanel title={stages[step].label} body={stages[step].text} />
        </div>
      )}
    >
      <Floor />
      {children(step)}
    </SceneShell>
  );
}

function Box({ pos, size, color, opacity = 1, glow = false, rot }: { pos: V3; size: V3; color: string; opacity?: number; glow?: boolean; rot?: V3 }) {
  return (
    <mesh position={pos} rotation={rot}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} transparent={opacity < 1} opacity={opacity} depthWrite={opacity === 1} emissive={glow ? color : "#000000"} emissiveIntensity={glow ? 0.6 : 0} />
    </mesh>
  );
}

/** Moves its children back and forth along x, between a and b. */
function Sweep({ a, b, speed = 0.6, children }: { a: number; b: number; speed?: number; children: ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.x = a + ((Math.sin(clock.elapsedTime * speed) + 1) / 2) * (b - a);
  });
  return <group ref={ref}>{children}</group>;
}

export function InspectionScene({ compact }: { compact?: boolean }) {
  return (
    <Stepper compact={compact} title="3D duct inspection" camera={[2.5, 2.6, 6]} target={[0, 0, 0]}
      stages={[
        { label: "Duct in place", text: "From outside, a duct can look fine. The condition inside is what matters." },
        { label: "Open access", text: "An access panel is opened, or a vent cover removed." },
        { label: "Camera inside", text: "A camera is moved along the duct to look at the walls, joints and any build-up." },
        { label: "Findings", text: "Areas that need attention are marked and explained before any work is agreed." },
      ]}>
      {(step) => (
        <>
          <DuctRun from={[-3.5, 0, 0]} to={[3.5, 0, 0]} w={1.4} h={1.1} xray={step > 0} dirty={step > 1} seed={4} />
          <Box pos={step > 0 ? [-2.2, 1.35, 0] : [-2.2, 0.6, 0]} size={[1, 0.08, 1]} color={COLORS.returnAir} />
          {step === 2 && (
            <Sweep a={-2} b={2.6}>
              <Box pos={[0, -0.15, 0]} size={[0.4, 0.3, 0.3]} color="#e8eef4" />
              <Box pos={[-1.6, -0.15, 0]} size={[2.8, 0.05, 0.05]} color="#111827" />
              <mesh position={[0.3, -0.15, 0]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshBasicMaterial color="#fff6c2" />
              </mesh>
              <pointLight position={[0.6, 0, 0]} intensity={4} distance={3} color="#fff6c2" />
            </Sweep>
          )}
          {step === 3 && [-1.2, 1.6].map((x) => <Box key={x} pos={[x, -0.42, 0]} size={[0.9, 0.12, 1.1]} color="#e0524a" opacity={0.8} glow />)}
        </>
      )}
    </Stepper>
  );
}

export function SanitisationScene({ compact }: { compact?: boolean }) {
  return (
    <Stepper compact={compact} title="3D duct sanitisation" camera={[2.5, 2.6, 6]} target={[0, 0, 0]}
      stages={[
        { label: "Clean first", text: "Dust and debris are removed before any treatment." },
        { label: "Apply treatment", text: "A nozzle applies the agreed product inside the duct, following the product label." },
        { label: "Wait and check", text: "The waiting time on the label is followed before the system is used normally." },
      ]}>
      {(step) => (
        <>
          <DuctRun from={[-3.5, 0, 0]} to={[3.5, 0, 0]} w={1.4} h={1.1} xray />
          {step === 1 && (
            <>
              <Sweep a={-2.8} b={2.8}>
                <Box pos={[0, 0, 0]} size={[0.25, 0.25, 0.25]} color={COLORS.ok} glow />
              </Sweep>
              {[-0.3, 0, 0.3].flatMap((y) => [-0.4, 0.4].map((z) => (
                <AirFlow key={`${y}${z}`} path={[[-3.3, y, z], [3.3, y, z]]} color="#7ff0c8" count={22} speed={0.12} size={0.05} />
              )))}
            </>
          )}
          {step === 2 && <Box pos={[0, 0, 0]} size={[6.9, 1, 1.3]} color={COLORS.ok} opacity={0.18} glow />}
        </>
      )}
    </Stepper>
  );
}

export function RepairScene({ compact }: { compact?: boolean }) {
  return (
    <Stepper compact={compact} title="3D duct repair" camera={[2, 3, 6.5]} target={[0, 0, 0]}
      stages={[
        { label: "Find the leak", text: "A gap at a joint lets cooled air escape into the ceiling space instead of reaching the room." },
        { label: "Refit the section", text: "The loose section is realigned and fixed back into place." },
        { label: "Seal and check", text: "The joint is sealed, the system is run and the joint is checked." },
      ]}>
      {(step) => (
        <>
          <DuctRun from={[-3.5, 0, 0]} to={[0, 0, 0]} w={1.2} h={0.9} />
          <Refit loose={step === 0}>
            <DuctRun from={[0, 0, 0]} to={[3.5, 0, 0]} w={1.2} h={0.9} />
          </Refit>
          {step === 0 && <AirFlow path={[[0.05, 0.3, 0], [0.3, 1, 0.3], [0.7, 2, 0.7]]} color="#e0524a" speed={0.4} count={18} />}
          {step === 0 && <AirFlow path={[[0.05, 0, 0.5], [0.2, 0, 1.2], [0.5, 0.4, 2]]} color="#e0524a" speed={0.4} count={18} />}
          {step === 2 && <Box pos={[0, 0, 0]} size={[0.3, 1, 1.3]} color={COLORS.ok} glow />}
          <AirFlow path={step === 0 ? [[-3.3, 0, 0], [0, 0, 0]] : [[-3.3, 0, 0], [3.3, 0, 0]]} speed={0.15} />
        </>
      )}
    </Stepper>
  );
}

export function InsulationScene({ compact }: { compact?: boolean }) {
  const drops: V3[] = [[-2.5, -0.55, 0.63], [-1.4, -0.3, 0.63], [-0.2, -0.6, 0.63], [0.9, -0.2, 0.63], [2.2, -0.5, 0.63]];
  return (
    <Stepper compact={compact} title="3D duct insulation" camera={[3, 2.4, 6]} target={[0, 0, 0]}
      stages={[
        { label: "Bare duct", text: "Cold metal meeting warm humid air can form water drops, and the air inside warms up." },
        { label: "Wrap", text: "Insulation is fitted around the duct, section by section." },
        { label: "Seal joints", text: "Joints in the insulation are sealed so warm air cannot reach the cold metal." },
      ]}>
      {(step) => (
        <>
          <DuctRun from={[-3.5, 0, 0]} to={[3.5, 0, 0]} w={1.2} h={0.9} />
          {step === 0 && drops.map((p, i) => (
            <mesh key={i} position={p}>
              <sphereGeometry args={[0.09, 12, 12]} />
              <meshStandardMaterial color="#7fd0ff" emissive="#2f8fd0" emissiveIntensity={0.5} />
            </mesh>
          ))}
          {step > 0 && [-2.4, 0, ...(step === 2 ? [2.4] : [])].map((x) => <Appear key={x}><Box pos={[x, 0, 0]} size={[2.3, 1.15, 1.45]} color="#c9ccd1" /></Appear>)}
          {step === 2 && [-3.55, -1.2, 1.2, 3.55].map((x) => <Box key={x} pos={[x, 0, 0]} size={[0.14, 1.2, 1.5]} color={COLORS.returnAir} />)}
        </>
      )}
    </Stepper>
  );
}

export function InstallationScene({ compact }: { compact?: boolean }) {
  const x = [-1, 0.8, 2.6];
  return (
    <Stepper compact={compact} title="3D duct installation" camera={[5.5, 4.5, 6.5]} target={[0, 0, 0.8]}
      stages={[
        { label: "Plan the route", text: "Duct sizes, route and outlet positions are planned from measurements." },
        { label: "Main duct", text: "The main duct is hung from the ceiling and connected to the unit." },
        { label: "Branches", text: "Branch ducts are run to each room." },
        { label: "Vents and test", text: "Outlets are fitted and the airflow is tested." },
      ]}>
      {(step) => (
        <>
          <Ahu pos={[-3.6, 0, 0]} fan={step === 3} />
          {step === 0 && (
            <>
              <Box pos={[0.2, 0, 0]} size={[5.4, 0.06, 0.06]} color={COLORS.highlight} glow />
              {x.map((v) => <Box key={v} pos={[v, 0, 1.5]} size={[0.06, 0.06, 3]} color={COLORS.highlight} glow />)}
            </>
          )}
          {step >= 1 && <Appear><DuctRun from={[-2.5, 0, 0]} to={[3, 0, 0]} w={1} h={0.7} xray={step === 3} /></Appear>}
          {step >= 2 && x.map((v) => <Appear key={v} from={[0, 0, 2]}><DuctRun from={[v, 0, 0.5]} to={[v, 0, 3]} w={0.6} h={0.5} xray={step === 3} /></Appear>)}
          {step === 3 && x.map((v) => (
            <group key={v}>
              <Vent pos={[v, 0, 3.15]} size={0.7} facing="up" />
              <AirFlow path={[[-2.4, 0, 0], [v, 0, 0], [v, 0, 3], [v, 1, 3.4]]} />
            </group>
          ))}
        </>
      )}
    </Stepper>
  );
}

export function ModificationScene({ compact }: { compact?: boolean }) {
  return (
    <Stepper compact={compact} title="3D duct modification" camera={[5, 5.5, 6.5]} target={[0, -0.5, 0.5]}
      stages={[
        { label: "Current layout", text: "One open room served by a single branch." },
        { label: "Room divided", text: "A new wall leaves one side without supply air." },
        { label: "New branch", text: "A branch and vent are added for the new room, then airflow is rebalanced." },
      ]}>
      {(step) => (
        <>
          <Box pos={[0, -1.9, 1]} size={[7, 0.1, 4.5]} color="#1d2f52" />
          {step > 0 && <Box pos={[0, -1, 1.4]} size={[0.12, 1.7, 3.6]} color="#c9d4e2" opacity={0.55} />}
          <DuctRun from={[-3.2, 0, -1]} to={[2.6, 0, -1]} w={0.9} h={0.6} xray />
          <DuctRun from={[-1.8, 0, -0.55]} to={[-1.8, 0, 1.8]} w={0.55} h={0.45} xray />
          <Vent pos={[-1.8, 0, 2]} size={0.6} facing="up" />
          <AirFlow path={[[-3.1, 0, -1], [-1.8, 0, -1], [-1.8, 0, 1.8], [-1.8, -1.5, 2.2]]} />
          {step === 2 && (
            <>
              <Appear from={[0, 0, 2]}><DuctRun from={[1.8, 0, -0.55]} to={[1.8, 0, 1.8]} w={0.55} h={0.45} highlight /></Appear>
              <Damper pos={[1.8, 0, -0.3]} axis="z" size={0.4} />
              <Vent pos={[1.8, 0, 2]} size={0.6} facing="up" highlight />
              <AirFlow path={[[-3.1, 0, -1], [1.8, 0, -1], [1.8, 0, 1.8], [1.8, -1.5, 2.2]]} />
            </>
          )}
        </>
      )}
    </Stepper>
  );
}
