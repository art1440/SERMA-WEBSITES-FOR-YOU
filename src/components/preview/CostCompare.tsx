"use client";

import { GALLERY } from "@/components/preview/galleryCopy";
import { useLanguage } from "@/context/LanguageContext";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import type { MouseEvent } from "react";

function CheckMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.4 2.9 2.9 6.1-6.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Side-by-side 2026 market costs vs. Serma, sitting directly above the three pricing cards. */
export function CostCompare() {
  const { locale } = useLanguage();
  const c = GALLERY[locale].costCompare;
  const reduce = useReducedMotionSafe();

  const goToPartner = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const plan = document.getElementById("plan-partner");
    if (!plan) return;
    const top = plan.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div id="cost-compare" className="cost-compare" aria-labelledby="cost-compare-title">
      <div className="cost-compare-head">
        <p className="eyebrow">{c.eyebrow}</p>
        <h3 id="cost-compare-title" className="cost-compare-title">
          {c.title}
        </h3>
        <p className="cost-compare-lead">{c.lead}</p>
      </div>

      <div className="cost-compare-grid">
        <article className="cost-card cost-card-separate">
          <h4 className="cost-card-title">{c.separateTitle}</h4>
          <ul className="cost-list">
            {c.items.map((item) => (
              <li key={item.name}>
                <div className="cost-item-copy">
                  <strong>{item.name}</strong>
                  {item.note ? <span className="cost-item-note">{item.note}</span> : null}
                </div>
                <span className="cost-item-price">{item.price}</span>
              </li>
            ))}
          </ul>
          <div className="cost-total">
            <span className="cost-total-label">{c.separateTotalLabel}</span>
            <strong className="cost-total-amt">{c.separateTotal}</strong>
            <span className="cost-total-note">{c.separateTotalNote}</span>
          </div>
        </article>

        <article className="cost-card cost-card-serma">
          <p className="cost-badge">{c.badge}</p>
          <h4 className="cost-card-title">{c.sermaTitle}</h4>
          <ul className="cost-list">
            {c.items.map((item) => (
              <li key={item.name}>
                <div className="cost-item-copy">
                  <strong>{item.name}</strong>
                  <span className="cost-item-note">{c.includedNote}</span>
                </div>
                <span className="cost-included">
                  <span className="cost-check">
                    <CheckMark />
                  </span>
                  {c.included}
                </span>
              </li>
            ))}
          </ul>
          <div className="cost-total">
            <span className="cost-total-label">{c.sermaTotalLabel}</span>
            <strong className="cost-total-amt">{c.sermaTotal}</strong>
            <span className="cost-total-note">{c.sermaTotalNote}</span>
            <a href="#plan-partner" className="pill cost-cta" onClick={goToPartner}>
              {c.cta}
            </a>
          </div>
        </article>
      </div>

      <p className="cost-footnote">{c.footnote}</p>
    </div>
  );
}
