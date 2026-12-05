"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, Files, Languages, PenLine, Puzzle } from "lucide-react";
import { useId, useRef, type MouseEvent } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLanguage } from "@/context/LanguageContext";
import { TIERS, priceTokens, usd } from "@/data/pricing";
import { fill } from "@/i18n/types";
import { EASE_EDITORIAL } from "@/lib/motion";

const DRIVER_ICONS = [Files, Languages, Puzzle, PenLine] as const;
/** Ladder stops sit at the centres of three equal columns; the line runs on past the last one ("and up"). */
const STOPS = [1 / 6, 3 / 6, 5 / 6];

/**
 * Pay once only, under the packages: why one-time prices differ from business to business.
 *
 * The persuasion is in the order, and every line is something the site already promises:
 *  1. Fairness frame first ("You only pay for what your business needs"): a variable price reads
 *     as tailored, not as a catch.
 *  2. One concrete contrast (a one-page site vs a full site in English and Spanish): people
 *     accept a difference they can picture.
 *  3. The price ladder: the three published starting prices on one line that keeps going. It
 *     anchors the range without inventing quotes, and the highlighted stop matches the
 *     "Most popular" card.
 *  4. What moves the price: four plain levers, so "from" stops being a mystery (ambiguity is what
 *     makes people leave).
 *  5. Safety net: price in writing first, nothing added without a yes, we'll say if smaller is
 *     enough, and still pay only after approval.
 *  6. One first-person CTA that resolves the uncertainty it just named: "Get my exact price".
 *
 * Motion (once, when it scrolls into view; transform and opacity only): the ladder line draws left
 * to right and each stop pops as the line reaches it, then its price rises in; levers and promises
 * follow in a short stagger. `still` (reduced motion or the Pause switch) shows everything at rest.
 */
