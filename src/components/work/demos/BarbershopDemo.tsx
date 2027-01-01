"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage, waveDelay } from "@/components/work/motion";
import { barbershop as c } from "@/data/demos/barbershop";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { useDemoStill } from "../useDemoStill";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
const CUT = "(min-width: 1480px) 340px, (min-width: 1000px) 23vw, (min-width: 700px) 46vw, 82vw";

/**
 * Ironside Barber Co. The page opens the way the shop does: dark, then the lamp at the back, one mirror,
 * the next, and the whole room. The switch turns it off and on again. Styles: src/styles/demos/barbershop.css.
 */
function Room({ L }: { L: (v: L10n) => string }) {
  const still = useDemoStill();
  const [on, setOn] = useState(true);
  const [open, setOpen] = useState(false);
  const { image } = c.hero;
  const pic = {
    src: image.src,
    srcSet: `${image.small} 640w, ${image.src} ${image.width}w`,
    sizes: "(min-width: 1000px) 54vw, 100vw",
    width: image.width,
    height: image.height,
    decoding: "async" as const,
  };
  return (
    <div className="ib-room" data-signature="barbershop" data-state={still || open ? "rest" : "opening"} data-lights={on ? "on" : "off"} data-still={still}>
      <div className="ib-room-clip">
        <div className="ib-room-push">
          <img {...pic} alt={L(image.alt)} loading="eager" fetchPriority="high" />
          <div className="ib-dark" aria-hidden="true" onAnimationEnd={() => setOpen(true)} />
          {[0, 1, 2].map((i) => (
            <img key={i} {...pic} className="ib-light" alt="" aria-hidden="true" />
          ))}
        </div>
      </div>
      <button type="button" className="ib-switch" role="switch" aria-checked={on} onClick={() => setOn((v) => !v)}>
        <i aria-hidden="true" />
        {L(c.hero.lights)}
      </button>
    </div>
  );
}

