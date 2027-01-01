import type { Tier } from "@/data/pricing";

/** What a button elsewhere on the page already knows, handed to the form so nobody types it twice. */
export type Prefill = { need?: string; plan?: Tier["id"] };

const EVENT = "serma:prefill";

export function sendPrefill(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(EVENT, { detail }));
}

export function onPrefill(fn: (p: Prefill) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<Prefill>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}
