"use client";

import { ChevronDown } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { GALLERY } from "@/components/preview/galleryCopy";
import { useLanguage } from "@/context/LanguageContext";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Homepage FAQ: five owner objections, one accordion item open at a time.
 * Keyboard: ArrowUp/Down, Home, End. Reduced motion opens and closes instantly.
 */
export function GalleryFaq() {
  const { locale } = useLanguage();
  const c = GALLERY[locale];
  const reduce = useReducedMotionSafe();
  const baseId = useId();
  const [open, setOpen] = useState<string | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const items = c.faq;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    let next: number | null = null;
    if (e.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    buttons.current[next]?.focus();
  };

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }).replace(/</g, "\\u003c");

  const headingId = `${baseId}-title`;

  return (
    <section id="faq" className="faq" aria-labelledby={headingId}>
      <div className="wrap faq-wrap">
        <p className="eyebrow">{c.faqEyebrow}</p>
        <h2 id={headingId} className="h2" style={{ marginTop: 10 }}>
          {c.faqTitle}
        </h2>
        <p className="lead" style={{ marginTop: 14 }}>
          {c.faqLead}
        </p>
        <ul className="faq-list">
          {items.map((item, i) => {
            const isOpen = open === item.id;
            const buttonId = `${baseId}-q-${item.id}`;
            const panelId = `${baseId}-a-${item.id}`;
            return (
              <li key={item.id} className={`faq-item${isOpen ? " open" : ""}`}>
                <h3>
                  <button
                    ref={(el) => {
                      buttons.current[i] = el;
                    }}
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-chev" aria-hidden="true">
                      <ChevronDown size={18} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`faq-panel${isOpen ? " open" : ""}${reduce ? " still" : ""}`}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </section>
  );
}
