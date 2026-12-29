"use client";

import { useState } from "react";
import { sizeDuct } from "@/lib/estimate";
import { Field, SelectField } from "./ui";

const mm = (inches: number) => Math.round(inches * 25.4);

/** Preliminary duct size by the velocity method. */
export function DuctSizeCalculator() {
  const [mode, setMode] = useState<"tons" | "cfm">("tons");
  const [value, setValue] = useState("2");
  const [fpm, setFpm] = useState(900);
  const [height, setHeight] = useState(10);
  const cfm = Number(value) * (mode === "tons" ? 400 : 1);
  const size = sizeDuct(cfm, fpm, height);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
      <form className="grid content-start gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Duct size calculator">
        <SelectField id="mode" label="I know the" value={mode} onChange={(e) => { const m = e.target.value as "tons" | "cfm"; setMode(m); setValue(m === "tons" ? "2" : "800"); }}>
          <option value="tons">AC capacity (tons)</option>
          <option value="cfm">Airflow (CFM)</option>
        </SelectField>
        <Field id="val" label={mode === "tons" ? "AC capacity in tons" : "Airflow in CFM"} type="number" min={0} step="any" inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} />
        <SelectField id="fpm" label="Duct type" value={fpm} onChange={(e) => setFpm(Number(e.target.value))}>
          <option value={900}>Main duct (900 ft/min)</option>
          <option value={600}>Branch duct (600 ft/min)</option>
        </SelectField>
        <SelectField id="h" label="Duct height available" value={height} onChange={(e) => setHeight(Number(e.target.value))}>
          {[6, 8, 10, 12, 14, 16, 18, 20].map((h) => <option key={h} value={h}>{h} in ({mm(h)} mm)</option>)}
        </SelectField>
      </form>
      <div className="rounded-3xl border border-gold/30 bg-card p-6 text-white">
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Suggested size</p>
        <div aria-live="polite">
          {size ? (
            <>
              <p className="mt-3 font-display text-3xl">{size.width} × {size.height} in</p>
              <p className="mt-1 text-mist">{mm(size.width)} × {mm(size.height)} mm rectangular</p>
              <p className="mt-3 text-mist">or round: {size.diameter.toFixed(1)} in ({mm(size.diameter)} mm)</p>
              <p className="mt-1 text-mist">Airflow: {Math.round(cfm).toLocaleString("en-US")} CFM</p>
              {size.width / size.height > 4 && <p className="mt-3 text-sm text-gold">This shape is very flat. Choose a taller duct if there is room.</p>}
            </>
          ) : (
            <p className="mt-3 text-mist">Enter a number above zero.</p>
          )}
        </div>
        <p className="mt-4 text-sm text-mist">A preliminary guide only, using 400 CFM per ton. A technician must check pressure loss, duct length and fittings before anything is made or installed.</p>
      </div>
    </div>
  );
}