export function OnceQuotePanel({ still, onQuote }: { still: boolean; onQuote: () => void }) {
  const { t, locale } = useLanguage();
  const q = t.pricing.onceQuote;
  const tokens = priceTokens();
  const line = (s: string) => fill(s, tokens);
  const titleId = useId();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const on = still || inView;
  const ease = (delay: number, duration = 0.55) => (still ? { duration: 0 } : { duration, ease: EASE_EDITORIAL, delay });
  const rise = (delay: number) => ({
    initial: still ? false : ({ opacity: 0, y: 12 } as const),
    animate: on ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    transition: ease(delay),
  });

  // The line takes 0.9s to draw; each stop pops when the line reaches it.
  const LINE = 0.9;
  const LINE_DELAY = 0.15;
  const reach = (i: number) => LINE_DELAY + STOPS[i] * LINE;

  return (
    <motion.section
      ref={ref}
      data-once-quote=""
      aria-labelledby={titleId}
      className="relative mx-auto mt-10 overflow-hidden rounded-glass-lg bg-[linear-gradient(125deg,rgb(var(--aqua)/0.14),rgb(var(--aqua-glow)/0.04)_55%,transparent)] p-6 text-bone ring-1 ring-inset ring-aqua/25 sm:p-8 lg:mt-14 lg:p-10"
      initial={still ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={still ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: 10, transition: { duration: 0.16 } }}
      transition={ease(0.12, 0.5)}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
        {/* Left: the frame, the contrast, the ladder. */}
        <div>
          <p className="eyebrow text-aqua">{q.eyebrow}</p>
          <h3 id={titleId} className="mt-3 text-balance font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-bone-50">
            {q.title}
          </h3>
          <p className="mt-4 max-w-xl text-pretty text-[0.9375rem] font-medium leading-relaxed text-bone/80 sm:text-base">{line(q.body)}</p>

          <div className="mt-8">
            <p className="text-[0.75rem] font-bold uppercase tracking-[0.12em] text-ash">{q.ladderLabel}</p>
            <div aria-hidden="true" className="relative mt-5 h-4">
              {/* Track, the drawn line, and the dashed "and up" tail past the last stop. */}
              <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-bone/[0.1]" />
              <motion.span
                className="absolute left-0 top-1/2 h-1.5 w-[83.334%] origin-left -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,rgb(var(--aqua)),rgb(var(--aqua-glow)))]"
                initial={still ? false : { scaleX: 0 }}
                animate={{ scaleX: on ? 1 : 0 }}
                transition={still ? { duration: 0 } : { duration: LINE * (5 / 6), ease: [0.45, 0, 0.25, 1], delay: LINE_DELAY }}
              />
              <motion.span
                className="absolute left-[83.334%] right-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-aqua-glow/60"
                initial={still ? false : { opacity: 0 }}
                animate={{ opacity: on ? 1 : 0 }}
                transition={ease(LINE_DELAY + LINE, 0.4)}
              />
              {STOPS.map((x, i) => {
                const featured = TIERS[i].featured;
                return (
                  <span key={x} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${x * 100}%` }}>
                    <motion.span
                      className={`block rounded-full ring-4 ring-ink ${
                        featured ? "h-4 w-4 bg-aqua-glow shadow-[0_0_16px_rgb(var(--aqua-glow)/0.9)]" : "h-3 w-3 bg-aqua"
                      }`}
                      initial={still ? false : { scale: 0 }}
                      animate={{ scale: on ? 1 : 0 }}
                      transition={still ? { duration: 0 } : { type: "spring", stiffness: 520, damping: 17, delay: reach(i) }}
                    />
                  </span>
                );
              })}
            </div>
            <ol className="mt-3 grid grid-cols-3 text-center">
              {TIERS.map((tier, i) => {
                const regular = tier.prices.once;
                const sale = regular.sale;
                return (
                <motion.li key={tier.id} {...rise(reach(i) + 0.05)}>
                  <span className={`block text-[0.8125rem] font-semibold ${tier.featured ? "text-aqua-glow" : "text-bone/75"}`}>{tier.name[locale]}</span>
                  <span className="mt-0.5 flex flex-wrap items-baseline justify-center gap-x-1">
                    {sale != null ? (
                      <s className="holiday-only text-[0.75rem] font-semibold text-ash sm:text-[0.8125rem]">{usd(regular.amount)}</s>
                    ) : null}
                    {regular.from ? <span className="text-[0.75rem] font-semibold text-ash sm:text-[0.8125rem]">{t.pricing.price.from}</span> : null}
                    {sale != null ? (
                      <span className="holiday-only whitespace-nowrap font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-bone-50 sm:text-[1.125rem]">
                        {usd(sale)}
                      </span>
                    ) : null}
                    <span className={`${sale != null ? "holiday-off " : ""}whitespace-nowrap font-display text-[1.0625rem] font-bold tracking-[-0.01em] text-bone-50 sm:text-[1.125rem]`}>
                      {usd(regular.amount)}
                    </span>
                  </span>
                </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Right: what moves the price. */}
        <div>
          <h4 className="font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] text-ash">{q.driversTitle}</h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {q.drivers.map((d, i) => {
              const Icon = DRIVER_ICONS[i % DRIVER_ICONS.length];
              return (
                <motion.li
                  key={d.title}
                  {...rise(0.2 + i * 0.07)}
                  className="flex gap-3.5 rounded-glass-sm bg-ink/40 p-4 ring-1 ring-inset ring-bone/10"
                >
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-aqua/15 text-aqua ring-1 ring-inset ring-aqua/30">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold leading-snug text-bone-50">{d.title}</span>
                    <span className="mt-0.5 block text-pretty text-sm leading-snug text-bone/75">{line(d.detail)}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* The safety net, then one way forward. */}
      <div className="mt-10 grid gap-8 border-t border-bone/[0.14] pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14">
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {q.safety.map((item, i) => (
            <motion.li key={item} {...rise(0.45 + i * 0.06)} className="flex items-start gap-3 text-[0.9375rem] font-semibold leading-snug text-bone">
              <span aria-hidden="true" className="mt-px grid h-[1.375rem] w-[1.375rem] shrink-0 place-items-center rounded-full bg-aqua text-ink shadow-[0_4px_10px_-3px_rgb(var(--aqua)/0.6)]">
                <Check size={13} strokeWidth={3.5} />
              </span>
              {line(item)}
            </motion.li>
          ))}
        </ul>
        <motion.div {...rise(0.7)} className="flex flex-col items-start gap-2.5 lg:items-center">
          <MagneticButton
            href="#enquiry-form"
            onClick={(e: MouseEvent<HTMLElement>) => {
              e.preventDefault();
              onQuote();
            }}
            className="btn-aqua whitespace-nowrap text-base"
          >
            {q.cta}
            <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.75} />
          </MagneticButton>
          <span className="text-sm font-medium text-ash">{q.ctaNote}</span>
        </motion.div>
      </div>
    </motion.section>
  );
}
