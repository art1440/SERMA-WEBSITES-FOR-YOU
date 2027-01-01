"use client";

import { foodtruck as c, type Dish } from "@/data/demos/foodtruck";
import type { L10n } from "@/i18n/types";
import { setDish } from "./cart";

/** "Add" until the dish is on the ticket, then minus / count / plus in the same spot. */
export function Stepper({ dish, count, L, className = "" }: { dish: Dish; count: number; L: (v: L10n) => string; className?: string }) {
  const name = L(dish.name);
  if (!count)
    return (
      <button type="button" className={`ej-add ${className}`} onClick={() => setDish(dish.id, 1)}>
        {L(c.menu.add)}
        <span className="sr-only">{` ${name}`}</span>
      </button>
    );
  return (
    <span className={`ej-step ${className}`}>
      <button type="button" aria-label={`${L(c.menu.less)}: ${name}`} onClick={() => setDish(dish.id, count - 1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10" />
        </svg>
      </button>
      <b key={count} aria-live="polite">
        {count}
      </b>
      <button type="button" aria-label={`${L(c.menu.more)}: ${name}`} onClick={() => setDish(dish.id, count + 1)}>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M3 8h10M8 3v10" />
        </svg>
      </button>
    </span>
  );
}
