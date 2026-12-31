"use client";

import { Check, Minus, Plus } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { BUILDER as COPY } from "@/content/site/builder";
import {
  ADDONS,
  BUILD_PAY,
  EXTRA_SITE,
  MAX_BUILD_FEE,
  MAX_SITES,
  ONCE,
  parseFee,
  PREPAY_MONTHS,
  STRIPE_PAY,
  TERMS,
  TIERS,
  addonIncluded,
  buildPayAllowed,
  quote,
  quoteSummary,
  stripePayNeedsNote,
  usd,
  usdc,
  type AddonId,
  type BuildPayId,
  type OnceId,
  type PlanChoice,
  type TermId,
  type Tier,
} from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { Digits } from "./Digits";
import { PrefillLink } from "./PrefillLink";

/*
 * "Build your plan": pick a package, tick extras, add locations, choose how to pay, and watch the
 * monthly total roll. The sales logic lives in the numbers (data/pricing.ts): once a plan's extras
 * cost more one by one than the next plan does, the summary offers the switch with the exact saving.
 */

const PLAN_ORDER: Tier["id"][] = ["foundation", "local", "partner"];
const tierOf = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/** Segmented radio group. The marker slides between options; arrow keys work because these are radios. */
function Seg<T extends string>({
  label,
  hideLabel,
  value,
  options,
  onChange,
}: {
  label: string;
  hideLabel?: boolean;
  value: T;
  options: { id: T; label: string; sub?: string }[];
  onChange: (v: T) => void;
}) {
  const name = useId();
  const at = options.findIndex((o) => o.id === value);
  return (
    <fieldset className="seg" style={{ "--n": options.length, "--at": at } as React.CSSProperties}>
      <legend className={hideLabel ? "sr" : undefined}>{label}</legend>
      <div>
        <span className="seg-mark" aria-hidden="true" />
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} value={o.id} checked={value === o.id} onChange={() => onChange(o.id)} />
            <strong>{o.label}</strong>
            {o.sub ? <span className="num">{o.sub}</span> : null}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Pick({
  on,
  disabled,
  onToggle,
  name,
  note,
  price,
}: {
  on: boolean;
  disabled?: boolean;
  onToggle: () => void;
  name: string;
  note: string;
  price: string;
}) {
  return (
    <label className={`pick${on ? " is-on" : ""}${disabled ? " is-fixed" : ""}`}>
      <input type="checkbox" checked={on} disabled={disabled} onChange={onToggle} />
      <span className="pick-box" aria-hidden="true">
        <Check size={16} strokeWidth={2.5} />
      </span>
      <span className="pick-text">
        <strong>{name}</strong>
        <span>{note}</span>
      </span>
      <span className="pick-price num">{price}</span>
    </label>
  );
}

export function PlanBuilder({ locale }: { locale: Locale }) {
  const T = COPY[locale];
  const [plan, setPlan] = useState<Tier["id"]>("local");
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [once, setOnce] = useState<OnceId[]>([]);
  const [extraSites, setExtraSites] = useState<Tier["id"][]>([]);
  const [term, setTerm] = useState<TermId>("12");
  const [prepay, setPrepay] = useState(false);
  const [buildPay, setBuildPay] = useState<BuildPayId>("spread");
  // The build fee the client was quoted, as typed. Also prefilled from a link: ?fee=1500#build
  const [feeText, setFeeText] = useState("");
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("fee");
    if (raw && Number.isFinite(parseFee(raw))) setFeeText(String(parseFee(raw)));
  }, []);
  const feeNum = parseFee(feeText);
  const feeTooBig = Number.isFinite(feeNum) && feeNum > MAX_BUILD_FEE;
  const buildFee = Number.isFinite(feeNum) && feeNum > 0 && !feeTooBig ? feeNum : undefined;

  const choice: PlanChoice = { plan, addons, extraSites, term, prepay, buildPay, once, buildFee };
  const q = quote(choice, locale);
  const name = (id: Tier["id"]) => tierOf(id).name[locale];
  const price = usd(tierOf(plan).price.amount);
  const flip = <X,>(id: X) => (l: X[]) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]);

  const up = q.upgradeTo;
  const gap = q.switchGap;
  const upName = up ? name(up) : "";
  const upPrice = up ? usd(tierOf(up).price.amount) : "";
  const nudge =
    gap === null
      ? plan === "partner"
        ? { title: T.haveTitle(price), body: T.haveBody(price, usd(q.includedValue)) }
        : null
      : gap > 0
        ? { title: T.saveTitle(q.growthExtras, upPrice, upName), body: T.saveBody(usd(gap)), act: true }
        : gap >= -50
          ? { title: gap === 0 ? T.same : T.more(usd(-gap)), body: T.moreBody(q.growthExtras, upName), act: true }
          : null;
  const sched = q.schedule;
  const payLabel = BUILD_PAY.find((b) => b.id === buildPay)!.label[locale];
  const last = sched?.segments[sched.segments.length - 1];

  return (
    <section className="build sec" id="build" aria-labelledby="build-title">
      <div className="wrap">
        <div className="sec-head split">
          <h2 id="build-title" className="d2" data-reveal="rise">
            {T.title}
          </h2>
          <p className="lead">{T.lead}</p>
        </div>
        <div className="build-grid">
          <div className="build-steps">
            <div className="build-step">
              <h3 className="h3">{T.s1}</h3>
              <Seg
                hideLabel
                label={T.s1}
                value={plan}
                onChange={setPlan}
                options={PLAN_ORDER.map((id) => ({ id, label: name(id), sub: `${usd(tierOf(id).price.amount)}${T.mo}` }))}
              />
              <p className="muted small">{plan === "partner" ? T.hintPartner(price) : plan === "local" ? T.hintLocal : T.hintFoundation}</p>
            </div>

            <div className="build-step">
              <h3 className="h3">{T.s2}</h3>
              <div className="picks">
                {ADDONS.map((a) => {
                  const included = addonIncluded(plan, a);
                  return (
                    <Pick
                      key={a.id}
                      on={included || addons.includes(a.id)}
                      disabled={included}
                      onToggle={() => setAddons(flip(a.id))}
                      name={a.name[locale]}
                      note={a.note[locale]}
                      price={included ? T.included : `+${usd(a.monthly)}${T.mo}`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="build-step">
              <h3 className="h3">{T.onceTitle}</h3>
              <p className="muted small">{T.onceHint}</p>
              <div className="picks">
                {ONCE.map((o) => (
                  <Pick
                    key={o.id}
                    on={once.includes(o.id)}
                    onToggle={() => setOnce(flip(o.id))}
                    name={o.name[locale]}
                    note={o.note[locale]}
                    price={`${usd(o.price)} ${T.once}`}
                  />
                ))}
              </div>
            </div>

            <div className="build-step">
              <div className="build-sites">
                <div>
                  <h3 className="h3">{T.s3}</h3>
                  <p className="muted small">{T.sitesHint}</p>
                </div>
                <div className="stepper" role="group" aria-label={T.sitesGroup}>
                  <button type="button" aria-label={T.removeSite} disabled={!extraSites.length} onClick={() => setExtraSites((s) => s.slice(0, -1))}>
                    <Minus aria-hidden="true" size={18} strokeWidth={2} />
                  </button>
                  <output aria-live="polite" className="num">
                    {T.sites(1 + extraSites.length)}
                  </output>
                  <button type="button" aria-label={T.addSite} disabled={extraSites.length >= MAX_SITES - 1} onClick={() => setExtraSites((s) => [...s, "foundation"])}>
                    <Plus aria-hidden="true" size={18} strokeWidth={2} />
                  </button>
                </div>
              </div>
              {extraSites.map((id, i) => (
                <Seg
                  key={i}
                  label={T.site(i + 2)}
                  value={id}
                  onChange={(v) => setExtraSites((s) => s.map((x, j) => (j === i ? v : x)))}
                  options={PLAN_ORDER.map((p) => ({ id: p, label: name(p), sub: `${usd(i === 0 ? EXTRA_SITE[p].second : EXTRA_SITE[p].more)}${T.mo}` }))}
                />
              ))}
            </div>

            <div className="build-step">
              <h3 className="h3">{T.s4}</h3>
              <Seg
                label={T.length}
                value={term}
                onChange={(v) => {
                  setTerm(v);
                  if (v === "flex") {
                    setPrepay(false);
                    if (!buildPayAllowed(buildPay, v)) setBuildPay("split");
                  }
                }}
                options={TERMS.map((t) => ({
                  id: t.id,
                  label: t.label[locale],
                  sub: t.perSite > 0 ? `+${usd(t.perSite)}${T.mo}` : t.perSite < 0 ? T.save(usd(-t.perSite)) : t.note[locale],
                }))}
              />
              <Pick
                on={prepay}
                disabled={term === "flex"}
                onToggle={() => setPrepay((v) => !v)}
                name={T.prepay(12 - PREPAY_MONTHS)}
                note={term === "flex" ? T.prepayOff : T.prepayOn(PREPAY_MONTHS)}
                price=""
              />
              <Seg
                label={`${T.fee}${term === "flex" ? T.feeFlex : ""}`}
                value={buildPay}
                onChange={setBuildPay}
                options={BUILD_PAY.filter((b) => buildPayAllowed(b.id, term)).map((b) => ({ id: b.id, label: b.label[locale], sub: b.note[locale] }))}
              />
              <label className="field feebox">
                <span>{T.feeInput}</span>
                <span className="feebox-in">
                  <span aria-hidden="true">$</span>
                  <input
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder={T.feePh}
                    value={feeText}
                    maxLength={9}
                    aria-invalid={feeTooBig || undefined}
                    aria-describedby="fee-hint"
                    onChange={(e) => setFeeText(e.target.value.replace(/[^0-9.,]/g, ""))}
                  />
                </span>
                <small id="fee-hint" className={feeTooBig ? "err" : undefined} role={feeTooBig ? "alert" : undefined}>
                  {feeTooBig ? T.feeTooBig(usd(MAX_BUILD_FEE)) : T.feeInputHint}
                </small>
              </label>
            </div>
          </div>

          <section className="sum" aria-label={T.yourPlan} data-no-dock>
            <div className="sum-in">
              <h3 className="h3">{T.yourPlan}</h3>
              <ul className="sum-lines">
                {q.lines.map((l) => (
                  <li key={l.key} className={l.included ? "is-inc" : undefined}>
                    <span>{l.label}</span>
                    <span className="num">{l.included ? T.included : `${l.key === "plan" ? "" : l.amount < 0 ? "−" : "+"}${usd(Math.abs(l.amount))}`}</span>
                  </li>
                ))}
              </ul>
              <p className="sum-total">
                <span>{T.perMonth}</span>
                <strong aria-live="polite">
                  <Digits value={q.monthly} label={T.aMonth(usd(q.monthly))} />
                  <small aria-hidden="true">{T.mo}</small>
                </strong>
              </p>
              {q.prepay ? <p className="small">{T.yearly(usd(q.yearly), usd(q.monthly * (12 - PREPAY_MONTHS)))}</p> : null}
              {sched ? (
                <div className="sum-sched" aria-live="polite">
                  <p>
                    <strong>{T.schedTitle(usd(q.fee))}</strong> {payLabel}
                  </p>
                  <ul className="sum-lines">
                    <li>
                      <span>{T.start}</span>
                      <strong className="num">{usdc(sched.dueAtStart)}</strong>
                    </li>
                    {sched.segments.map((g) => (
                      <li key={g.from}>
                        <span>{T.months(g.from, g.to)}</span>
                        <strong className="num">
                          {usdc(g.amount)}
                          {T.mo}
                        </strong>
                      </li>
                    ))}
                    {/* "From month 13" only when it differs from the last line (the fee is still being paid in it). */}
                    {q.prepay || last?.amount !== q.monthly ? (
                      <li>
                        <span>{T.after}</span>
                        <strong className="num">{q.prepay ? `${usd(q.yearly)}${T.perYr}` : `${usd(q.monthly)}${T.mo}`}</strong>
                      </li>
                    ) : null}
                    <li>
                      <span>{T.firstYear}</span>
                      <strong className="num">{usdc(sched.firstYear)}</strong>
                    </li>
                  </ul>
                  {sched.saved > 0 ? <p>{T.savedFull(usdc(sched.saved))}</p> : null}
                </div>
              ) : (
                <p className="small muted">
                  {T.feeLine}, {payLabel.toLowerCase()}
                </p>
              )}
              {q.oneTime.length ? (
                <ul className="sum-lines">
                  {q.oneTime.map((o) => (
                    <li key={o.key}>
                      <span>{o.label}</span>
                      <span className="num">
                        {usd(o.amount)} {T.once}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
              {nudge ? (
                <div className="nudge" key={`${plan}${nudge.act}`}>
                  <p>
                    <strong>{nudge.title}</strong> {nudge.body}
                  </p>
                  {nudge.act && up ? (
                    <button type="button" className="btn btn-white" onClick={() => setPlan(up)}>
                      {T.switchTo(upName)}
                    </button>
                  ) : null}
                </div>
              ) : null}
              <PrefillLink prefill={{ plan, need: quoteSummary(choice, locale) }} className="btn btn-solid btn-lg">
                {T.send}
              </PrefillLink>
              <p className="small muted">{T.safe}</p>
              <p className="small">
                <a href={STRIPE_PAY[plan]} target="_blank" rel="noopener noreferrer" aria-label={`${T.payHint} ${name(plan)}`}>
                  {T.payHint}
                </a>
              </p>
              {stripePayNeedsNote(choice) ? <p className="small muted">{T.payNote}</p> : null}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
