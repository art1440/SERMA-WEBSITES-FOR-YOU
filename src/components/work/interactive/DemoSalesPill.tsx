"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { to } from "@/lib/site/routes";
import { useDemoCapture } from "../captureContext";
import { demoFlowCopy } from "./copy";

/** The way back to Serma once the ribbon is closed, so the two never ask at the same time. Hidden during gallery capture. */
export function DemoSalesPill() {
  const { locale } = useLanguage();
  const capture = useDemoCapture();
  if (capture) return null;

  return (
    <Link
      href={to(locale, "/contact")}
      className="fixed bottom-[5.75rem] right-3 z-[70] max-w-[calc(100vw-1.5rem)] rounded-full border border-white/15 bg-[#0d2447] px-3.5 py-2 text-[0.75rem] font-semibold leading-snug text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)] transition-transform duration-200 hover:-translate-y-0.5 sm:right-5 sm:px-4 sm:text-[0.8125rem] lg:bottom-16"
      style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
    >
      {demoFlowCopy.sales[locale]}
    </Link>
  );
}
