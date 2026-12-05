"use client";

import { useState } from "react";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { Ahu, AirFlow, DuctRun, Floor, Vent, COLORS } from "../parts";
import type { V3 } from "../math";

const SPEEDS = { slow: 0.04, normal: 0.08, fast: 0.15 } as const;
type Speed = keyof typeof SPEEDS;

const branchX = [-0.6, 0.6, 1.5];
const mainPath: V3[] = [[-2.4, 0.2, 0], [1.5, 0.2, 0]];
const branchPaths: V3[][] = branchX.map((x) => [[x, 0.2, 0], [x, 0.2, 3.1]]);
const returnPath: V3[] = [[3.5, -1.2, -2.5], [-4, -1.2, -2.5], [-4, -1.2, 0], [-4, -0.7, 0]];

const NOTES = {
  supply: "Supply air (blue) leaves the unit, runs along the main duct and splits into branches that end at room vents.",
  return: "Return air (gold) travels back from the room to the unit through the return duct to be filtered and cooled again.",
  both: "Supply and return form a loop. Dust that settles in either duct can be carried around this loop.",
};

/** Illustrative airflow only. This is an animation of the idea, not a measured or simulated airflow. */
export default function AirflowScene({ compact = false }: { compact?: boolean }) {
  const [supply, setSupply] = useState(true);
  const [ret, setRet] = useState(true);
  const [speed, setSpeed] = useState<Speed>("normal");
  const note = supply && ret ? NOTES.both : supply ? NOTES.supply : ret ? NOTES.return : "Turn on supply or return air to see the flow.";

  return (
    <SceneShell
      title="Interactive 3D airflow visualisation"
      description="Animated particles show supply air travelling from the air handling unit through the main duct and branches to room vents, and return air travelling back. Illustrative only."
      camera={[4.5, 3.4, 6.5]}
      target={[0, -0.3, 0.5]}
      height={compact ? "h-[380px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-wrap gap-2">
            <Toggle pressed={supply} onClick={() => setSupply((v) => !v)}>Supply air</Toggle>
            <Toggle pressed={ret} onClick={() => setRet((v) => !v)}>Return air</Toggle>
            {(Object.keys(SPEEDS) as Speed[]).map((s) => (
              <Toggle key={s} pressed={speed === s} onClick={() => setSpeed(s)}>{s[0].toUpperCase() + s.slice(1)} flow</Toggle>
            ))}
          </div>
          <InfoPanel title="Airflow (illustrative)" body={`${note} Particle speed is for demonstration and does not represent real measurements.`} />
        </div>
      )}
    >
      <Floor />
      <Ahu pos={[-3.3, 0.1, 0]} fan={supply || ret} />
      <DuctRun from={[-2.2, 0.2, 0]} to={[1.8, 0.2, 0]} w={1} h={0.7} xray seed={1} />
      {branchX.map((x, i) => (
        <DuctRun key={x} from={[x, 0.2, 0.5]} to={[x, 0.2, 3]} w={0.55} h={0.5} xray seed={i + 2} />
      ))}
      {branchX.map((x) => (
        <Vent key={x} pos={[x, 0.2, 3.1]} size={0.6} facing="up" highlight={supply} />
      ))}
      <DuctRun from={[3.5, -1.2, -2.5]} to={[-4, -1.2, -2.5]} w={0.9} h={0.6} xray seed={7} />
      <DuctRun from={[-4, -1.2, -2.5]} to={[-4, -1.2, 0]} w={0.9} h={0.6} xray seed={8} />
      <DuctRun from={[-4, -1.2, 0]} to={[-4, -0.6, 0]} w={0.9} h={0.6} xray seed={9} />
      <Vent pos={[3.6, -1.2, -2.5]} size={0.6} kind="return" facing="up" highlight={ret} />
      <AirFlow path={mainPath} active={supply} speed={SPEEDS[speed]} color={COLORS.supply} count={30} size={0.09} />
      {branchPaths.map((p, i) => (
        <AirFlow key={i} path={p} active={supply} speed={SPEEDS[speed]} color={COLORS.supply} count={14} size={0.08} />
      ))}
      <AirFlow path={returnPath} active={ret} speed={SPEEDS[speed]} color={COLORS.returnAir} count={28} size={0.09} />
    </SceneShell>
  );
}
