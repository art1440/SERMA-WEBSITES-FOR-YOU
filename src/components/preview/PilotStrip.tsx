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

const KEEP_TOGETHER = ["No lock-in.", "Sin contratos."] as const;

/** Keep the cancel reassurance from breaking across lines, including the hyphen in lock-in. */
function PilotCheck({ line }: { line: string }) {
  const phrase = KEEP_TOGETHER.find((item) => line.endsWith(item));
  if (!phrase) return line;
  const lead = line.slice(0, -phrase.length);
  return (
    <>
      {lead}
      <span className="pilot-nowrap">{phrase.replace("-", "\u2011")}</span>
    </>
  );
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
          {c.title}
        </h3>
        <p className="pilot-steps" aria-label={c.stepsLine}>
          <span className="pilot-step">
            <span className="pilot-step-label">{c.stepOneLabel}</span>
            <strong>{c.stepOnePrice}</strong>
          </span>
          <span className="pilot-step-arrow" aria-hidden="true">
            →
          </span>
          <span className="pilot-step">
            <span className="pilot-step-label">{c.stepTwoLabel}</span>
            <strong>{c.stepTwoPrice}</strong>
          </span>
        </p>
        <p className="pilot-anchor">{c.anchor}</p>
        <ul className="pilot-checks">
          {c.checks.map((line) => (
            <li key={line}>
              <span aria-hidden="true">✓</span>
              <span>
                <PilotCheck line={line} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <a href="#enquire" className="pill pilot-cta" onClick={goToForm}>
        {c.cta}
      </a>
    </aside>
  );
}
