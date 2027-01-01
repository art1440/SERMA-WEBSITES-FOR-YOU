"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage } from "@/components/work/motion";
import { salon as c } from "@/data/demos/salon";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { useDemoStill } from "../useDemoStill";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
const SHADES = c.hero.shades;
const SIZES = "(min-width: 900px) 50vw, 100vw";
/** What the page does alone, once, to show it can: copper, plum, back to honey. */
const TOUR = [1, 5, 0];

/** The one on top, the one it covers, and where the colour starts from (the button that was pressed). */
type Worn = { now: number; was: number; x: number; y: number };

export function SalonDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const [worn, setWorn] = useState<Worn>({ now: 0, was: 0, x: 20, y: 70 });
  const [touched, setTouched] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const picks = useRef<HTMLDivElement>(null);

  const wear = (i: number) => {
    const box = hero.current?.getBoundingClientRect();
    const b = picks.current?.children[i]?.getBoundingClientRect();
    setWorn((w) => (w.now === i ? w : { now: i, was: w.now, x: box && b ? ((b.left + 24 - box.left) / box.width) * 100 : 20, y: box && b ? ((b.top + b.height / 2 - box.top) / box.height) * 100 : 70 }));
  };

  useEffect(() => {
    if (still || touched) return;
    const all = TOUR.map((i, k) => setTimeout(() => window.scrollY < 300 && wear(i), 2200 + k * 2300));
    return () => all.forEach(clearTimeout);
  }, [still, touched]);

  // The other five photos, once the page itself is done, so a colour never arrives late.
  useEffect(() => {
    const load = () =>
      SHADES.slice(1).forEach((s) => {
        const img = new Image();
        img.sizes = SIZES;
        img.srcset = `${s.image.small} 640w, ${s.image.src} 1440w`;
      });
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);

  const on = SHADES[worn.now];
  const was = SHADES[worn.was];
  const links = [
    ["#prices", c.nav.menu],
    ["#studio", c.nav.studio],
    ["#visit", c.nav.visit],
  ] as const;

  return (
    <div id="top" className="ml" style={{ "--shade": on.bg, "--on-shade": on.ink } as CSSProperties}>
      <header className="ml-nav">
        <div className="ml-wrap">
          <a href="#top" className="ml-mark ml-d" aria-label={L(c.nav.home)}>
            Maison Lumière
          </a>
          <nav aria-label={L(c.nav.primary)}>
            <ul>
              {links.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{L(label)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <BookButton className="ml-btn">{L(c.nav.book)}</BookButton>
        </div>
      </header>

      <section ref={hero} className="ml-hero" data-signature="salon" data-state="rest" data-still={still} style={{ "--x": `${worn.x}%`, "--y": `${worn.y}%`, backgroundColor: was.bg } as CSSProperties} aria-labelledby="ml-title">
        <i key={`flood-${on.id}-${was.id}`} className="ml-flood" aria-hidden="true" />
        <div className="ml-hair">
          <img src={was.image.src} srcSet={`${was.image.small} 640w, ${was.image.src} 1440w`} sizes={SIZES} width={1440} height={1800} alt="" loading="eager" fetchPriority="high" decoding="async" />
          <img key={`hair-${on.id}-${was.id}`} className="ml-dye" src={on.image.src} srcSet={`${on.image.small} 640w, ${on.image.src} 1440w`} sizes={SIZES} width={1440} height={1800} alt={L(on.image.alt)} loading="eager" decoding="async" />
        </div>
        <div className="ml-try">
          <h1 id="ml-title" className="ml-d">
            {L(c.hero.title)}
          </h1>
          <div ref={picks} className="ml-shades" role="group" aria-label={L(c.hero.label)}>
            {SHADES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className="ml-d"
                aria-pressed={i === worn.now}
                onClick={() => {
                  setTouched(true);
                  wear(i);
                }}
              >
                <i style={{ backgroundColor: s.bg }} aria-hidden="true" />
                {L(s.name)}
              </button>
            ))}
          </div>
          <div className="ml-note" aria-live={touched ? "polite" : "off"}>
            <p>{L(on.note)}</p>
            <p>{L(on.how)}</p>
            <BookButton className="ml-btn" intent={`service=${encodeURIComponent(on.service)}`}>
              {L(c.hero.cta)}
              <span className="sr-only">{`: ${L(on.name)}`}</span>
            </BookButton>
          </div>
        </div>
      </section>

      <section id="prices" className="ml-prices" style={HEAD} aria-labelledby="prices-title">
        <div className="ml-wrap">
          <h2 id="prices-title" className="ml-d">
            {L(c.services.title)}
          </h2>
          <ul>
            {c.services.items.map((s) => (
              <li key={s.name.en}>
                <BookButton intent={`service=${encodeURIComponent(s.name.en)}`}>
                  <span className="ml-d">{L(s.name)}</span>
                  <span className="ml-d">
                    {s.from ? <small>{L(c.services.from)}</small> : null}
                    {s.amount ? `$${s.amount}` : L(c.services.consult)}
                  </span>
                  <span>{`${L(s.detail)} ${L(s.time)}.`}</span>
                </BookButton>
              </li>
            ))}
          </ul>
          <p>{L(c.services.note)}</p>
        </div>
      </section>

      <section className="ml-formula" aria-labelledby="formula-title">
        <RevealImage image={c.formula.image} alt={L(c.formula.image.alt)} sizes="(min-width: 900px) 50vw, 100vw" fill from="top" parallax={5} className="ml-formula-pic" />
        <div>
          <h2 id="formula-title" className="ml-d ml-h2">
            {L(c.formula.title)}
          </h2>
          <p className="ml-lead">{L(c.formula.body)}</p>
        </div>
      </section>

      <section className="ml-looks" aria-label={L(c.looksLabel)}>
        <div className="ml-wrap">
          {c.looks.map((l, i) => (
            <figure key={l.line.en}>
              <RevealImage image={l.image} alt={L(l.image.alt)} sizes="(min-width: 900px) 44vw, 92vw" fill from={i ? "right" : "left"} parallax={4} className="ml-look-pic" />
              <figcaption className="ml-d">{L(l.line)}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="studio" className="ml-studio" style={HEAD} aria-labelledby="studio-title">
        <RevealImage image={c.studio.image} alt={L(c.studio.image.alt)} sizes="100vw" fill from="bottom" parallax={5} className="ml-studio-pic" />
        <div className="ml-wrap">
          <h2 id="studio-title" className="ml-d ml-h2">
            {L(c.studio.title)}
          </h2>
          <p className="ml-lead">{L(c.studio.body)}</p>
        </div>
        <div className="ml-wrap">
          <h3 className="sr-only">{L(c.reviewsTitle)}</h3>
          <ul>
            {c.reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="ml-d">{`“${L(r.quote)}”`}</blockquote>
                <p>{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="ml-visit" style={HEAD} aria-labelledby="visit-title">
        <div className="ml-wrap">
          <h2 id="visit-title" className="ml-d">
            {L(c.visit.title)}
          </h2>
          <div className="ml-visit-foot">
            <div>
              <p className="ml-lead">{L(c.visit.body)}</p>
              <div className="ml-row">
                <BookButton className="ml-btn">{L(c.visit.cta)}</BookButton>
                <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="ml-text">
                  {c.phone}
                </a>
              </div>
            </div>
            <div>
              <dl>
                {c.hours.map((h) => (
                  <div key={h.days.en}>
                    <dt>{L(h.days)}</dt>
                    <dd>{L(h.time)}</dd>
                  </div>
                ))}
              </dl>
              <HoursPill hours={c.hours} location={c.address} openClassName="bg-[#1c1413] text-[#f6eeea]" closedClassName="bg-[#1c1413] text-white" />
              <p>{L(c.visit.closed)}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="ml-foot">
        <div className="ml-wrap">
          <p>{`${c.business}. ${L(c.footer.tagline)}`}</p>
          <DemoCredit>{L(c.footer.credit)}</DemoCredit>
        </div>
      </footer>
    </div>
  );
}
