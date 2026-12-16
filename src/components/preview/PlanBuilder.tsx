"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Odometer } from "@/components/ui/Odometer";
import {
  ADDONS,
  BUILD_PAY,
  EXTRA_SITE,
  MAX_SITES,
  PREPAY_MONTHS,
  TERMS,
  TIERS,
  buildPayAllowed,
  quote,
  quoteSummary,
  usd,
  type AddonId,
  type BuildPayId,
  type PlanChoice,
  type TermId,
  type Tier,
} from "@/data/pricing";
import { MOTION } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/*
 * "Build your plan": pick a package, toggle add-ons, add locations, choose how to pay, and watch
 * the monthly total roll. The sales logic lives in the numbers (data/pricing.ts):
 *  - Growth is the default (most people keep the default) and shows the value it already includes.
 *  - On Starter or Business, Growth's extras cost more one by one than Growth does as a package.
 *    Once they do, a strip offers the switch with the exact saving; when Growth is only a little
 *    more, it says "for just $X more".
 *  - "$0 down" is the default way to pay the build fee: the biggest objection, removed up front.
 *
 * Motion: the total rolls (Odometer), summary rows slide in and out with layout, the nudge rises
 * in, and when a plan change flips several add-ons to "Included" they flip left to right, 40ms
 * apart, so the eye reads it as one gesture. Reduced motion: every change is instant.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const PLAN_ORDER: Tier["id"][] = ["starter", "business", "growth"];
const tierOf = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

type Props = {
  plan: Tier["id"];
  onPlan: (id: Tier["id"]) => void;
  /** The visitor sends the plan: the enquiry form gets the package and a written summary. */
  onSend: (tier: Tier, summary: string) => void;
  href: string;
};

function Tick() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.4 2.9 2.9 6.1-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Seg<T extends string>({
  label,
  value,
  options,
  onChange,
  id,
  small,
}: {
  label: string;
  value: T;
  options: { id: T; label: string; sub?: string }[];
  onChange: (v: T) => void;
  id: string;
  small?: boolean;
}) {
  const reduce = useReducedMotionSafe();
  return (
    <div className={`b-seg${small ? " sm" : ""}`} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {value === o.id ? (
            <motion.span
              layoutId={`${id}-thumb`}
              className="b-seg-thumb"
              transition={reduce ? { duration: 0 } : { type: "spring", ...MOTION.snappy }}
            />
          ) : null}
          <span className="b-seg-label">{o.label}</span>
          {o.sub ? <span className="b-seg-sub">{o.sub}</span> : null}
        </button>
      ))}
    </div>
  );
}

