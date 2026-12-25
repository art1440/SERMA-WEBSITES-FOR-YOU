"use client";

import { GALLERY } from "@/components/preview/galleryCopy";
import { useLanguage } from "@/context/LanguageContext";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useRef, type MouseEvent } from "react";

function CheckMark() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.4 2.9 2.9 6.1-6.6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Document Y that ignores temporary transforms such as the plan cards' entrance rise. */
function layoutTop(el: HTMLElement) {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

function visualTop(el: HTMLElement) {
  return el.getBoundingClientRect().top + window.scrollY;
}

/** True once the plan card's entrance rise has finished, or when that motion is skipped. */
function riseSettled(plan: HTMLElement) {
  const cell = plan.closest(".plan-cell");
  if (!(cell instanceof HTMLElement)) return true;
  const style = getComputedStyle(cell);
  if (Number(style.opacity) < 0.99) return false;
  const transform = style.transform;
  if (!transform || transform === "none") return true;
  const matrix = transform.match(/matrix\(([^)]+)\)/);
  if (!matrix) return false;
  const ty = Number(matrix[1].split(",")[5] ?? 0);
  return Math.abs(ty) < 0.5;
}

function alignPartner(behavior: ScrollBehavior, mode: "layout" | "visual") {
  const plan = document.getElementById("plan-partner");
  if (!plan) return;
  const nav = document.querySelector(".nav");
  const navH = nav?.getBoundingClientRect().height ?? 52;
  const flag = plan.querySelector(".flag");
  const flagLift = flag ? Math.max(0, plan.getBoundingClientRect().top - flag.getBoundingClientRect().top) : 16;
  // Layout mode ignores the entrance rise. Visual mode uses the resting lift on the featured card.
  const planY = mode === "visual" ? visualTop(plan) : layoutTop(plan);
  const top = planY - navH - flagLift - 20;
  window.scrollTo({ top: Math.max(0, top), behavior });
}

/** Side-by-side 2026 market costs vs. Serma, sitting directly above the three pricing cards. */
export function CostCompare() {
  const { locale } = useLanguage();
  const c = GALLERY[locale].costCompare;
  const reduce = useReducedMotionSafe();
  const settleTimer = useRef<number | null>(null);

  const clearSettle = () => {
    if (settleTimer.current == null) return;
    window.clearTimeout(settleTimer.current);
    settleTimer.current = null;
  };

  useEffect(() => () => clearSettle(), []);

  const goToPartner = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    clearSettle();
    alignPartner(reduce ? "auto" : "smooth", "layout");
    if (reduce) return;

    const stop = () => {
      clearSettle();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", onKey);
    };
    const onKey = (ev: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(ev.key)) stop();
    };

    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchmove", stop, { passive: true });
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", onKey);

    // Wait until the entrance rise finishes, then land on the resting card position.
    const started = performance.now();
    const settle = () => {
      const plan = document.getElementById("plan-partner");
      if (plan && (riseSettled(plan) || performance.now() - started > 2200)) {
        settleTimer.current = null;
        window.removeEventListener("wheel", stop);
        window.removeEventListener("touchmove", stop);
        window.removeEventListener("pointerdown", stop);
        window.removeEventListener("keydown", onKey);
        alignPartner("auto", "visual");
        return;
      }
      settleTimer.current = window.setTimeout(settle, 50);
    };
    settleTimer.current = window.setTimeout(settle, 50);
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
              <li key={item.num}>
                <span className="cost-num" aria-hidden="true">
                  {item.num}
                </span>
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
              <li key={item.num}>
                <span className="cost-num cost-num-on" aria-hidden="true">
                  <CheckMark />
                  <span className="cost-num-label">{item.num}</span>
                </span>
                <div className="cost-item-copy">
                  <strong>{item.name}</strong>
                  <span className="cost-item-note">{item.benefit}</span>
                </div>
                <span className="cost-value">
                  <s className="cost-market">{item.price}</s>
                  <span className="cost-included">{c.included}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="cost-total">
            <span className="cost-total-label">{c.sermaTotalLabel}</span>
            <span className="cost-value-anchor">
              <span>{c.valueLabel}</span>
              <s>{c.separateTotal}</s>
            </span>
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
