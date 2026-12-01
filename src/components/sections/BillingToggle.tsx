"use client";

import { motion } from "framer-motion";
import { useRef, type KeyboardEvent } from "react";
import { useBilling } from "@/context/BillingContext";
import { useLanguage } from "@/context/LanguageContext";
import { BILLINGS, type Billing } from "@/data/pricing";

/**
 * Monthly / Pay once switch above the packages. Monthly is selected by default; Pay once is the
 * quieter second option.
 *
 * A real radio group: role="radiogroup" with two role="radio" buttons (aria-checked), one tab
 * stop, and Arrow keys / Home / End move the choice like native radios. The pill slides under
 * the chosen label on a short spring (~250ms visual duration, a touch of overshoot), transform
 * only. `still` (reduced motion or the Pause switch) moves it instantly.
 */
export function BillingToggle({ still }: { still: boolean }) {
  const { t } = useLanguage();
  const { billing, setBilling } = useBilling();
  const b = t.pricing.billing;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const index = BILLINGS.indexOf(billing);

  const choose = (i: number) => {
    const next = BILLINGS[(i + BILLINGS.length) % BILLINGS.length];
    setBilling(next);
    buttons.current[BILLINGS.indexOf(next)]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: BILLINGS.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    choose(keys[e.key]);
  };

  const label: Record<Billing, string> = { monthly: b.monthly, once: b.once };

  return (
    <div
      role="radiogroup"
      aria-label={b.label}
      className="relative isolate mx-auto grid w-fit grid-cols-2 rounded-full bg-aqua/[0.078] p-1 shadow-[inset_0_1px_2px_rgb(var(--shadow)/0.12)] ring-1 ring-inset ring-bone/[0.14] forced-colors:border forced-colors:border-[ButtonText]"
    >
      {/* The pill: one column wide, slides a full column across. */}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-1 left-1 top-1 -z-10 w-[calc(50%-0.25rem)] rounded-full bg-aqua shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_-8px_rgb(var(--aqua)/0.7)] forced-colors:bg-[Highlight]"
        initial={false}
        animate={{ x: `${index * 100}%` }}
        transition={still ? { duration: 0 } : { type: "spring", visualDuration: 0.25, bounce: 0.22 }}
      />
      {BILLINGS.map((option, i) => {
        const on = option === billing;
        return (
          <button
            key={option}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => setBilling(option)}
            onKeyDown={onKeyDown}
            className={`relative h-11 min-w-[8.5rem] whitespace-nowrap rounded-full px-5 text-[0.9375rem] font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua sm:min-w-[9.5rem] sm:px-6 ${
              on ? "text-ink forced-colors:text-[HighlightText]" : "text-bone/80 hover:text-bone"
            }`}
          >
            {label[option]}
          </button>
        );
      })}
    </div>
  );
}
