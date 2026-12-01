"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Billing } from "@/data/pricing";

/**
 * Monthly / Pay once, shared by everything that shows a price (the package cards, the price
 * comparison bars and the enquiry form's payment preference). Monthly is the default.
 *
 * Lives above every route (in Providers), so the choice survives the EN ⇄ ES switch and moving
 * between pages. Kept in memory only, like the language: no cookie, no storage.
 */
type BillingValue = { billing: Billing; setBilling: (next: Billing) => void };

const BillingContext = createContext<BillingValue>({ billing: "monthly", setBilling: () => undefined });

export function BillingProvider({ children }: { children: ReactNode }) {
  const [billing, setBilling] = useState<Billing>("monthly");
  const value = useMemo(() => ({ billing, setBilling }), [billing]);
  return <BillingContext.Provider value={value}>{children}</BillingContext.Provider>;
}

export const useBilling = () => useContext(BillingContext);
