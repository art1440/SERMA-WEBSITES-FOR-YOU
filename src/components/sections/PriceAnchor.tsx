"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { FROM_BUILD, FROM_MONTHLY, usd } from "@/data/pricing";
import { fill } from "@/i18n/types";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/** Low end of what agencies typically charge; the bars are drawn to scale against it. */
const AGENCY_FROM = 2000;

/**
 * Price anchor above the packages: what you pay up front, then each month, with a typical agency,
 * a DIY website builder, and Serma. The bars are the up-front cost, to scale against $2,000: the
 * agency bar fills, the DIY track is dashed (it costs time, not money), and Serma's bar is our
 * lowest build fee. Bars grow in when they scroll into view; transform and opacity only.
 */
export function PriceAnchor() {
  const { t } = useLanguage();
  const reduce = useReducedMotionSafe();
  // useInView on the block (not whileInView on each bar): inside the pricing section the per-bar trigger never fired.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const grown = reduce || inView;
  const a = t.pricing.anchor;
  const usWidth = Math.max(0.04, Math.min(1, FROM_BUILD / AGENCY_FROM));
  const grow = (i: number, duration: number) =>
    reduce ? { duration: 0 } : { duration, ease: EASE_EDITORIAL, delay: inView ? 0.15 + i * 0.3 : 0 };

  return (
    <div ref={ref} className="mt-10 rounded-glass-lg p-5 ring-1 ring-inset ring-bone/10 sm:p-6 md:mt-12">
      <p className="text-pretty font-display text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-bone-50 sm:text-[1.5rem]">{a.title}</p>
      <div className="mt-5 grid gap-5">
        {/* Typical agency: the full bar. */}
        <Row label={a.agency} up={a.agencyUp} then={a.agencyMonthly}>
          <motion.div className="h-full origin-left rounded-full bg-bone/30" initial={false} animate={{ scaleX: grown ? 1 : 0 }} transition={grow(0, 1.1)} />
        </Row>

        {/* DIY builder: no money up front, but the work is yours. A dashed, empty track. */}
        <Row label={a.diy} up={a.diyUp} then={a.diyMonthly} dashed>
          {null}
        </Row>

        {/* Serma: our lowest build fee, to scale. */}
        <Row us label={a.us} up={fill(a.usUp, { price: usd(FROM_BUILD) })} then={fill(a.usMonthly, { price: usd(FROM_MONTHLY) })}>
          <motion.div
            className="h-full origin-left rounded-full bg-[linear-gradient(90deg,rgb(var(--aqua)),rgb(var(--aqua-glow)))] shadow-[0_0_14px_rgb(var(--aqua-glow)/0.6)]"
            style={{ width: `${usWidth * 100}%` }}
            initial={false}
            animate={{ scaleX: grown ? 1 : 0 }}
            transition={grow(2, 0.7)}
          />
        </Row>
      </div>
      <p className="mt-4 text-pretty text-[0.8125rem] text-ash">{a.note}</p>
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
        <span className={`text-right ${us ? "font-bold text-aqua-glow" : "font-semibold text-bone/75"}`}>{up}</span>
      </div>
      <div className={`relative mt-2 h-3 overflow-hidden rounded-full ${dashed ? "border border-dashed border-bone/30" : "bg-bone/[0.08]"}`}>
        {children}
      </div>
      <p className={`mt-1.5 text-[0.8125rem] ${us ? "font-semibold text-bone/85" : "text-ash"}`}>{then}</p>
    </div>
  );
}
