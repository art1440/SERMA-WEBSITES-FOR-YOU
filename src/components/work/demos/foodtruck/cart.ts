"use client";

import { useSyncExternalStore } from "react";
import { foodtruck } from "@/data/demos/foodtruck";

/** The ticket on the El Jefe page. One small store, so the page and the order drawer always show the same order. */
export type Cart = Readonly<Record<string, number>>;

const EMPTY: Cart = {};
let cart: Cart = EMPTY;
const listeners = new Set<() => void>();

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function setDish(id: string, count: number) {
  const next = { ...cart };
  if (count > 0) next[id] = Math.min(count, 12);
  else delete next[id];
  cart = next;
  listeners.forEach((fn) => fn());
}

export function clearCart() {
  cart = EMPTY;
  listeners.forEach((fn) => fn());
}

export function useCart() {
  const current = useSyncExternalStore(
    subscribe,
    () => cart,
    () => EMPTY,
  );
  const lines = foodtruck.menu.items.filter((d) => current[d.id]).map((d) => ({ dish: d, count: current[d.id] }));
  return { cart: current, lines, total: lines.reduce((sum, l) => sum + l.dish.price * l.count, 0) };
}
