"use client";

import { GALLERY } from "@/components/preview/galleryCopy";
import { useLanguage } from "@/context/LanguageContext";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import type { MouseEvent } from "react";

/** Compact 30-day paid pilot offer under the three pricing cards. */
export function PilotStrip({ onClaim }: { onClaim: () => void }) {
  const { locale } = useLanguage();
  const c = GALLERY[locale].pilot;
  const reduce = useReducedMotionSafe();

  const goToForm = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClaim();
    const form = document.getElementById("enquire");
    if (!form) return;
    const nav = document.querySelector(".nav");
    const navH = nav?.getBoundingClientRect().height ?? 52;
    const top = form.getBoundingClientRect().top + window.scrollY - navH - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <aside id="pilot" className="pilot-strip" aria-labelledby="pilot-title">
      <div className="pilot-copy">
        <p className="pilot-badge">{c.badge}</p>
        <h3 id="pilot-title" className="pilot-title">
          {c.title}
        </h3>
        <p className="pilot-sub">{c.sub}</p>
      </div>
      <a href="#enquire" className="pill pilot-cta" onClick={goToForm}>
        {c.cta}
      </a>
    </aside>
  );
}
