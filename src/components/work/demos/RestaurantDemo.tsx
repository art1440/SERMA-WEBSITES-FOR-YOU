"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage, useStage } from "@/components/work/motion";
import { restaurant as c, type MenuItem } from "@/data/demos/restaurant";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { useDemoStill } from "../useDemoStill";
import { Sparks } from "./restaurant/Sparks";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
const MINUTES = 9;
type Say = { L: (v: L10n) => string };

const ITEMS = new Map<string, MenuItem>(c.menu.courses.flatMap((x) => x.items).map((i) => [i.id, i]));
const SHOWN = new Set(["ribeye", ...c.menu.pans.map((p) => p.id)]);

/** One steak, three photos from the same spot. The scroll is the clock. */
function Cook({ L }: Say) {
  const still = useDemoStill();
  const ref = useRef<HTMLElement>(null);
  const heat = useRef(0);
  const [tick, setTick] = useState(0);
  useStage(ref, still, (p) => {
    heat.current = p;
    setTick(Math.round(p * MINUTES * 6));
  });
  const secs = still ? MINUTES * 60 : tick * 10;
  const min = secs / 60;
  const beat = still ? -1 : min >= 8.4 ? 1 : min >= 3.6 ? 0 : -1;
  return (
    <section id="top-cook" ref={ref} className="eo-cook" data-signature="restaurant" data-state={still ? "rest" : "cooking"} data-still={still} aria-labelledby="eo-title">
      <div className="eo-stage">
        <div className="eo-steaks">
          {c.hero.stages.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              srcSet={`${s.small} 640w, ${s.src} 1600w, ${s.large} 2560w`}
              sizes="(min-width: 900px) 100vw, 190vw"
              width={s.width}
              height={s.height}
              alt={L(s.alt)}
              loading="eager"
              fetchPriority={i === (still ? 2 : 0) ? "high" : "low"}
              decoding="async"
            />
          ))}
          <Sparks heat={heat} still={still} />
        </div>
        <div className="eo-wrap eo-hero">
          <div className="eo-words" data-beat={beat}>
            <h1 id="eo-title" className="eo-d">
              <span>{L(c.hero.title[0])}</span> <span>{L(c.hero.title[1])}</span>
            </h1>
            {still
              ? null
              : c.hero.beats.map((b, i) => (
                  <p key={b.at} className="eo-d eo-beat" data-on={i === beat} aria-hidden="true">
                    {L(b.title)}
                  </p>
                ))}
          </div>
          <div className="eo-hero-foot">
            <div>
              {still ? null : <p className="eo-lead">{L(c.hero.intro)}</p>}
              <div className="eo-row">
                <BookButton className="eo-btn" intent="table">
                  {L(c.hero.reserve)}
                </BookButton>
                <BookButton className="eo-text" intent="pickup">
                  {L(c.hero.pickup)}
                </BookButton>
              </div>
            </div>
            <p className="eo-clock eo-d" aria-hidden="true">
              <span>
                {`${Math.floor(min)}:${String(secs % 60).padStart(2, "0")}`}
                <small>{L(c.hero.minutes)}</small>
              </span>
              <span>
                {`${Math.round(38 + (130 - 38) * (min / MINUTES))}°`}
                <small>{L(c.hero.inside)}</small>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four photos of the same cut. Choosing a doneness slides the probe and changes the meat. */
