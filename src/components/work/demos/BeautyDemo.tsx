"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage } from "@/components/work/motion";
import { beauty as c } from "@/data/demos/beauty";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { BeforeAfterSlider } from "../signatures/BeforeAfterSlider";
import { useDemoStill } from "../useDemoStill";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
type Say = { L: (v: L10n) => string };

/** Two halves of one velvet curtain. The CSS gathers them open (hero) or draws them shut (visit). */
function Curtain() {
  const v = c.hero.curtain;
  return (
    <div className="vr-curtain" aria-hidden="true">
      {[0, 1].map((i) => (
        <span key={i}>
          <img src={v.src} srcSet={`${v.small} 640w, ${v.src} 1600w, ${v.large} 2560w`} sizes="(min-width: 900px) 100vw, 180vw" width={1600} height={900} alt="" loading="eager" decoding="async" />
        </span>
      ))}
    </div>
  );
}

/** One eye, three photos from the same spot. Lashes grow from the inner corner out. */
function Lashes({ L }: Say) {
  const s = c.lashes;
  const [at, setAt] = useState(1);
  const level = s.levels[at];
  return (
    <section id="lashes" className="vr-lashes" style={HEAD} aria-labelledby="lash-title">
      <div className="vr-eyes">
        {s.levels.map((l, i) => (
          <img key={l.id} src={l.image.src} srcSet={`${l.image.small} 640w, ${l.image.src} 1600w`} sizes="(min-width: 900px) 100vw, 150vw" width={1600} height={1062} alt={i === at ? L(l.image.alt) : ""} aria-hidden={i === at ? undefined : true} data-on={i <= at} loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="vr-wrap">
        <div>
          <h2 id="lash-title" className="vr-d vr-h2">
            {L(s.title)}
          </h2>
          <div className="vr-levels" role="group" aria-label={L(s.label)}>
            {s.levels.map((l, i) => (
              <button key={l.id} type="button" className="vr-d" aria-pressed={i === at} onClick={() => setAt(i)}>
                {L(l.name)}
              </button>
            ))}
          </div>
          <div className="vr-say" aria-live="polite">
            <p>{L(level.say)}</p>
            {level.price ? <p className="vr-d">{`$${level.price}`}</p> : null}
          </div>
          <BookButton className="vr-btn" intent={`service=${level.price ? "Lash extensions" : "Signature facial"}`}>
            {L(level.price ? s.cta : c.hero.cta)}
          </BookButton>
        </div>
      </div>
    </section>
  );
}

export function BeautyDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const links = [
    ["#lashes", c.nav.lashes],
    ["#brows", c.nav.brows],
    ["#treatments", c.nav.prices],
    ["#visit", c.nav.visit],
  ] as const;
  const room = c.hero.room;
  const t = c.treatments;

  return (
    <div id="top" className="vr" data-still={still}>
      <header className="vr-nav">
        <div className="vr-wrap">
          <a href="#top" className="vr-mark vr-d" aria-label={L(c.nav.home)}>
            Velvet Room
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
          <BookButton className="vr-btn">{L(c.nav.book)}</BookButton>
        </div>
      </header>

      <section className="vr-hero" data-signature="beauty" data-state="rest" aria-labelledby="vr-title">
        <img className="vr-room" src={room.src} srcSet={`${room.small} 640w, ${room.src} 1600w`} sizes="(min-width: 900px) 100vw, 180vw" width={1600} height={900} alt={L(room.alt)} loading="eager" fetchPriority="high" decoding="async" />
        <Curtain />
        <div className="vr-wrap">
          <h1 id="vr-title" className="vr-d">
            {L(c.hero.title)}
          </h1>
          <div>
            <p className="vr-lead">{L(c.hero.intro)}</p>
            <BookButton className="vr-btn">{L(c.hero.cta)}</BookButton>
          </div>
        </div>
      </section>

      <Lashes L={L} />

      <section id="brows" className="vr-brows" style={HEAD} aria-labelledby="brow-title">
        <div className="vr-wrap">
          <div>
            <h2 id="brow-title" className="vr-d vr-h2">
              {L(c.brows.title)}
            </h2>
            <p className="vr-lead">{L(c.brows.body)}</p>
          </div>
          <BeforeAfterSlider
            before={c.brows.before}
            after={c.brows.after}
            beforeAlt={L(c.brows.before.alt)}
            afterAlt={L(c.brows.after.alt)}
            beforeLabel={L(c.brows.labels.before)}
            afterLabel={L(c.brows.labels.after)}
            name={L(c.brows.sliderName)}
            valueText={L(c.brows.valueText)}
            hint={L(c.brows.hint)}
            sizes="(min-width: 1000px) 60vw, 92vw"
          />
        </div>
      </section>

      <section className="vr-face" aria-labelledby="face-title">
        <RevealImage image={c.face.image} alt={L(c.face.image.alt)} sizes="(min-width: 900px) 50vw, 100vw" fill from="bottom" parallax={5} className="vr-face-pic" />
        <div>
          <h2 id="face-title" className="vr-d vr-h2">
            {L(c.face.title)}
          </h2>
          <p className="vr-lead">{L(c.face.body)}</p>
        </div>
      </section>

      <section id="treatments" className="vr-menu" style={HEAD} aria-labelledby="menu-title">
        <div className="vr-wrap">
          <h2 id="menu-title" className="vr-d">
            {L(t.title)}
          </h2>
          <ul>
            {t.items.map((x) => (
              <li key={x.name.en}>
                <BookButton intent={`service=${encodeURIComponent(x.name.en)}`}>
                  <span className="vr-d">{L(x.name)}</span>
                  <span className="vr-d">{`$${x.amount}`}</span>
                  <span>{`${L(x.detail)} ${x.minutes} ${L(t.minutes)}.`}</span>
                  <span>{L(x.after)}</span>
                </BookButton>
              </li>
            ))}
          </ul>
        </div>
        <div className="vr-wrap vr-tray">
          <RevealImage image={t.tray} alt={L(t.tray.alt)} sizes="(min-width: 900px) 60vw, 92vw" fill from="left" parallax={4} className="vr-tray-pic" />
          <p className="vr-d">{L(t.patch)}</p>
        </div>
      </section>

      <section className="vr-said" aria-labelledby="said-title">
        <div className="vr-wrap">
          <h2 id="said-title" className="sr-only">
            {L(c.reviewsTitle)}
          </h2>
          <ul>
            {c.reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="vr-d">{`“${L(r.quote)}”`}</blockquote>
                <p>{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="vr-visit" style={HEAD} aria-labelledby="visit-title">
        <img className="vr-room" src={room.src} srcSet={`${room.small} 640w, ${room.src} 1600w`} sizes="(min-width: 900px) 100vw, 180vw" width={1600} height={900} alt="" loading="lazy" decoding="async" />
        <Curtain />
        <div className="vr-wrap">
          <h2 id="visit-title" className="vr-d">
            {L(c.visit.title)}
          </h2>
          <div className="vr-visit-foot">
            <div>
              <p className="vr-lead">{L(c.visit.body)}</p>
              <div className="vr-row">
                <BookButton className="vr-btn">{L(c.visit.cta)}</BookButton>
                <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="vr-text">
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
              <HoursPill hours={c.hours} location={c.address} openClassName="bg-[#efcdb4] text-[#0c2119]" closedClassName="bg-[#06110d] text-white" />
            </div>
          </div>
        </div>
      </section>

      <footer className="vr-foot">
        <div className="vr-wrap">
          <p>{`${c.business}. ${L(c.footer.tagline)}`}</p>
          <DemoCredit>{L(c.footer.credit)}</DemoCredit>
        </div>
      </footer>
    </div>
  );
}
