"use client";

import { GALLERY } from "@/components/preview/galleryCopy";
import { useLanguage } from "@/context/LanguageContext";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import type { MouseEvent } from "react";

/** Scroll the enquiry form into view, clearing the sticky nav. */
export function scrollToEnquire(reduce: boolean) {
  const form = document.getElementById("enquire");
  if (!form) return;
  const nav = document.querySelector(".nav");
  const navH = nav?.getBoundingClientRect().height ?? 52;
  const top = form.getBoundingClientRect().top + window.scrollY - navH - 16;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
}

/** 30-day paid pilot offer. Compact sits right after the hero; full stays in Pricing. */
export function PilotStrip({
  compact = false,
  id = "pilot",
  onStart,
}: {
  compact?: boolean;
  id?: string;
  onStart?: () => void;
}) {
  const { locale } = useLanguage();
  const c = GALLERY[locale].pilot;
  const reduce = useReducedMotionSafe();
  const titleId = `${id}-title`;

  const goToForm = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onStart?.();
    scrollToEnquire(reduce);
  };

  return (
    <aside
      id={id}
      className={`pilot-strip${compact ? " compact" : ""}`}
      aria-labelledby={titleId}
      data-nav-dark
    >
      <div className="pilot-copy">
        <p className="pilot-badge">{c.badge}</p>
        <h3 id={titleId} className="pilot-title">
          {compact ? c.compactTitle : c.title}
        </h3>
        {compact ? (
          <p className="pilot-reassure">
            <span aria-hidden="true">✓</span>
            {c.compactBonus}
          </p>
        ) : (
          <p className="pilot-bonus">{c.bonus}</p>
        )}
        {compact ? null : <p className="pilot-sub">{c.sub}</p>}
      </div>
      <a href="#enquire" className="pill pilot-cta" onClick={goToForm}>
        {c.cta}
      </a>
    </aside>
  );
}
