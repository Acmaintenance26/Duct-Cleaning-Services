"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { SceneKey } from "@duct/shared-config";

function Loading() {
  return (
    <div role="status" className="grid h-[420px] w-full place-items-center rounded-3xl bg-obsidian text-mist sm:h-[560px]">
      <span className="animate-pulse text-sm">Loading 3D scene...</span>
    </div>
  );
}

const scenes: Record<SceneKey, ComponentType<{ compact?: boolean }>> = {
  "hvac-system": dynamic(() => import("./scenes/HvacSystemScene"), { ssr: false, loading: Loading }),
  "dirty-vs-clean": dynamic(() => import("./scenes/DirtyCleanScene"), { ssr: false, loading: Loading }),
  process: dynamic(() => import("./scenes/ProcessScene"), { ssr: false, loading: Loading }),
  residential: dynamic(() => import("./scenes/ResidentialScene"), { ssr: false, loading: Loading }),
  commercial: dynamic(() => import("./scenes/CommercialScene"), { ssr: false, loading: Loading }),
  equipment: dynamic(() => import("./scenes/EquipmentScene"), { ssr: false, loading: Loading }),
  airflow: dynamic(() => import("./scenes/AirflowScene"), { ssr: false, loading: Loading }),
  explorer: dynamic(() => import("./scenes/ComponentExplorerScene"), { ssr: false, loading: Loading }),
  inspection: dynamic(() => import("./scenes/DuctServiceScenes").then((m) => m.InspectionScene), { ssr: false, loading: Loading }),
  sanitisation: dynamic(() => import("./scenes/DuctServiceScenes").then((m) => m.SanitisationScene), { ssr: false, loading: Loading }),
  repair: dynamic(() => import("./scenes/DuctServiceScenes").then((m) => m.RepairScene), { ssr: false, loading: Loading }),
  insulation: dynamic(() => import("./scenes/DuctServiceScenes").then((m) => m.InsulationScene), { ssr: false, loading: Loading }),
  installation: dynamic(() => import("./scenes/DuctServiceScenes").then((m) => m.InstallationScene), { ssr: false, loading: Loading }),
  modification: dynamic(() => import("./scenes/DuctServiceScenes").then((m) => m.ModificationScene), { ssr: false, loading: Loading }),
};

export function Scene3D({ scene, compact }: { scene: SceneKey; compact?: boolean }) {
  const S = scenes[scene];
  return <S compact={compact} />;
}
