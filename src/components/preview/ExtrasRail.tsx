"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Dispatch, SetStateAction } from "react";
import { ADDONS, ONCE, TIERS, usd, type AddonId, type OnceId, type Tier } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { MOTION } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import "./gallery.css";

/*
 * Every extra, right under the three price cards, so nobody has to scroll to find out what else
 * they can get. Sales logic:
 *  - Grouped by the result the owner wants (found, calls, fresh, premium), not by feature.
 *  - Extras Growth already includes say so on the chip, so Growth's value is visible next to its price.
 *  - One tap puts the extra into the builder below (shared state), so a click is already a step
 *    into building the plan. The counter at the bottom points them there.
 * Motion: a tapped chip springs, its tick scales in, and the counter slides up with the running count.
 */

type Group = { id: string; title: { en: string; es: string }; items: (AddonId | OnceId)[] };

const GROUPS: Group[] = [
  { id: "found", title: { en: "Get found", es: "Que lo encuentren" }, items: ["ai", "gbp", "ads", "spanish"] },
  { id: "calls", title: { en: "Get more calls", es: "Más llamadas" }, items: ["textback", "booking", "reviews", "specials"] },
  { id: "fresh", title: { en: "Stay fresh", es: "Siempre al día" }, items: ["edits", "social", "pages"] },
  { id: "premium", title: { en: "Look premium · one time", es: "Imagen premium · un pago" }, items: ["logo", "photos"] },
];

const COPY = {
  en: {
    eyebrow: "Power it up",
    title: "Add any of these to any plan.",
    lead: "Tap to add. You’ll see your exact price in the builder below.",
    mo: "/mo",
    once: "once",
    onGrowth: "Free on Growth",
    included: "Included",
    isNew: "New",
    needs: "Business or Growth",
    count: (n: number) => (n === 0 ? "Pick extras, see your price" : `${n} ${n === 1 ? "extra" : "extras"} added`),
    see: "See my plan and price",
    growthNote: (n: number, v: string) => `Growth includes ${n} of these, worth ${v}/mo.`,
  },
  es: {
    eyebrow: "Potencie su sitio",
    title: "Agregue cualquiera de estos a cualquier plan.",
    lead: "Toque para agregar. Verá su precio exacto en el armador de abajo.",
    mo: "/mes",
    once: "una vez",
    onGrowth: "Gratis en Crecimiento",
    included: "Incluido",
    isNew: "Nuevo",
    needs: "Negocio o Crecimiento",
    count: (n: number) => (n === 0 ? "Elija extras y vea su precio" : `${n} ${n === 1 ? "extra agregado" : "extras agregados"}`),
    see: "Ver mi plan y precio",
    growthNote: (n: number, v: string) => `Crecimiento incluye ${n} de estos, que valen ${v}/mes.`,
  },
} as const;

type Props = {
  locale?: Locale;
  plan: Tier["id"];
  addons: AddonId[];
  onAddons: Dispatch<SetStateAction<AddonId[]>>;
  once: OnceId[];
  onOnce: Dispatch<SetStateAction<OnceId[]>>;
  /** Where "See my plan" goes: the builder. */
  href: string;
};

export function ExtrasRail({ locale = "en", plan, addons, onAddons, once, onOnce, href }: Props) {
  const reduce = useReducedMotionSafe();
  const T = COPY[locale];
  const growthAddons = ADDONS.filter((a) => a.growth);
  const growthValue = growthAddons.reduce((s, a) => s + a.monthly, 0);
  const growthName = TIERS.find((t) => t.id === "growth")!.name[locale];
  // Counts only what the current plan really adds: not extras Growth includes, not ones the plan can't take.
  const picked =
    addons.filter((id) => {
      const a = ADDONS.find((x) => x.id === id);
      return !!a && !(plan === "growth" && a.growth) && !a.notOn?.includes(plan);
    }).length + once.length;

  const chip = (id: AddonId | OnceId) => {
    const addon = ADDONS.find((a) => a.id === id);
    const extra = ONCE.find((o) => o.id === id);
    const name = (addon ?? extra)!.name[locale];
    const included = !!addon && plan === "growth" && !!addon.growth;
    const blocked = !!addon?.notOn?.includes(plan);
    const on = !blocked && (included || (addon ? addons.includes(addon.id) : once.includes(id as OnceId)));
    const toggle = () =>
      addon
        ? onAddons((l) => (l.includes(addon.id) ? l.filter((x) => x !== addon.id) : [...l, addon.id]))
        : onOnce((l) => (l.includes(id as OnceId) ? l.filter((x) => x !== id) : [...l, id as OnceId]));
    const price = addon ? `+${usd(addon.monthly)}${T.mo}` : `${usd(extra!.price)} ${T.once}`;
    return (
      <motion.button
        key={id}
        type="button"
        className={`x-chip${on ? " on" : ""}${included ? " inc" : ""}${addon?.featured ? " hot" : ""}`}
        aria-pressed={on}
        disabled={included || blocked}
        onClick={toggle}
        whileTap={reduce ? undefined : { scale: 0.95 }}
        transition={{ type: "spring", ...MOTION.snappy }}
      >
        <span className="x-tick" aria-hidden="true">
          <AnimatePresence initial={false}>
            {on ? (
              <motion.svg
                key="t"
                width="12"
                height="12"
                viewBox="0 0 16 16"
                initial={reduce ? false : { scale: 0.3, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={reduce ? undefined : { scale: 0.3, opacity: 0 }}
              >
                <path d="m3.5 8.4 2.9 2.9 6.1-6.6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            ) : null}
          </AnimatePresence>
        </span>
        <span className="x-name">
          {name}
          {addon?.id === "ai" ? <em className="x-new">{T.isNew}</em> : null}
        </span>
        <span className="x-price">
          {included ? T.included : blocked ? T.needs : addon?.growth ? (
            <>
              {price} <span className="x-growth">· {T.onGrowth}</span>
            </>
          ) : (
            price
          )}
        </span>
      </motion.button>
    );
  };

  return (
    <section className="x-rail" aria-labelledby="extras-title">
      <div className="x-head">
        <p className="eyebrow">{T.eyebrow}</p>
        <h3 id="extras-title" className="h3">
          {T.title}
        </h3>
        <p className="x-lead">{T.lead}</p>
      </div>
      <div className="x-groups">
        {GROUPS.map((g) => (
          <div key={g.id} className={`x-group g-${g.id}`}>
            <p className="x-group-title">{g.title[locale]}</p>
            <div className="x-chips">{g.items.map(chip)}</div>
          </div>
        ))}
      </div>
      <div className="x-foot">
        <p className="x-note">
          {plan === "growth" ? "✓ " : ""}
          {T.growthNote(growthAddons.length, usd(growthValue))}
          <span className="sr-only"> ({growthName})</span>
        </p>
        <a href={href} className={`pill sm${picked > 0 ? " glow" : " ghost"} x-see`}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={picked}
              initial={reduce ? false : { y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? undefined : { y: -10, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.25 }}
              aria-live="polite"
            >
              {T.count(picked)}
            </motion.span>
          </AnimatePresence>
          <span className="x-arrow" aria-hidden="true">
            ↓
          </span>
          <span className="sr-only">. {T.see}</span>
        </a>
      </div>
    </section>
  );
}
