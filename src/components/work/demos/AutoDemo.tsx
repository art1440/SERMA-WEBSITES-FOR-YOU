"use client";

import { useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage } from "@/components/work/motion";
import { auto as c, type Finding } from "@/data/demos/auto";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { useDemoStill } from "../useDemoStill";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
type Say = { L: (v: L10n) => string };

function Verdict({ f, L }: { f: Finding } & Say) {
  return (
    <span className="na-verdict" data-verdict={f.verdict}>
      {L(c.verdicts[f.verdict])}
    </span>
  );
}

/** The inspection. A light bar runs the length of the car, a marker lands on each part, and picking one moves the camera to it. */
function Stage({ L }: Say) {
  const still = useDemoStill();
  const [done, setDone] = useState(false);
  const [id, setId] = useState<string | null>(null);
  const { image } = c.hero;
  const f = c.findings.find((x) => x.id === id);
  return (
    <div className="na-stage" data-signature="auto" data-state={still || done ? "rest" : "scanning"} data-still={still} data-focus={f ? "part" : "car"}>
      <div className="na-view">
        <div className="na-pan">
          <div className="na-cam" style={f ? ({ "--px": f.x, "--py": f.y } as CSSProperties) : undefined}>
            <img
              src={image.src}
              srcSet={`${image.small} 640w, ${image.src} 1600w, ${image.large} 2560w`}
              sizes="(min-width: 900px) 110vw, 200vw"
              width={image.width}
              height={image.height}
              alt={L(image.alt)}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="na-scan" aria-hidden="true" onAnimationEnd={() => setDone(true)} />
            {c.findings.map((x) => (
              <button
                key={x.id}
                type="button"
                className="na-pin"
                data-verdict={x.verdict}
                style={{ left: `${x.x}%`, top: `${x.y}%`, "--x": x.x } as CSSProperties}
                aria-pressed={x.id === id}
                aria-label={`${L(x.name)}: ${L(c.verdicts[x.verdict])}`}
                onClick={() => setId(x.id === id ? null : x.id)}
              >
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="na-parts" role="group" aria-label={L(c.hero.parts)}>
        <button type="button" aria-pressed={!f} onClick={() => setId(null)}>
          {L(c.hero.whole)}
        </button>
        {c.findings.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === id} data-verdict={x.verdict} onClick={() => setId(x.id)}>
            {L(x.name)}
          </button>
        ))}
      </div>
      <div className="na-cap" aria-live="polite">
        {f ? (
          <div key={f.id}>
            <Verdict f={f} L={L} />
            <p className="na-d">{L(f.name)}</p>
            <p>{L(f.detail)}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** What the customer gets by text: photo, plain words, price, yes or no. */
function Report({ L }: Say) {
  const [yes, setYes] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const ask = c.findings.filter((f) => f.price).sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  const fine = c.findings.filter((f) => !f.price);
  const total = ask.filter((f) => yes.includes(f.id)).reduce((sum, f) => sum + (f.price ?? 0), 0);
  const toggle = (id: string) => {
    setSent(false);
    setYes((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  };
  return (
    <section id="report" className="na-report" style={HEAD} aria-labelledby="report-title">
      <div className="na-wrap">
        <div className="na-head">
          <h2 id="report-title" className="na-d na-h2">
            {L(c.report.title)}
          </h2>
          <p className="na-lead">{L(c.report.lead)}</p>
        </div>
        <ul className="na-asks">
          {ask.map((f, i) => {
            const on = yes.includes(f.id);
            return (
              <li key={f.id} data-on={on}>
                <div className="na-ask-pic">
                  <RevealImage image={f.image} alt={L(f.image.alt)} sizes={i ? "(min-width: 900px) 38vw, 92vw" : "(min-width: 900px) 54vw, 92vw"} fill from="left" parallax={0} zoom={1.1} className="h-full" />
                  {on ? (
                    <span className="na-stamp na-d" aria-hidden="true">
                      {L(c.report.stamp)}
                    </span>
                  ) : null}
                </div>
                <Verdict f={f} L={L} />
                <div className="na-ask-top">
                  <h3 className="na-d">{L(f.name)}</h3>
                  <p className="na-d">{`$${f.price}`}</p>
                </div>
                <p>{`${L(f.detail)}${f.see ? ` ${L(f.see)}` : ""}`}</p>
                <button type="button" className="na-btn" aria-pressed={on} onClick={() => toggle(f.id)}>
                  {L(on ? c.report.undo : c.report.approve)}
                  <span className="sr-only">{`: ${L(f.name)}`}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="na-rest">
          <ul>
            {fine.map((f) => (
              <li key={f.id}>
                <img src={f.image.small} width={640} height={480} alt={L(f.image.alt)} loading="lazy" decoding="async" />
                <div>
                  <h3 className="na-d">{L(f.name)}</h3>
                  <p>{L(f.detail)}</p>
                </div>
                <Verdict f={f} L={L} />
              </li>
            ))}
          </ul>
          <div className="na-sum" aria-live="polite">
            {sent ? (
              <p className="na-sent">{L(c.report.sent)}</p>
            ) : total ? (
              <>
                <p>{L(c.report.total)}</p>
                <strong key={total} className="na-d">{`$${total}`}</strong>
                <p>{L(c.report.ready)}</p>
                <button type="button" className="na-btn" onClick={() => setSent(true)}>
                  {L(c.report.send)}
                </button>
              </>
            ) : (
              <>
                <strong className="na-d">$0</strong>
                <p>{L(c.report.none)}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AutoDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const links = [
    ["#report", c.nav.report],
    ["#prices", c.nav.prices],
    ["#shop", c.nav.shop],
    ["#visit", c.nav.visit],
  ] as const;

  return (
    <div id="top" className="na">
      <header className="na-nav">
        <div className="na-wrap">
          <a href="#top" className="na-mark na-d" aria-label={L(c.nav.home)}>
            Northgate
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
          <BookButton className="na-btn">{L(c.nav.book)}</BookButton>
        </div>
      </header>

      <section className="na-hero" aria-labelledby="na-title">
        <Stage L={L} />
        <div className="na-wrap na-hero-type">
          <h1 id="na-title" className="na-d">
            {L(c.hero.title)}
          </h1>
          <div>
            <p>{L(c.hero.intro)}</p>
            <div className="na-row">
              <BookButton className="na-btn">{L(c.hero.cta)}</BookButton>
              <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="na-text">
                {L(c.hero.call)}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Report L={L} />

      <section id="prices" className="na-prices" style={HEAD} aria-labelledby="prices-title">
        <div className="na-drawer" data-still={still}>
          <img src={c.prices.image.src} srcSet={`${c.prices.image.small} 640w, ${c.prices.image.src} 1500w`} sizes="(min-width: 1000px) 46vw, 100vw" width={1500} height={1000} alt={L(c.prices.image.alt)} loading="lazy" decoding="async" />
        </div>
        <div className="na-prices-text">
          <h2 id="prices-title" className="na-d na-h2">
            {L(c.prices.title)}
          </h2>
          <p className="na-lead">{L(c.prices.lead)}</p>
          <ul>
            {c.prices.items.map((p) => (
              <li key={p.id}>
                <BookButton intent={`service=${p.id}`}>
                  <span className="na-d">{L(p.name)}</span>
                  <span className="na-d na-price">
                    {p.from ? <small>{`${L(c.prices.from)} `}</small> : null}
                    {`$${p.price}`}
                  </span>
                  <span>{L(p.detail)}</span>
                </BookButton>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="shop" className="na-shop" style={HEAD} aria-labelledby="shop-title">
        <div className="na-wrap">
          <RevealImage image={c.shop.images[0]} alt={L(c.shop.images[0].alt)} sizes="(min-width: 1000px) 44vw, 92vw" fill from="bottom" parallax={5} className="na-mechanic" />
          <div>
            <h2 id="shop-title" className="na-d na-h2">
              {L(c.shop.title)}
            </h2>
            <ol data-still={still}>
              {c.shop.steps.map((s) => (
                <li key={s.title.en}>
                  <h3 className="na-d">{L(s.title)}</h3>
                  <p>{L(s.body)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="na-said" aria-labelledby="said-title">
        <div className="na-said-pic" data-still={still}>
          <img src={c.shop.images[1].src} srcSet={`${c.shop.images[1].small} 640w, ${c.shop.images[1].src} 1500w`} sizes="100vw" width={1500} height={1125} alt={L(c.shop.images[1].alt)} loading="lazy" decoding="async" />
        </div>
        <div className="na-wrap">
          <h2 id="said-title" className="na-d na-h2">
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
        </div>
      </section>

      <section id="visit" className="na-visit" style={HEAD} aria-labelledby="visit-title">
        <div className="na-wrap">
          <h2 id="visit-title" className="na-d">
            {L(c.visit.title)}
          </h2>
          <div className="na-visit-foot">
            <dl>
              {c.hours.map((h) => (
                <div key={h.days.en}>
                  <dt>{L(h.days)}</dt>
                  <dd>{L(h.time)}</dd>
                </div>
              ))}
            </dl>
            <div>
              <HoursPill hours={c.hours} location={c.address} openClassName="bg-white text-[#15171a]" closedClassName="bg-[#15171a] text-white" />
              <p className="mt-2">{`${c.phone}. ${L(c.visit.closed)}.`}</p>
              <BookButton className="na-btn">{L(c.visit.cta)}</BookButton>
            </div>
          </div>
        </div>
        <div className="na-front" data-still={still}>
          <img src={c.visit.image.src} srcSet={`${c.visit.image.small} 640w, ${c.visit.image.src} 1800w`} sizes="100vw" width={1800} height={1012} alt={L(c.visit.image.alt)} loading="lazy" decoding="async" />
        </div>
      </section>

      <footer className="na-foot">
        <div className="na-wrap">
          <p>{`${c.business}. ${L(c.footer.tagline)}`}</p>
          <DemoCredit>{L(c.footer.credit)}</DemoCredit>
        </div>
      </footer>
    </div>
  );
}
