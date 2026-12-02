/**
 * Layout numbers shared by the six demo sites.
 * A new client demo starts here: nav height, and how far its entrances rise.
 * Colours, type and section order stay in that demo's own files.
 */
export const demoChrome = {
  barbershop: { navHeight: 64, riseY: 18, riseDuration: 0.9 },
  salon: { navHeight: 72, riseY: 24, riseDuration: 0.9 },
  /** Slowest entrances in the set (Velvet Room). */
  beauty: { navHeight: 64, riseY: 14, riseDuration: 1.4 },
  restaurant: { navHeight: 64, riseY: 14, riseDuration: 0.9 },
  contractor: { navHeight: 60 },
  service: { navHeight: 64 },
} as const;

export type DemoChromeId = keyof typeof demoChrome;
