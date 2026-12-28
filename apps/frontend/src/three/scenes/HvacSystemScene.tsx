"use client";

import { useState } from "react";
import { SceneShell, Toggle, InfoPanel } from "../SceneShell";
import { Ahu, AirFlow, Damper, DuctRun, Floor, Vent, COLORS } from "../parts";
import type { V3 } from "../math";

type PartId = "ahu" | "filter" | "damper" | "trunk" | "branches" | "supply-vents" | "return";

const INFO: Record<PartId, { name: string; text: string }> = {
  ahu: { name: "Air handling unit", text: "Houses the fan and coil. It pulls air from the return, cools it and pushes it into the supply ducts." },
  filter: { name: "Filter", text: "Catches dust before the air reaches the coil and ducts. A blocked or missing filter lets more dust into the system." },
  damper: { name: "Damper", text: "An adjustable blade that balances how much air each branch receives." },
  trunk: { name: "Main supply duct", text: "The large duct that carries conditioned air away from the air handling unit." },
  branches: { name: "Branch ducts", text: "Smaller ducts that split off the main duct and carry air to individual rooms." },
  "supply-vents": { name: "Supply vents", text: "Outlets where cooled air enters the room." },
  return: { name: "Return duct and vent", text: "Carries room air back to the unit to be filtered and cooled again." },
};

const supplyPath: V3[] = [[-2.4, 0.2, 0], [-1, 0.2, 0], [1.5, 0.2, 0], [1.5, 0.2, 3]];
const returnPath: V3[] = [[3.5, -1.2, -2.5], [-4, -1.2, -2.5], [-4, -1.2, 0], [-4, -0.7, 0]];

export default function HvacSystemScene({ compact = false }: { compact?: boolean }) {
  const [dirty, setDirty] = useState(false);
  const [flow, setFlow] = useState(true);
  const [xray, setXray] = useState(true);
  const [sel, setSel] = useState<PartId>("ahu");
  const [hidden, setHidden] = useState<Partial<Record<PartId, boolean>>>({});
  const show = (id: PartId) => !hidden[id];
  const pick = (id: PartId) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setSel(id);
  };

  return (
    <SceneShell
      title="Interactive 3D HVAC duct system"
      description="An air handling unit with filter, main duct, three branch ducts, supply vents and a return duct. Select any part to read about it."
      camera={[4.5, 3.2, 6]}
      fit={compact ? 1.4 : undefined}
      target={[0, -0.3, 0.5]}
      height={compact ? "h-[300px] sm:h-[600px]" : undefined}
      controls={compact ? undefined : (
        <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-wrap gap-2">
            <Toggle pressed={dirty} onClick={() => setDirty((v) => !v)}>{dirty ? "Contaminated (illustrative)" : "Clean"}</Toggle>
            <Toggle pressed={flow} onClick={() => setFlow((v) => !v)}>Airflow</Toggle>
            <Toggle pressed={xray} onClick={() => setXray((v) => !v)}>X-ray ducts</Toggle>
            {(Object.keys(INFO) as PartId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSel(id)}
                aria-pressed={sel === id}
                className={`min-h-11 rounded-full border px-3 py-2 text-xs ${sel === id ? "border-gold text-gold" : "border-white/20 text-mist hover:bg-white/10"}`}
              >
                {INFO[id].name}
              </button>
            ))}
            <Toggle pressed={show(sel)} onClick={() => setHidden((h) => ({ ...h, [sel]: !h[sel] }))}>{show(sel) ? "Hide selected" : "Show selected"}</Toggle>
          </div>
          <InfoPanel title={INFO[sel].name} body={INFO[sel].text} />
        </div>
      )}
    >
      <Floor />
      <group visible={show("ahu")} onClick={pick("ahu")}>
        <Ahu pos={[-3.3, 0.1, 0]} dirty={dirty} highlight={sel === "ahu"} filterHighlight={sel === "filter"} fan={flow} />
      </group>
      <group visible={show("trunk")} onClick={pick("trunk")}>
        <DuctRun from={[-2.2, 0.2, 0]} to={[1.8, 0.2, 0]} w={1} h={0.7} dirty={dirty} xray={xray} highlight={sel === "trunk"} seed={1} />
      </group>
      <group visible={show("damper")} onClick={pick("damper")}>
        <Damper pos={[-1.2, 0.2, 0]} highlight={sel === "damper"} animate={flow} />
      </group>
      <group visible={show("branches")} onClick={pick("branches")}>
        {[-0.6, 0.6, 1.5].map((x, i) => (
          <DuctRun key={x} from={[x, 0.2, 0.5]} to={[x, 0.2, 3]} w={0.55} h={0.5} dirty={dirty} xray={xray} highlight={sel === "branches"} seed={i + 2} />
        ))}
      </group>
      <group visible={show("supply-vents")} onClick={pick("supply-vents")}>
        {[-0.6, 0.6, 1.5].map((x) => (
          <Vent key={x} pos={[x, 0.2, 3.1]} size={0.6} highlight={sel === "supply-vents"} facing="up" />
        ))}
      </group>
      <group visible={show("return")} onClick={pick("return")}>
        <DuctRun from={[3.5, -1.2, -2.5]} to={[-4, -1.2, -2.5]} w={0.9} h={0.6} dirty={dirty} xray={xray} highlight={sel === "return"} seed={7} />
        <DuctRun from={[-4, -1.2, -2.5]} to={[-4, -1.2, 0]} w={0.9} h={0.6} dirty={dirty} xray={xray} highlight={sel === "return"} seed={8} />
        <DuctRun from={[-4, -1.2, 0]} to={[-4, -0.6, 0]} w={0.9} h={0.6} dirty={dirty} xray={xray} highlight={sel === "return"} seed={9} />
        <Vent pos={[3.6, -1.2, -2.5]} size={0.6} kind="return" highlight={sel === "return"} facing="up" />
      </group>
      <AirFlow path={supplyPath} active={flow} color={COLORS.supply} />
      <AirFlow path={returnPath} active={flow} color={COLORS.returnAir} count={28} />
    </SceneShell>
  );
}
