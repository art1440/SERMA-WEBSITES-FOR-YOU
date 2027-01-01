"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { service as c } from "@/data/demos/service";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { BeforeAfterSlider } from "../signatures/BeforeAfterSlider";
import { useDemoStill } from "../useDemoStill";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
const TEL = `tel:${c.phone.replace(/\D/g, "")}`;
type Say = { L: (v: L10n) => string };

/** Pick what broke: the tech who comes, the first thing to do, and what it starts at. */
function Broken({ L }: Say) {
  const s = c.services;
  const [at, setAt] = useState(0);
  const item = s.items[at];
  return (
    <section id="broken" className="bl-broken" style={HEAD} aria-labelledby="broken-title">
      <div className="bl-wrap">
        <div className="bl-ask">
          <h2 id="broken-title" className="bl-d bl-h2">
            {L(s.title)}
          </h2>
          <p className="bl-lead">{L(s.lead)}</p>
          <div className="bl-picks" role="group" aria-label={L(s.title)}>
            {s.items.map((x, i) => (
              <button key={x.id} type="button" className="bl-d" aria-pressed={i === at} onClick={() => setAt(i)}>
                {L(x.symptom)}
              </button>
            ))}
          </div>
        </div>
        <div className="bl-answer">
          <div className="bl-techs">
            {s.items.map((x, i) => (
              <img key={x.id} src={x.image.src} srcSet={`${x.image.small} 640w, ${x.image.src} 1120w`} sizes="(min-width: 1000px) 34vw, 92vw" width={1120} height={1400} alt={i === at ? L(x.image.alt) : ""} aria-hidden={i === at ? undefined : true} data-on={i === at} loading="lazy" decoding="async" />
            ))}
          </div>
          <div className="bl-price" aria-live="polite">
            <div key={item.id}>
              <p className="bl-now">{L(item.now)}</p>
              <ul>
                {item.jobs.map((j) => (
                  <li key={j.name.en}>
                    <span>{L(j.name)}</span>
                    <b>{`${L(s.from)} $${j.from.toLocaleString("en-US")}`}</b>
                  </li>
                ))}
              </ul>
            </div>
            <p>{L(s.visit)}</p>
            <BookButton className="bl-btn" intent={`type=${item.id}`}>
              {L(s.book)}
              <span className="sr-only">{`: ${L(item.name)}`}</span>
            </BookButton>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  // The power is out when the page opens. It comes on by itself, unless the visitor gets there first.
  const [flipped, setFlipped] = useState<boolean | null>(null);
  const [back, setBack] = useState(false);
  const lit = flipped ?? (still || back);
  useEffect(() => {
    const t = setTimeout(() => setBack(true), 1700);
    return () => clearTimeout(t);
  }, []);
  const links = [
    ["#broken", c.nav.broken],
    ["#job", c.nav.job],
    ["#promise", c.nav.promise],
    ["#visit", c.nav.visit],
  ] as const;
  const h = c.hero;

  return (
    <div id="top" className="bl" data-power={lit} data-still={still}>
      <header className="bl-nav">
        <div className="bl-wrap">
          <a href="#top" className="bl-mark bl-d" aria-label={L(c.nav.home)}>
            Brightline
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
          <a href={TEL} className="bl-call bl-d">
            {c.phone}
          </a>
        </div>
      </header>

      <section className="bl-hero" data-signature="service" data-state={still || lit ? "rest" : "dark"} aria-labelledby="bl-title">
        <div className="bl-house">
          <img src={h.off.src} srcSet={`${h.off.small} 640w, ${h.off.src} 1600w, ${h.off.large} 2560w`} sizes="(min-width: 900px) 100vw, 180vw" width={1600} height={900} alt={lit ? "" : L(h.off.alt)} loading="eager" fetchPriority="high" decoding="async" />
          <img src={h.on.src} srcSet={`${h.on.small} 640w, ${h.on.src} 1600w, ${h.on.large} 2560w`} sizes="(min-width: 900px) 100vw, 180vw" width={1600} height={900} alt={lit ? L(h.on.alt) : ""} loading="eager" decoding="async" />
        </div>
        <div className="bl-wrap">
          <div>
            <h1 id="bl-title" className="bl-d">
              {L(h.title)}
            </h1>
            <p className="bl-lead">{L(h.intro)}</p>
            <BookButton className="bl-btn">{L(h.cta)}</BookButton>
          </div>
          <div className="bl-switch">
            <button
              type="button"
              role="switch"
              aria-checked={lit}
              aria-label={L(h.switchName)}
              onClick={() => setFlipped(!lit)}
            >
              <i />
            </button>
            <p aria-hidden="true">{L(h.hint)}</p>
          </div>
        </div>
      </section>

      <Broken L={L} />

      <section id="job" className="bl-job" style={HEAD} aria-labelledby="job-title">
        <div className="bl-wrap">
          <h2 id="job-title" className="bl-d bl-h2">
            {L(c.work.title)}
          </h2>
          <div>
            <BeforeAfterSlider
              before={c.work.before}
              after={c.work.after}
              beforeAlt={L(c.work.before.alt)}
              afterAlt={L(c.work.after.alt)}
              beforeLabel={L(c.work.labels.before)}
              afterLabel={L(c.work.labels.after)}
              name={L(c.work.sliderName)}
              valueText={L(c.work.valueText)}
              hint={L(c.work.hint)}
              sizes="(min-width: 1000px) 56vw, 92vw"
              afterY="75%"
            />
            <dl>
              {c.work.facts.map((f) => (
                <div key={f.at.en}>
                  <dt className="bl-d">{L(f.at)}</dt>
                  <dd>{L(f.what)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="promise" className="bl-word" style={HEAD} aria-label={L(c.promise.title)}>
        <div className="bl-wrap">
          {c.promise.lines.map((l) => (
            <p key={l.en} className="bl-d">
              {L(l)}
            </p>
          ))}
        </div>
      </section>

      <section className="bl-said" aria-labelledby="said-title">
        <div className="bl-wrap">
          <h2 id="said-title" className="bl-d">
            {L(c.reviewsTitle)}
          </h2>
          <ul>
            {c.reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="bl-d">{`“${L(r.quote)}”`}</blockquote>
                <p>
                  <b>{r.name}</b> {r.where}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="bl-visit" style={HEAD} aria-labelledby="visit-title">
        <div className="bl-wrap">
          <h2 id="visit-title" className="bl-d">
            {L(c.visit.title)}
          </h2>
          <a href={TEL} className="bl-d bl-big">
            {c.phone}
          </a>
          <div className="bl-visit-foot">
            <div>
              <dl>
                {c.hours.map((x) => (
                  <div key={x.days.en}>
                    <dt>{L(x.days)}</dt>
                    <dd>{L(x.time)}</dd>
                  </div>
                ))}
              </dl>
              <HoursPill hours={c.hours} location={c.address} openClassName="bg-[#0b1f24] text-[#ffc34d]" closedClassName="bg-[#0b1f24] text-white" />
            </div>
            <div>
              <p>{L(c.visit.lead)}</p>
              <p>{`${c.visit.places.slice(0, -1).join(", ")}, ${c.visit.places.at(-1)}.`}</p>
              <BookButton className="bl-btn">{L(h.cta)}</BookButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="bl-foot">
        <div className="bl-wrap">
          <p>{`${c.business}. ${L(c.footer.tagline)}`}</p>
          <DemoCredit>{L(c.footer.credit)}</DemoCredit>
        </div>
      </footer>
    </div>
  );
}
