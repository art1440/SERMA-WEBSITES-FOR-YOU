"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Crossfade } from "@/components/ui/Odometer";
import { useBilling } from "@/context/BillingContext";
import { useLanguage } from "@/context/LanguageContext";
import { useMotionPause } from "@/context/MotionPauseContext";
import { PLAN, TIERS, usd } from "@/data/pricing";
import { fill } from "@/i18n/types";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** Low end of what agencies typically charge; the bars are drawn to scale against it. */
const AGENCY_FROM = 2000;

/**
 * Price anchor above the packages: what you pay up front, then each month, with a typical agency,
 * a DIY website builder, and Serma. The bars are the up-front cost, to scale against $2,000:
 * the agency bar fills, the DIY track is dashed (it costs time, not money), and Serma is a single
 * glowing dot at $0. It follows the Monthly / Pay once switch: on Pay once, Serma's dot grows into
 * a bar for the one-time build (to scale) and its monthly line becomes hosting and care.
 * Bars grow in when they scroll into view; transform and opacity only.
 */
export function PriceAnchor() {
  const { t } = useLanguage();
  const { billing } = useBilling();
  const { paused } = useMotionPause();
  const reduce = useReducedMotionSafe();
  const still = reduce || paused;
  // useInView on the block (not whileInView on each bar): inside the pricing section the per-bar trigger never fired.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const grown = reduce || inView;
  const a = t.pricing.anchor;
  const once = billing === "once";

  const onceLow = TIERS[0].prices.once.amount;
  const onceHigh = TIERS.find((t) => t.id === "growth")!.prices.once.amount;
  const fromMonthly = usd(Math.min(...TIERS.map((x) => x.prices.monthly.amount)));
  const onceWidth = Math.min(1, onceHigh / AGENCY_FROM);
  const enter = (i: number, duration: number) =>
    reduce ? { duration: 0 } : { duration, ease: EASE_EDITORIAL, delay: inView ? 0.15 + i * 0.3 : 0 };
  const swap = still ? { duration: 0 } : { duration: 0.5, ease: EASE_EDITORIAL };

  return (
    <div ref={ref} className="mt-10 rounded-glass-lg p-5 ring-1 ring-inset ring-bone/10 sm:p-6 md:mt-12">
      <p className="text-pretty font-display text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-bone-50 sm:text-[1.5rem]">{a.title}</p>
      <div className="mt-5 grid gap-5">
        {/* Typical agency: the full bar. */}
        <Row label={a.agency} up={a.agencyUp} then={a.agencyMonthly}>
          <motion.div
            className="h-full origin-left rounded-full bg-bone/30"
            initial={false}
            animate={{ scaleX: grown ? 1 : 0 }}
            transition={enter(0, 1.1)}
          />
        </Row>

        {/* DIY builder: no money up front, but the work is yours. A dashed, empty track. */}
        <Row label={a.diy} up={a.diyUp} then={a.diyMonthly} dashed>
          {null}
        </Row>

        {/* Serma: a $0 dot on Monthly; on Pay once it grows into the one-time bar. */}
        <Row
          us
          label={a.us}
          up={
            <Crossfade
              active={billing}
              still={still}
              className="justify-items-end text-right"
              items={[
                ["monthly", a.usUpMonthly],
                ["once", fill(a.usUpOnce, { price: usd(onceLow), high: usd(onceHigh) })],
              ]}
            />
          }
          then={
            <Crossfade
              active={billing}
              still={still}
              items={[
                ["monthly", fill(a.usMonthly, { price: fromMonthly })],
                ["once", fill(a.usOnce, { price: usd(PLAN.careMonthly) })],
              ]}
            />
          }
        >
          <motion.span
            className="absolute left-0 top-0 block h-3 w-3 rounded-full bg-aqua-glow shadow-[0_0_14px_rgb(var(--aqua-glow)/0.8)]"
            initial={false}
            animate={{ scale: grown && !once ? 1 : 0, opacity: grown && !once ? 1 : 0 }}
            transition={once ? swap : { ...enter(2, 0.5), ...(still ? {} : { type: "spring", stiffness: 420, damping: 18 }) }}
          />
          <motion.div
            className="h-full origin-left rounded-full bg-[linear-gradient(90deg,rgb(var(--aqua)),rgb(var(--aqua-glow)))] shadow-[0_0_14px_rgb(var(--aqua-glow)/0.6)]"
            style={{ width: `${onceWidth * 100}%` }}
            initial={false}
            animate={{ scaleX: grown && once ? 1 : 0 }}
            transition={swap}
          />
        </Row>
      </div>
      <p className="mt-4 text-[0.8125rem] text-ash">{a.note}</p>
    </div>
  );
}

function Row({
  label,
  up,
  then,
  us,
  dashed,
  children,
}: {
  label: string;
  up: ReactNode;
  then: ReactNode;
  us?: boolean;
  dashed?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 text-[0.9375rem]">
        <span className={us ? "font-bold text-bone-50" : "font-medium text-bone/75"}>{label}</span>
        <span className={us ? "font-bold text-aqua-glow" : "font-semibold text-bone/75"}>{up}</span>
      </div>
      <div
        className={`relative mt-2 h-3 rounded-full ${
          dashed ? "border border-dashed border-bone/30" : "bg-bone/[0.08]"
        } ${us ? "" : "overflow-hidden"}`}
      >
        {children}
      </div>
      <p className={`mt-1.5 text-[0.8125rem] ${us ? "font-semibold text-bone/85" : "text-ash"}`}>{then}</p>
    </div>
  );
}
