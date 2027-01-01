"use client";

import type { ReactNode } from "react";
import { sendPrefill, type Prefill } from "@/lib/site/prefill";

/** Jumps to the form on this page and fills in what the button already says. */
export function PrefillLink({ prefill, className, children }: { prefill: Prefill; className?: string; children: ReactNode }) {
  return (
    <a href="#enquiry-form" className={className} onClick={() => sendPrefill(prefill)}>
      {children}
    </a>
  );
}
