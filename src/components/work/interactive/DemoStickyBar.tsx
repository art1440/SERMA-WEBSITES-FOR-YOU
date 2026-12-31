"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useDemoCapture } from "../captureContext";

/** Phone-only action bar. Desktop keeps the in-page CTAs. Hidden during gallery capture. */
export function DemoStickyBar({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const capture = useDemoCapture();
  const { locale } = useLanguage();
  if (capture) return null;
  return (
    <section
      aria-label={locale === "es" ? "Acciones rápidas" : "Quick actions"}
      className={`fixed inset-x-0 bottom-0 z-[65] border-t px-3 py-2.5 lg:hidden ${className}`}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-lg gap-2">{children}</div>
    </section>
  );
}
