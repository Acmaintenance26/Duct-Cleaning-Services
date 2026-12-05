"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BUSINESS, LOCATIONS, publishedServices, whatsappLink } from "@duct/shared-config";
import { PROPERTY_TYPES, type EstimateResult, type PropertyType } from "@duct/shared-types";
import { api } from "@/lib/api";
import {
  MAX_COUNT,
  MIN_COUNT,
  PROPERTY_LABEL,
  PROPERTY_NOTE,
  SURVEY_TEXT,
  clampCount,
  enquirySummary,
  isCommercial,
  surveyReason,
  toEstimateInput,
  type EstimatorState,
} from "@/lib/estimator";
import { Button, ButtonLink, SelectField, cn } from "./ui";

type Step = 1 | 2 | 3;

/**
 * Price-first estimator (Stage 3 design). The visitor sees a price, or why a survey is needed,
 * before being asked for any contact details. Prices come only from the admin's pricing rules.
 */
export function Calculator({ defaultService }: { defaultService?: string }) {
  const services = publishedServices();
  const uid = useId();
  const [step, setStep] = useState<Step>(1);
  const [state, setState] = useState<EstimatorState>({
    serviceSlug: defaultService ?? services[0].slug,
    propertyType: "VILLA",
    bedrooms: 3,
    systems: 2,
    systemsUnknown: false,
    locationSlug: "",
  });
  const [result, setResult] = useState<EstimateResult | null>(null);
  const [unreachable, setUnreachable] = useState(false);
  const [loading, setLoading] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const set = (patch: Partial<EstimatorState>) => setState((s) => ({ ...s, ...patch }));
  const reason = surveyReason(state);
  const service = services.find((s) => s.slug === state.serviceSlug) ?? services[0];
  const area = LOCATIONS.find((l) => l.slug === state.locationSlug)?.name;
  const summary = enquirySummary(state, service.name, area);
  const bookingHref = `/booking?service=${encodeURIComponent(state.serviceSlug)}`;

  // Move focus to the step heading so keyboard and screen reader users follow the change.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  // Ask the API for an estimate only on the result step, and only when no survey is needed.
  useEffect(() => {
    if (step !== 3 || reason) return;
    let live = true;
    setLoading(true);
    setResult(null);
    api
      .estimate(toEstimateInput(state))
      .then((r) => {
        if (live) {
          setResult(r);
          setUnreachable(false);
        }
      })
      .catch(() => {
        if (live) setUnreachable(true);
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [step, reason, state]);

  const next = () => setStep((s) => (s === 1 && isCommercial(state.propertyType) ? 3 : ((s + 1) as Step)));
  const back = () => setStep((s) => (s === 3 && isCommercial(state.propertyType) ? 1 : ((s - 1) as Step)));
  const shownStep = step === 3 && isCommercial(state.propertyType) ? 3 : step;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-steel">Price estimator</p>
          <p className="text-sm text-steel">Step {shownStep} of 3</p>
        </div>
        <div className="grid grid-cols-3 gap-2" aria-hidden>
          {[1, 2, 3].map((n) => (
            <div key={n} className={cn("h-1.5 rounded-full", n <= shownStep ? "bg-royal" : "bg-mist")} />
          ))}
        </div>

        {step === 1 && (
          <div className="flex flex-col gap-5">
            <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold outline-none">What kind of property?</h3>
            {!defaultService && (
              <SelectField id={`${uid}-svc`} label="Service" value={state.serviceSlug} onChange={(e) => set({ serviceSlug: e.target.value })}>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.name}</option>
                ))}
              </SelectField>
            )}
            <fieldset>
              <legend className="sr-only">Property type</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {PROPERTY_TYPES.map((p: PropertyType) => {
                  const checked = state.propertyType === p;
                  return (
                    <label
                      key={p}
                      className={cn(
                        "flex min-h-20 cursor-pointer flex-col gap-1 rounded-2xl p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-royal",
                        checked ? "border-2 border-royal bg-royal/10" : "border border-steel/40 hover:border-steel",
                      )}
                    >
                      <input type="radio" name={`${uid}-prop`} value={p} checked={checked} onChange={() => set({ propertyType: p })} className="sr-only" />
                      <span className="text-lg font-semibold text-obsidian">{PROPERTY_LABEL[p]}</span>
                      <span className="text-sm text-steel">{PROPERTY_NOTE[p]}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-5">
            <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold outline-none">Tell us about the AC</h3>
            <Counter label="Bedrooms" hint="Include the maid's room" value={state.bedrooms} onChange={(n) => set({ bedrooms: n })} />
            <Counter
              label="AC systems or FCUs"
              hint="Count the indoor units or thermostats"
              value={state.systems}
              disabled={state.systemsUnknown}
              onChange={(n) => set({ systems: n })}
            />
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-base">
              <input type="checkbox" checked={state.systemsUnknown} onChange={(e) => set({ systemsUnknown: e.target.checked })} className="h-5 w-5 accent-royal" />
              I&apos;m not sure how many systems there are
            </label>
            <SelectField id={`${uid}-loc`} label="Area (optional)" value={state.locationSlug} onChange={(e) => set({ locationSlug: e.target.value })}>
              <option value="">Select your area</option>
              {LOCATIONS.map((l) => (
                <option key={l.slug} value={l.slug}>{l.name}</option>
              ))}
            </SelectField>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4" aria-live="polite">
            <h3 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold outline-none">
              {reason ? "A short survey comes first" : "Your estimate"}
            </h3>
            {reason && (
              <div className="rounded-2xl border-2 border-obsidian p-6">
                <p className="leading-relaxed text-steel">{SURVEY_TEXT[reason]}</p>
              </div>
            )}
            {!reason && loading && <p className="text-steel">Working out your price…</p>}
            {!reason && !loading && result?.mode === "ESTIMATE" && (
              <div className="rounded-2xl bg-obsidian p-6 text-white">
                <p className="font-display text-4xl">AED {result.total.toLocaleString("en-AE")}</p>
                <ul className="mt-4 space-y-1 text-sm text-mist">
                  {result.lineItems.map((l) => (
                    <li key={l.label} className="flex justify-between gap-4"><span>{l.label}</span><span>AED {l.amountAed.toLocaleString("en-AE")}</span></li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-mist">{result.disclaimer} The final price is confirmed on site before any work starts.</p>
              </div>
            )}
            {!reason && !loading && (unreachable || result?.mode === "QUOTE_REQUIRED") && (
              <div className="rounded-2xl border-2 border-obsidian p-6">
                <p className="leading-relaxed text-steel">
                  {unreachable
                    ? "The estimator can't reach our system right now. Send us your details and we'll reply with a price."
                    : "We don't have an online price for this combination yet. Send us your details and we'll reply with a price."}
                </p>
              </div>
            )}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href={bookingHref} variant="cta">{reason ? "Request a survey" : "Book an inspection"}</ButtonLink>
              <ButtonLink href={whatsappLink(summary)} variant="whatsapp">Send these details on WhatsApp</ButtonLink>
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          {step > 1 ? (
            <Button type="button" variant="ghost" className="text-obsidian" onClick={back}>Back</Button>
          ) : (
            <span />
          )}
          {step < 3 && (
            <Button type="button" variant="dark" onClick={next}>{step === 2 || isCommercial(state.propertyType) ? "See my price" : "Continue"}</Button>
          )}
        </div>
      </div>

      <aside className="flex flex-col gap-5">
        <div className="rounded-3xl bg-obsidian p-6 text-white">
          <h3 className="text-lg font-semibold">Why price first?</h3>
          <p className="mt-2 text-sm leading-relaxed text-mist">
            You see a price, or the reason we need to look first, before you share a phone number. We only ask for contact details when you book.
          </p>
        </div>
        <div className="rounded-3xl border border-mist bg-white p-6 text-sm">
          <h3 className="text-lg font-semibold">Your choices</h3>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-steel">
            <dt>Service</dt><dd className="font-medium text-obsidian">{service.name}</dd>
            <dt>Property</dt><dd className="font-medium text-obsidian">{PROPERTY_LABEL[state.propertyType]}</dd>
            {!isCommercial(state.propertyType) && (
              <>
                <dt>Bedrooms</dt><dd className="font-medium text-obsidian">{clampCount(state.bedrooms)}</dd>
                <dt>Systems</dt><dd className="font-medium text-obsidian">{state.systemsUnknown ? "Not sure" : clampCount(state.systems)}</dd>
              </>
            )}
            <dt>Area</dt><dd className="font-medium text-obsidian">{area ?? "Not chosen"}</dd>
          </dl>
          <p className="mt-4 text-steel">Prefer to talk? <a className="font-semibold text-royal underline underline-offset-4" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a></p>
        </div>
      </aside>
    </div>
  );
}

function Counter({
  label,
  hint,
  value,
  disabled,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  disabled?: boolean;
  onChange: (n: number) => void;
}) {
  const id = useId();
  return (
    <div className={cn("flex items-center justify-between gap-4 border-b border-mist pb-4", disabled && "opacity-50")}>
      <div>
        <p id={id} className="font-semibold text-obsidian">{label}</p>
        <p className="text-sm text-steel">{hint}</p>
      </div>
      <div className="flex items-center gap-3" role="group" aria-labelledby={id}>
        <button
          type="button"
          disabled={disabled || value <= MIN_COUNT}
          onClick={() => onChange(clampCount(value - 1))}
          aria-label={`Fewer: ${label}`}
          className="grid h-11 w-11 place-items-center rounded-xl border border-steel/40 text-xl disabled:opacity-40"
        >
          −
        </button>
        <output aria-live="polite" className="min-w-8 text-center font-display text-2xl">{value}</output>
        <button
          type="button"
          disabled={disabled || value >= MAX_COUNT}
          onClick={() => onChange(clampCount(value + 1))}
          aria-label={`More: ${label}`}
          className="grid h-11 w-11 place-items-center rounded-xl border border-steel/40 text-xl disabled:opacity-40"
        >
          +
        </button>
      </div>
    </div>
  );
}