function Doneness({ L }: Say) {
  const d = c.doneness;
  const [at, setAt] = useState(1);
  const level = d.levels[at];
  return (
    <section id="ribeye" className="eo-done" style={HEAD} aria-labelledby="done-title">
      <div className="eo-cuts">
        {d.levels.map((l, i) => (
          <img key={l.id} src={l.image.src} srcSet={`${l.image.small} 640w, ${l.image.src} 1600w`} sizes="(min-width: 1000px) 62vw, 100vw" width={1600} height={1067} alt={i === at ? L(l.image.alt) : ""} aria-hidden={i === at ? undefined : true} data-on={i <= at} loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="eo-done-text">
        <h2 id="done-title" className="eo-d eo-h2">
          {L(d.title)}
        </h2>
        <div className="eo-levels" role="group" aria-label={L(d.label)}>
          {d.levels.map((l, i) => (
            <button key={l.id} type="button" className="eo-d" aria-pressed={i === at} onClick={() => setAt(i)}>
              {L(l.name)}
            </button>
          ))}
        </div>
        <div className="eo-probe" style={{ "--t": (level.temp - 110) / 60 } as CSSProperties}>
          <i aria-hidden="true" />
          <p aria-live="polite">
            <strong className="eo-d">{`${level.temp}°F`}</strong>
            <span>{L(level.say)}</span>
          </p>
        </div>
        <div className="eo-buy">
          <div>
            <h3 className="eo-d">{L(d.dish)}</h3>
            <p>{L(d.detail)}</p>
          </div>
          <p className="eo-d">{`$${d.price}`}</p>
          <BookButton className="eo-btn" intent={`dish=ribeye&cook=${level.id}`}>
            {L(d.order)}
          </BookButton>
        </div>
      </div>
    </section>
  );
}

export function RestaurantDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > window.innerHeight * 1.2);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["#ribeye", c.nav.cook],
    ["#menu", c.nav.menu],
    ["#room", c.nav.room],
    ["#visit", c.nav.visit],
  ] as const;

  return (
    <div id="top" className="eo">
      <header className="eo-nav" data-solid={scrolled}>
        <div className="eo-wrap">
          <a href="#top" className="eo-mark eo-d" aria-label={L(c.nav.home)}>
            Ember &amp; Oak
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
          <BookButton className="eo-btn" intent="table">
            {L(c.nav.reserve)}
          </BookButton>
        </div>
      </header>

      <Cook L={L} />
      <Doneness L={L} />

      <section id="menu" className="eo-menu" style={HEAD} aria-labelledby="menu-title">
        <div className="eo-wrap">
          <h2 id="menu-title" className="eo-d eo-h2">
            {L(c.menu.title)}
          </h2>
          <ul className="eo-pans" data-still={still}>
            {c.menu.pans.map((p) => {
              const item = ITEMS.get(p.id);
              if (!item) return null;
              return (
                <li key={p.id}>
                  <BookButton intent={`dish=${p.id}`}>
                    <span className="eo-pan">
                      <img src={p.image.src} srcSet={`${p.image.small} 640w, ${p.image.src} 1000w`} sizes="(min-width: 1000px) 46vw, 88vw" width={1000} height={1000} alt={L(p.image.alt)} loading="lazy" decoding="async" />
                    </span>
                    <span className="eo-pan-name eo-d">{L(item.name)}</span>
                    <span className="eo-pan-price eo-d">{`$${item.price}`}</span>
                    <span className="eo-pan-note">{L(item.detail)}</span>
                  </BookButton>
                </li>
              );
            })}
          </ul>
          <h3 className="eo-d eo-also">{L(c.menu.also)}</h3>
          <ul className="eo-list">
            {c.menu.courses
              .filter((x) => x.id !== "catering")
              .flatMap((x) => x.items)
              .filter((i) => !SHOWN.has(i.id))
              .map((i) => (
                <li key={i.id}>
                  <BookButton intent={`dish=${i.id}`}>
                    <span className="eo-d">{L(i.name)}</span>
                    <span className="eo-d">{`$${i.price}`}</span>
                    <span>{L(i.detail)}</span>
                  </BookButton>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="eo-fire" aria-labelledby="fire-title">
        <RevealImage image={c.fire.image} alt={L(c.fire.image.alt)} sizes="(min-width: 1000px) 44vw, 100vw" fill from="bottom" parallax={5} className="eo-fire-pic" />
        <div>
          <h2 id="fire-title" className="eo-d eo-h2">
            {L(c.fire.title)}
          </h2>
          {c.fire.body.map((b) => (
            <p key={b.en}>{L(b)}</p>
          ))}
        </div>
      </section>

      <section id="room" className="eo-room" style={HEAD} aria-labelledby="room-title">
        <div className="eo-room-pic" data-still={still}>
          <img src={c.room.image.src} srcSet={`${c.room.image.small} 640w, ${c.room.image.src} 1600w`} sizes="100vw" width={1600} height={900} alt={L(c.room.image.alt)} loading="lazy" decoding="async" />
        </div>
        <div className="eo-wrap">
          <h2 id="room-title" className="eo-d eo-h2">
            {L(c.room.title)}
          </h2>
          <div>
            <p className="eo-lead">{L(c.room.body)}</p>
            <dl>
              {c.room.facts.map((f) => (
                <div key={f.label.en}>
                  <dt>{L(f.label)}</dt>
                  <dd className="eo-d">{L(f.value)}</dd>
                </div>
              ))}
            </dl>
            <BookButton className="eo-btn" intent="room">
              {L(c.room.cta)}
            </BookButton>
          </div>
        </div>
      </section>

      <section className="eo-said" aria-labelledby="said-title">
        <div className="eo-wrap">
          <h2 id="said-title" className="eo-d">
            {L(c.reviewsTitle)}
          </h2>
          <ul>
            {c.reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="eo-d">{`“${L(r.quote)}”`}</blockquote>
                <p>
                  <b>{r.name}</b> {L(r.ordered)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="eo-visit" style={HEAD} aria-labelledby="visit-title">
        <div className="eo-wrap">
          <h2 id="visit-title" className="eo-d">
            {L(c.visit.title)}
          </h2>
          <div className="eo-visit-foot">
            <dl>
              {c.hours.map((h) => (
                <div key={h.days.en}>
                  <dt>{L(h.days)}</dt>
                  <dd className="eo-d">{L(h.time)}</dd>
                </div>
              ))}
            </dl>
            <div>
              <HoursPill hours={c.hours} location={c.address} openClassName="bg-[#120b09] text-[#ffb35c]" closedClassName="bg-[#120b09] text-white" />
              <p>{L(c.visit.closed)}</p>
              <div className="eo-row">
                <BookButton className="eo-btn" intent="table">
                  {L(c.hero.reserve)}
                </BookButton>
                <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="eo-text">
                  {c.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="eo-foot">
        <div className="eo-wrap">
          <p>{`${c.business}. ${L(c.footer.tagline)}`}</p>
          <DemoCredit>{L(c.footer.credit)}</DemoCredit>
        </div>
      </footer>
    </div>
  );
}
