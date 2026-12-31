"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import { DEMOS } from "@/data/demos";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { exampleHref, to } from "@/lib/site/routes";

/** One example site. The whole page scrolls past inside the frame while you point at it. */
export function WorkCard({ id, locale, sizes }: { id: (typeof DEMOS)[number]["id"]; locale: Locale; sizes: string }) {
  const d = DEMOS.find((x) => x.id === id)!;
  const s = d.shots[locale];
  return (
    <a href={asset(exampleHref(locale, d.id))} className="work-card">
      <span className="work-shot">
        <img src={s.small} srcSet={`${s.small} 640w, ${s.full} 1280w`} sizes={sizes} width={s.width} height={s.height} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="work-meta">
        <strong>{d.business}</strong>
        <span>{d.tag[locale]}</span>
        <span className="work-tag">{UI.example[locale]}</span>
      </span>
      <span className="sr">{HOME.work.open[locale]}</span>
    </a>
  );
}

/** Example sites in a native scroll-snap row: swipe, wheel, arrow keys or the two buttons. */
export function Work({ locale }: { locale: Locale }) {
  const c = HOME.work;
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const read = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
    };
    read();
    el.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      el.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section className="work on-ink sec" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="sec-head split">
          <h2 id="work-title" className="d2" data-reveal="rise">
            {c.title[locale]}
          </h2>
          <p className="lead">{c.lead[locale]}</p>
        </div>
      </div>
      <ul className="work-track" ref={track} tabIndex={0} aria-label={c.all[locale]}>
        {DEMOS.map((d) => (
          <li key={d.id}>
            <WorkCard id={d.id} locale={locale} sizes="(min-width: 900px) 44rem, 84vw" />
          </li>
        ))}
      </ul>
      <div className="wrap work-foot">
        <Link className="link" href={to(locale, "/work")}>
          {c.all[locale]}
        </Link>
        <p>
          <button type="button" className="work-btn" disabled={edge.start} onClick={() => move(-1)} aria-label={c.prev[locale]}>
            <ChevronLeft aria-hidden="true" size={24} strokeWidth={1.5} />
          </button>
          <button type="button" className="work-btn" disabled={edge.end} onClick={() => move(1)} aria-label={c.next[locale]}>
            <ChevronRight aria-hidden="true" size={24} strokeWidth={1.5} />
          </button>
        </p>
      </div>
    </section>
  );
}
