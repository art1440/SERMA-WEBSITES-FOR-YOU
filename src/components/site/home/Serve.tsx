"use client";

import Link from "next/link";
import { useState } from "react";
import { HOME } from "@/content/site/home";
import { INDUSTRIES } from "@/content/site/industries";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { Picture } from "../Picture";

/** Large type index of the trades. Pointing at a row wipes its picture into the frame. */
export function Serve({ locale }: { locale: Locale }) {
  const [at, setAt] = useState(0);
  const [prev, setPrev] = useState(0);
  const show = (i: number) => {
    if (i === at) return;
    setPrev(at);
    setAt(i);
  };
  return (
    <section className="serve sec" aria-labelledby="serve-title">
      <div className="wrap">
        <div className="sec-head">
          <h2 id="serve-title" className="d2" data-reveal="rise">
            {HOME.serve.title[locale]}
          </h2>
        </div>
        <div className="serve-grid">
          <ul className="serve-list">
            {INDUSTRIES.map((n, i) => (
              <li key={n.slug} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={to(locale, `/who-we-serve/${n.slug}`)}
                  className={i === at ? "is-now" : undefined}
                  onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
                  onFocus={() => show(i)}
                >
                  <Picture pic={n.picture} locale={locale} sizes="6.5rem" className="serve-thumb" decorative />
                  <span className="serve-name">{n.name[locale]}</span>
                  <span className="serve-line">{n.line[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="serve-pic" aria-hidden="true">
            {INDUSTRIES.map((n, i) => (
              <div key={n.slug} className={i === at ? "is-now" : i === prev ? "is-prev" : undefined}>
                <Picture pic={n.picture} locale={locale} sizes="(min-width: 1000px) 40vw, 1px" decorative />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
