"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Check, Files, Images, Languages, Puzzle } from "lucide-react";
import { useId, useRef, type MouseEvent } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLanguage } from "@/context/LanguageContext";
import { EASE_EDITORIAL } from "@/lib/motion";

const DRIVER_ICONS = [Files, Languages, Puzzle, Images] as const;

/**
 * Under the packages: how the Growth build fee is set ("quoted for your site" on its card links
 * here, #build-fee).
 *
 * The persuasion is in the order, and every line is something the site already promises:
 *  1. Fairness frame first ("Priced for your site, not a template"): a quoted fee reads as
 *     tailored, not as a catch.
 *  2. One concrete contrast people can picture (a 4-page salon vs a 10-page contractor site).
 *  3. The four things that set the fee, so "quoted" stops being a mystery (ambiguity is what
 *     makes people leave).
 *  4. Safety net: fee in writing first, nothing added without a yes, we'll say if Business is
 *     enough, and still pay only after approval.
 *  5. One first-person CTA that resolves the uncertainty it just named ("Get my Growth quote");
 *     it picks Growth in the form.
 *
 * Motion (once, when it scrolls into view; transform and opacity only): the panel rises, then the
 * four levers and the promises follow in a short stagger. `still` shows everything at rest.
 */
export function BuildFeePanel({ still, onQuote }: { still: boolean; onQuote: () => void }) {
  const { t } = useLanguage();
  const q = t.pricing.buildFeePanel;
  const titleId = useId();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const on = still || inView;
  const ease = (delay: number, duration = 0.55) => (still ? { duration: 0 } : { duration, ease: EASE_EDITORIAL, delay });
  const rise = (delay: number, y = 12) => ({
    initial: still ? false : ({ opacity: 0, y } as const),
    animate: on ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: ease(delay),
  });

  return (
    <motion.section
      ref={ref}
      id="build-fee"
      data-build-fee=""
      aria-labelledby={titleId}
      className="relative mx-auto mt-10 scroll-mt-28 overflow-hidden rounded-glass-lg bg-[linear-gradient(125deg,rgb(var(--aqua)/0.14),rgb(var(--aqua-glow)/0.04)_55%,transparent)] p-6 text-bone ring-1 ring-inset ring-aqua/25 sm:p-8 lg:mt-14 lg:p-10"
      {...rise(0, 18)}
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div>
          <p className="eyebrow text-aqua">{q.eyebrow}</p>
          <h3 id={titleId} className="mt-3 text-balance font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-bone-50">
            {q.title}
          </h3>
          <p className="mt-4 max-w-xl text-pretty text-[0.9375rem] font-medium leading-relaxed text-bone/80 sm:text-base">{q.body}</p>
        </div>

        <div>
          <h4 className="font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] text-ash">{q.driversTitle}</h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {q.drivers.map((d, i) => {
              const Icon = DRIVER_ICONS[i % DRIVER_ICONS.length];
              return (
                <motion.li key={d.title} {...rise(0.2 + i * 0.07)} className="flex gap-3.5 rounded-glass-sm bg-ink/40 p-4 ring-1 ring-inset ring-bone/10">
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-aqua/15 text-aqua ring-1 ring-inset ring-aqua/30">
                    <Icon size={19} strokeWidth={2} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold leading-snug text-bone-50">{d.title}</span>
                    <span className="mt-0.5 block text-pretty text-sm leading-snug text-bone/75">{d.detail}</span>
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
          {q.safety.map((line, i) => (
            <motion.li key={line} {...rise(0.45 + i * 0.06)} className="flex items-start gap-3 text-[0.9375rem] font-semibold leading-snug text-bone">
              <span aria-hidden="true" className="mt-px grid h-[1.375rem] w-[1.375rem] shrink-0 place-items-center rounded-full bg-aqua text-ink shadow-[0_4px_10px_-3px_rgb(var(--aqua)/0.6)]">
                <Check size={13} strokeWidth={3.5} />
              </span>
              {line}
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
