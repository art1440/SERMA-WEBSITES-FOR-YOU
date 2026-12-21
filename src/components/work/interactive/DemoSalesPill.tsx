"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { localeHref } from "@/lib/localeHref";
import { useDemoCapture } from "../captureContext";
import { demoFlowCopy } from "./copy";

/** Unobtrusive closer on every demo: back to Serma pricing. Hidden during gallery capture. */
export function DemoSalesPill() {
  const { locale } = useLanguage();
  const capture = useDemoCapture();
  if (capture) return null;

  return (
    <Link
      href={localeHref("/#pricing", locale)}
      className="fixed bottom-[5.25rem] right-3 z-[70] max-w-[calc(100vw-1.5rem)] rounded-full border border-white/15 bg-[#0d2447]/95 px-3.5 py-2 text-[0.75rem] font-semibold leading-snug text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-5 sm:right-5 sm:px-4 sm:text-[0.8125rem] lg:bottom-6"
      style={{ fontFamily: "var(--font-sans, system-ui, sans-serif)" }}
    >
      {demoFlowCopy.sales[locale]}
    </Link>
  );
}