export function BarbershopDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const price = (id: string) => c.services.items.find((s) => s.id === id)?.price;
  const links = [
    ["#cuts", c.nav.cuts],
    ["#prices", c.nav.prices],
    ["#barbers", c.nav.barbers],
    ["#visit", c.nav.visit],
  ] as const;

  return (
    <div id="top" className="ib">
      <header className="ib-nav">
        <div className="ib-wrap">
          <a href="#top" className="ib-mark" aria-label={L(c.nav.home)}>
            Ironside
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
          <BookButton className="ib-btn">{L(c.nav.book)}</BookButton>
        </div>
      </header>

      <section className="ib-hero" aria-labelledby="ib-title">
        <Room L={L} />
        <div className="ib-hero-type">
          <h1 id="ib-title" className="ib-d">
            <span>{L(c.hero.lines[0])}</span> <span>{L(c.hero.lines[1])}</span>
          </h1>
        </div>
        <div className="ib-hero-foot">
          <p>{L(c.hero.intro)}</p>
          <div className="ib-hero-cta">
            <BookButton className="ib-btn">{L(c.hero.cta)}</BookButton>
            <a href="#prices" className="ib-text">
              {L(c.hero.prices)}
            </a>
          </div>
          <HoursPill hours={c.hours} location={c.address} className="ib-pill" openClassName="bg-[#FFD59A] text-[#14110F]" closedClassName="bg-[#F3EBDE]/15 text-[#F3EBDE]" />
        </div>
      </section>

      <section id="cuts" className="ib-sec ib-wrap" style={HEAD} aria-labelledby="cuts-title">
        <div className="ib-head">
          <h2 id="cuts-title" className="ib-d ib-h2">
            {L(c.cuts.title)}
          </h2>
          <p className="ib-lead">{L(c.cuts.lead)}</p>
        </div>
        <ul className="ib-cuts">
          {c.cuts.items.map((cut, i) => (
            <li key={cut.image.src} className="group">
              {/* The reveal runs up the head, the way the clipper does. */}
              <RevealImage image={cut.image} alt={L(cut.image.alt)} sizes={CUT} fill from="bottom" parallax={0} zoom={1.08} delay={waveDelay(i, 4, 0.3)} className="ib-cut-pic" imgClassName="demo-zoom" />
              <div className="ib-cut-top">
                <h3 className="ib-d">{L(cut.name)}</h3>
                <p className="ib-d">{`$${price(cut.service)}`}</p>
              </div>
              <p>{L(cut.ask)}</p>
              <BookButton intent={`service=${cut.service}`} className="ib-text">
                {L(c.cuts.book)}
                <span className="sr-only">{`: ${L(cut.name)}`}</span>
              </BookButton>
            </li>
          ))}
        </ul>
      </section>

      <section id="prices" className="ib-sec ib-board" style={HEAD} aria-labelledby="prices-title">
        <div className="ib-wrap">
          <div className="ib-board-head">
            <h2 id="prices-title" className="ib-d ib-h2">
              {L(c.services.title)}
            </h2>
            <p className="ib-lead mt-6">{L(c.services.lead)}</p>
          </div>
          <div className="mt-10 lg:mt-0">
            <ul>
              {c.services.items.map((s) => (
                <li key={s.id}>
                  <BookButton intent={`service=${s.id}`} className="ib-row">
                    <span className="ib-d">{L(s.name)}</span>
                    <span className="ib-d ib-price">{`$${s.price}`}</span>
                    <small>{L(s.detail)}</small>
                    <em>{`${s.minutes} ${L(c.services.minutes)}`}</em>
                  </BookButton>
                </li>
              ))}
            </ul>
            <p className="ib-note">{L(c.services.note)}</p>
          </div>
        </div>
      </section>

      <section className="ib-sec ib-wrap ib-chair" aria-labelledby="chair-title">
        <div className="ib-chair-pics">
          <RevealImage image={c.chair.images[0]} alt={L(c.chair.images[0].alt)} sizes="(min-width: 1000px) 32vw, 58vw" fill from="bottom" parallax={4} />
          <RevealImage image={c.chair.images[1]} alt={L(c.chair.images[1].alt)} sizes="(min-width: 1000px) 21vw, 38vw" fill from="top" parallax={4} delay={0.15} />
        </div>
        <div>
          <h2 id="chair-title" className="ib-d ib-h2">
            {L(c.chair.title)}
          </h2>
          <ol className="ib-steps" data-still={still}>
            {c.chair.steps.map((s) => (
              <li key={s.title.en}>
                <h3 className="ib-d">{L(s.title)}</h3>
                <p>{L(s.body)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="barbers" className="ib-sec ib-free" style={HEAD} aria-labelledby="barbers-title">
        <div className="ib-wrap">
          <div className="ib-head">
            <h2 id="barbers-title" className="ib-d ib-h2">
              {L(c.barbers.title)}
            </h2>
            <p className="ib-lead">{L(c.barbers.lead)}</p>
          </div>
          <ul>
            {c.barbers.items.map((b) => (
              <li key={b.name}>
                <h3 className="ib-d">{b.name}</h3>
                <p>
                  <strong className="block font-semibold text-[#F3EBDE]">{L(b.role)}</strong>
                  {L(b.bio)}
                </p>
                <div className="ib-slots">
                  {b.slots.map((t) => (
                    <BookButton key={t} intent={`person=${b.name}&time=${t}`}>
                      <span className="sr-only">{`${b.name} ${L(c.barbers.at)} `}</span>
                      {t}
                    </BookButton>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ib-sec ib-wrap ib-said" aria-labelledby="said-title">
        <h2 id="said-title" className="ib-d ib-h2 mb-10 md:mb-14">
          {L(c.reviewsTitle)}
        </h2>
        <ul>
          {c.reviews.map((r) => (
            <li key={r.name}>
              <blockquote>{`“${L(r.quote)}”`}</blockquote>
              <p>{r.name}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="visit" className="ib-visit" style={HEAD} aria-labelledby="visit-title">
        <div className="ib-visit-text">
          <h2 id="visit-title" className="ib-d">
            {L(c.visit.title)}
          </h2>
          <p className="mt-6 max-w-[40ch] text-[1.125rem]">{L(c.visit.body)}</p>
          <div className="ib-hero-cta">
            <BookButton className="ib-btn">{L(c.visit.cta)}</BookButton>
            <p>
              {L(c.visit.call)} <strong className="whitespace-nowrap">{c.phone}</strong>
            </p>
          </div>
          <dl>
            {c.hours.map((h) => (
              <div key={h.days.en}>
                <dt>{L(h.days)}</dt>
                <dd>{L(h.time)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3">{`${L(c.visit.closed)}. ${c.address}.`}</p>
        </div>
        <div className="ib-visit-pic" data-still={still}>
          <img src={c.visit.image.src} srcSet={`${c.visit.image.small} 640w, ${c.visit.image.src} 1200w`} sizes="(min-width: 1000px) 50vw, 100vw" width={1200} height={1200} alt={L(c.visit.image.alt)} loading="lazy" decoding="async" />
        </div>
      </section>

      <footer className="ib-wrap ib-foot">
        <p>{`${c.business} ${L(c.footer.tagline)}`}</p>
        <DemoCredit>{L(c.footer.credit)}</DemoCredit>
      </footer>
    </div>
  );
}
