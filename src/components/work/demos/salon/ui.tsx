"use client";

import type { ReactNode } from "react";
import { createDemoKit } from "@/components/work/kit/createDemoKit";
import type { SalonHeading } from "@/data/demos/salon";
import type { L10n } from "@/i18n/types";

/*
 * Shared pieces of the Maison Lumière page (see SalonDemo.tsx for the palette
 * and the --salon-accent / --salon-ink contract).
 * Nav height and the fade-and-rise (24px, 0.9s) come from the shared demo kit.
 */
const kit = createDemoKit("salon");

export const DISPLAY = "demo-display font-normal";
export const NAV_H = kit.NAV_H;
export const SCROLL_MARGIN = kit.SCROLL_MARGIN;
export const Rise = kit.Rise;
export const WRAP = "mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14";
export const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B1F2B]";
export const ACCENT_T = "transition-[background-color,color,text-decoration-color,border-color] duration-[400ms] ease-out";
export const KICKER = "text-[0.75rem] font-medium uppercase tracking-[0.24em]";
export const PILL = `inline-flex items-center justify-center rounded-full font-medium tracking-[0.02em] ${FOCUS}`;

/** A heading's italic phrase, underlined in the live accent. */
export function Em({ children, underline = "var(--salon-accent)" }: { children: ReactNode; underline?: string }) {
  return (
    <em
      className={`italic underline decoration-[0.04em] underline-offset-[0.16em] ${ACCENT_T}`}
      style={{ textDecorationColor: underline }}
    >
      {children}
    </em>
  );
}

export function Title({ h, L, id, className, underline }: { h: SalonHeading; L: (v: L10n) => string; id: string; className: string; underline?: string }) {
  return (
    <h2 id={id} className={`${DISPLAY} ${className}`}>
      {L(h.pre)}
      <Em underline={underline}>{L(h.em)}</Em>
      {h.post && L(h.post)}
    </h2>
  );
}
