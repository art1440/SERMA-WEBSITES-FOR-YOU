"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useMotionPause } from "@/context/MotionPauseContext";
import { FROM_MONTHLY, usd } from "@/data/pricing";
import { fill } from "@/i18n/types";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Price anchor above the packages: what you pay up front, then each month, with a typical agency,
 * a DIY website builder, and Serma. The agency bar fills; the DIY track is dashed (it costs time,
 * not money). Serma's build fee varies by business, so its track carries no amount: a soft aqua
 * dashed track with a light that drifts along it, and the words say it is quoted for you.
 * Bars grow in when they scroll into view; transform and opacity only.
 */
export function PriceAnchor() {
  const { t } = useLanguage();
  const reduce = useReducedMotionSafe();
  // The pause switch only stops CSS keyframes, so the looping light checks it itself.
  const { paused } = useMotionPause();
  // useInView on the block (not whileInView on each bar): inside the pricing section the per-bar trigger never fired.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const grown = reduce || inView;
  const a = t.pricing.anchor;
  const enter = (i: number, duration: number) =>
    reduce ? { duration: 0 } : { duration, ease: EASE_EDITORIAL, delay: inView ? 0.15 + i * 0.3 : 0 };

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

        {/* Serma: the build fee is quoted per business, so no amount is drawn. */}
        <Row us label={a.us} up={a.usUp} then={fill(a.usMonthly, { price: usd(FROM_MONTHLY) })} dashed>
          {reduce || paused ? null : (
            <motion.span
              className="absolute inset-y-0 left-0 block w-1/5 rounded-full bg-[linear-gradient(90deg,transparent,rgb(var(--aqua-glow)/0.9),transparent)]"
              initial={{ x: "0%", opacity: 0 }}
              animate={grown ? { x: ["0%", "400%", "0%"], opacity: 1 } : { opacity: 0 }}
              transition={{ x: { duration: 6, ease: "easeInOut", repeat: Infinity }, opacity: enter(2, 0.6) }}
            />
          )}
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
          dashed ? `border border-dashed ${us ? "border-aqua-glow/50" : "border-bone/30"}` : "bg-bone/[0.08]"
        } overflow-hidden`}
      >
        {children}
      </div>
      <p className={`mt-1.5 text-[0.8125rem] ${us ? "font-semibold text-bone/85" : "text-ash"}`}>{then}</p>
    </div>
  );
}