export function PlanBuilder({ plan, onPlan, onSend, href }: Props) {
  const reduce = useReducedMotionSafe();
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [extraSites, setExtraSites] = useState<Tier["id"][]>([]);
  const [term, setTerm] = useState<TermId>("12");
  const [prepay, setPrepay] = useState(false);
  const [buildPay, setBuildPay] = useState<BuildPayId>("spread");

  const choice: PlanChoice = { plan, addons, extraSites, term, prepay, buildPay };
  const q = quote(choice);
  const growthPrice = tierOf("growth").price.amount;
  const flip = (i: number) => (reduce ? { duration: 0 } : { duration: 0.35, ease: EASE, delay: i * 0.04 });

  const toggle = (id: AddonId) =>
    setAddons((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const nudge =
    q.switchGap === null
      ? plan === "growth"
        ? { kind: "have" as const }
        : null
      : q.switchGap > 0
        ? { kind: "save" as const, amount: q.switchGap }
        : q.switchGap >= -50
          ? { kind: "more" as const, amount: -q.switchGap }
          : null;

  const growthExtraCount = ADDONS.filter((a) => a.growth).length;

  return (
    <section className="builder" id="build" aria-labelledby="build-title">
      <div className="center">
        <p className="eyebrow">Build your plan</p>
        <h2 id="build-title" className="h2" style={{ marginTop: 10 }}>
          Make it exactly yours.
        </h2>
        <p className="bridge">Pick a package, add what your business needs, and watch your price as you go.</p>
      </div>

      <div className="b-grid">
        <div className="b-steps">
          {/* 1. Package */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">1</span> Your package
            </p>
            <Seg
              id="plan"
              label="Your package"
              value={plan}
              onChange={onPlan}
              options={PLAN_ORDER.map((id) => ({ id, label: tierOf(id).name.en, sub: `${usd(tierOf(id).price.amount)}/mo` }))}
            />
            <p className="b-hint">
              {plan === "growth"
                ? `Growth already includes ${growthExtraCount} extras worth ${usd(q.includedValue)} a month.`
                : plan === "business"
                  ? "Up to 5 pages, a contact form, photo gallery and 3 edits a month."
                  : "One simple page so customers can find and call you."}
            </p>
          </div>

          {/* 2. Add-ons */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">2</span> Add what you need
            </p>
            <div className="b-addons">
              {ADDONS.map((a, i) => {
                const blocked = a.notOn?.includes(plan);
                const included = plan === "growth" && !!a.growth;
                const on = !blocked && (included || addons.includes(a.id));
                return (
                  <button
                    key={a.id}
                    type="button"
                    className={`b-addon${on ? " on" : ""}${included ? " included" : ""}`}
                    aria-pressed={on}
                    disabled={blocked || included}
                    onClick={() => toggle(a.id)}
                  >
                    <span className="b-box" aria-hidden="true">
                      <AnimatePresence initial={false}>
                        {on ? (
                          <motion.span
                            key="tick"
                            initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={reduce ? undefined : { scale: 0.4, opacity: 0 }}
                            transition={reduce ? { duration: 0 } : { type: "spring", ...MOTION.snappy }}
                            style={{ display: "grid" }}
                          >
                            <Tick />
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </span>
                    <span className="b-addon-text">
                      <strong>{a.name.en}</strong>
                      <span>{blocked ? "Needs Business or Growth" : a.note.en}</span>
                    </span>
                    <span className="b-addon-price">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {included ? (
                          <motion.span
                            key="inc"
                            className="b-inc"
                            initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            exit={reduce ? undefined : { rotateX: 90, opacity: 0 }}
                            transition={flip(i)}
                          >
                            <s>+{usd(a.monthly)}</s> Included
                          </motion.span>
                        ) : (
                          <motion.span
                            key="price"
                            initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            exit={reduce ? undefined : { rotateX: 90, opacity: 0 }}
                            transition={flip(i)}
                          >
                            +{usd(a.monthly)}
                            <small>/mo</small>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Locations */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">3</span> More than one location?
            </p>
            <div className="b-sites-head">
              <p className="b-hint" style={{ margin: 0 }}>
                Every extra site costs less, and each one can be on any package.
              </p>
              <div className="b-stepper" role="group" aria-label="Number of sites">
                <button
                  type="button"
                  aria-label="Remove a site"
                  disabled={extraSites.length === 0}
                  onClick={() => setExtraSites((s) => s.slice(0, -1))}
                >
                  −
                </button>
                <output aria-live="polite">
                  {1 + extraSites.length} {extraSites.length === 0 ? "site" : "sites"}
                </output>
                <button
                  type="button"
                  aria-label="Add a site"
                  disabled={extraSites.length >= MAX_SITES - 1}
                  onClick={() => setExtraSites((s) => [...s, "starter"])}
                >
                  +
                </button>
              </div>
            </div>
            <ul className="b-sites">
              <AnimatePresence initial={false}>
                {extraSites.map((id, i) => (
                  <motion.li
                    key={i}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: -12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.4, ease: EASE }}
                  >
                    <span className="b-site-name">Site {i + 2}</span>
                    <Seg
                      id={`site-${i}`}
                      small
                      label={`Package for site ${i + 2}`}
                      value={id}
                      onChange={(v) => setExtraSites((s) => s.map((x, j) => (j === i ? v : x)))}
                      options={PLAN_ORDER.map((p) => ({
                        id: p,
                        label: tierOf(p).name.en,
                        sub: `${usd(i === 0 ? EXTRA_SITE[p].second : EXTRA_SITE[p].more)}`,
                      }))}
                    />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          {/* 4. Paying */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">4</span> How you want to pay
            </p>
            <p className="b-label">Plan length</p>
            <Seg
              id="term"
              label="Plan length"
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
                label: t.label.en,
                sub: t.perSite > 0 ? `+${usd(t.perSite)}/mo` : t.perSite < 0 ? `Save ${usd(-t.perSite)}/mo` : t.note.en,
              }))}
            />
            <button
              type="button"
              role="switch"
              aria-checked={prepay}
              disabled={term === "flex"}
              className="b-switch"
              onClick={() => setPrepay((v) => !v)}
            >
              <span className="b-switch-track" aria-hidden="true">
                <motion.span className="b-switch-knob" layout={!reduce} transition={{ type: "spring", ...MOTION.snappy }} />
              </span>
              <span>
                <strong>Pay the year up front, get {12 - PREPAY_MONTHS} months free</strong>
                <span>{term === "flex" ? "Available on 12 and 24 month plans" : `12 months for the price of ${PREPAY_MONTHS}`}</span>
              </span>
            </button>
            <p className="b-label">One-time build fee{term === "flex" ? " ($0 down needs a 12 or 24 month plan)" : ""}</p>
            <Seg
              id="build"
              label="How to pay the build fee"
              value={buildPay}
              onChange={setBuildPay}
              options={BUILD_PAY.filter((b) => buildPayAllowed(b.id, term)).map((b) => ({ id: b.id, label: b.label.en, sub: b.note.en }))}
            />
          </div>
        </div>

        {/* Mobile: the running total rides along the bottom while the steps scroll past. */}
        <a href="#build-summary" className="b-bar" aria-label={`Your plan: ${usd(q.monthly)} a month. See summary.`}>
          <span>Your plan</span>
          <strong className="tabular">
            {usd(q.monthly)}
            <small>/mo</small>
          </strong>
          <span className="b-bar-cta">Review</span>
        </a>

        <aside className="b-summary" id="build-summary" aria-label="Your plan">
          <p className="b-sum-title">Your plan</p>
          <motion.ul className="b-lines" layout={!reduce}>
            <AnimatePresence initial={false}>
              {q.lines.map((l) => (
                <motion.li
                  key={l.key}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -16 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }}
                  className={l.included ? "inc" : undefined}
                >
                  <span>{l.label}</span>
                  <span className="tabular">
                    {l.included ? "Included" : `${l.key === "plan" ? "" : l.amount < 0 ? "−" : "+"}${usd(Math.abs(l.amount))}`}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          <motion.div className="b-total" layout={!reduce}>
            <span className="b-total-label">Per month</span>
            <span className="sr-only" aria-live="polite">
              {usd(q.monthly)} a month
            </span>
            <span className="b-total-num" aria-hidden="true">
              <Odometer value={q.monthly} still={reduce} prefix="$" />
              <small>/mo</small>
            </span>
          </motion.div>
          <AnimatePresence initial={false}>
            {q.prepay ? (
              <motion.p
                key="yr"
                className="b-yearly"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
              >
                Billed {usd(q.yearly)} a year. You save {usd(q.monthly * (12 - PREPAY_MONTHS))}.
              </motion.p>
            ) : null}
          </AnimatePresence>
          <p className="b-fee">
            + one-time build fee, quoted for your business ·{" "}
            <strong>{BUILD_PAY.find((b) => b.id === buildPay)!.label.en}</strong>
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {nudge ? (
              <motion.div
                key={nudge.kind}
                className={`b-nudge ${nudge.kind}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
              >
                {nudge.kind === "have" ? (
                  <p>
                    <strong>{usd(q.includedValue)}/mo of extras, included.</strong> Spanish, booking, Google profile, reviews,
                    specials and unlimited edits all come with Growth.
                  </p>
                ) : (
                  <>
                    <p>
                      {nudge.kind === "save" ? (
                        <>
                          <strong>Growth includes {q.growthExtras === 1 ? "this" : `all ${q.growthExtras} of these`} for {usd(growthPrice)}.</strong>{" "}
                          Switch and save {usd(nudge.amount)} a month.
                        </>
                      ) : (
                        <>
                          <strong>{nudge.amount === 0 ? "For the same price," : `For just ${usd(nudge.amount)} more,`}</strong> Growth includes all {growthExtraCount} extras: Spanish,
                          booking, Google profile and more.
                        </>
                      )}
                    </p>
                    <button type="button" className="pill sm glow" onClick={() => onPlan("growth")}>
                      Switch to Growth
                    </button>
                  </>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>

          <a href={href} className="pill glow b-send" onClick={() => onSend(tierOf(plan), quoteSummary(choice))}>
            Get this plan: free preview first
          </a>
          <p className="b-safe">You see your finished site before you pay anything. No card needed.</p>
        </aside>
      </div>
    </section>
  );
}
