"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DemoCredit } from "@/components/work/DemoCredit";
import { RevealImage, useStage } from "@/components/work/motion";
import { contractor as c } from "@/data/demos/contractor";
import type { L10n } from "@/i18n/types";
import { BookButton } from "../DemoShell";
import { HoursPill } from "../interactive/HoursPill";
import { useDemoStill } from "../useDemoStill";

const HEAD = { scrollMarginTop: "calc(var(--demo-ribbon) + 64px)" };
const WEEKS = 8;
type Say = { L: (v: L10n) => string };

/** One room, four photos from the same tripod. The scroll builds it and pulls the tape out. */
function Build({ L }: Say) {
  const still = useDemoStill();
  const ref = useRef<HTMLElement>(null);
  const [at, setAt] = useState(0);
  // A stage becomes "current" once its photo has crossed half the screen.
  useStage(ref, still, (p) => setAt(p > 0.79 ? 3 : p > 0.49 ? 2 : p > 0.19 ? 1 : 0));
  const now = still ? 3 : at;
  const s = c.hero.stages[now];
  return (
    <section ref={ref} className="tf-build" data-signature="contractor" data-state={still ? "rest" : "building"} data-still={still} aria-labelledby="tf-title">
      <div className="tf-stage">
        <div className="tf-rooms">
          {c.hero.stages.map((x, i) => (
            <img
              key={x.week}
              src={x.image.src}
              srcSet={`${x.image.small} 640w, ${x.image.src} 1600w, ${x.image.large} 2560w`}
              sizes="(min-width: 900px) 100vw, 170vw"
              width={x.image.width}
              height={x.image.height}
              alt={L(x.image.alt)}
              loading="eager"
              fetchPriority={i === (still ? 3 : 0) ? "high" : "low"}
              decoding="async"
            />
          ))}
          <i className="tf-line" aria-hidden="true" />
          <i className="tf-line" aria-hidden="true" />
          <i className="tf-line" aria-hidden="true" />
        </div>
        <div className="tf-board">
          <div className="tf-tape" aria-hidden="true">
            {still ? null : <span>{L(c.hero.hint)}</span>}
            <div>
              {Array.from({ length: WEEKS }, (_, i) => (
                <b key={i}>{i + 1}</b>
              ))}
            </div>
            <i />
          </div>
          <div className="tf-wrap tf-hero">
            <h1 id="tf-title" className="tf-d">
              {L(c.hero.title)}
            </h1>
            <div className="tf-now">
              <div key={now}>
                <p className="tf-d">{now ? `${L(c.hero.week)} ${s.week}. ${L(s.name)}.` : `${L(s.name)}.`}</p>
                <p>{L(s.say)}</p>
              </div>
            </div>
            <div className="tf-row">
              <BookButton className="tf-btn" intent="type=kitchens">
                {L(c.hero.cta)}
              </BookButton>
              <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="tf-text">
                {L(c.hero.call)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Two taps to a real number. */
function Cost({ L }: Say) {
  const { locale } = useLanguage();
  const s = c.services;
  const [at, setAt] = useState(0);
  const [size, setSize] = useState(1);
  const item = s.items[at];
  const price = `$${item.price[size].toLocaleString("en-US")}`;
  return (
    <section id="cost" className="tf-cost" style={HEAD} aria-labelledby="cost-title">
      <div className="tf-cost-pics">
        {s.items.map((x, i) => (
          <img key={x.id} src={x.image.src} srcSet={`${x.image.small} 640w, ${x.image.src} ${x.image.width}w`} sizes="(min-width: 1000px) 50vw, 100vw" width={x.image.width} height={x.image.height} alt={i === at ? L(x.image.alt) : ""} aria-hidden={i === at ? undefined : true} data-on={i === at} loading="lazy" decoding="async" />
        ))}
      </div>
      <div className="tf-cost-text">
        <h2 id="cost-title" className="tf-d tf-h2">
          {L(s.title)}
        </h2>
        <p className="tf-ask">{L(s.what)}</p>
        <div className="tf-picks" role="group" aria-label={L(s.what)}>
          {s.items.map((x, i) => (
            <button key={x.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
              {L(x.name)}
            </button>
          ))}
        </div>
        <p className="tf-ask">{L(s.size)}</p>
        <div className="tf-sizes" role="group" aria-label={L(s.size)} style={{ "--i": size } as CSSProperties}>
          {s.sizes.map((x, i) => (
            <button key={x.en} type="button" aria-pressed={i === size} onClick={() => setSize(i)}>
              {L(x)}
            </button>
          ))}
        </div>
        <div className="tf-sum" aria-live="polite">
          <p>{L(s.around)}</p>
          <p className="tf-d tf-figure">
            <span className="sr-only">{price}</span>
            {price.split("").map((ch, i) => (
              <span key={`${i}-${ch}-${at}-${size}`} aria-hidden="true" style={{ animationDelay: `${i * 28}ms` }}>
                {ch}
              </span>
            ))}
          </p>
          <p>{`${item.weeks[size]} ${L(s.weeks)}. ${L(s.includes)}`}</p>
        </div>
        <BookButton className="tf-btn" intent={`type=${item.id}`}>
          {L(s.cta)}
          <span className="sr-only">{`: ${item.name[locale]}`}</span>
        </BookButton>
      </div>
    </section>
  );
}

export function ContractorDemo() {
  const { locale } = useLanguage();
  const still = useDemoStill();
  const L = (v: L10n) => v[locale];
  const line = useRef<HTMLDivElement>(null);
  const [snapped, setSnapped] = useState(false);
  useEffect(() => {
    const el = line.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSnapped(true), { rootMargin: "0px 0px -35% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const links = [
    ["#cost", c.nav.cost],
    ["#work", c.nav.work],
    ["#process", c.nav.process],
    ["#visit", c.nav.visit],
  ] as const;

  return (
    <div id="top" className="tf">
      <header className="tf-nav">
        <div className="tf-wrap">
          <a href="#top" className="tf-mark tf-d" aria-label={L(c.nav.home)}>
            Trueframe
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
          <BookButton className="tf-btn">{L(c.nav.estimate)}</BookButton>
        </div>
      </header>

      <Build L={L} />
      <Cost L={L} />

      <section id="work" className="tf-work" style={HEAD} aria-labelledby="work-title">
        <div className="tf-wrap tf-head">
          <h2 id="work-title" className="tf-d tf-h2">
            {L(c.projects.title)}
          </h2>
          <p className="tf-lead">{L(c.projects.lead)}</p>
        </div>
        <ul>
          {c.projects.items.map((p, i) => {
            const image = c.services.items.find((x) => x.id === p.service)!.image;
            return (
              <li key={p.place}>
                <RevealImage image={image} alt={L(image.alt)} sizes={i ? "(min-width: 900px) 46vw, 100vw" : "100vw"} fill from={i === 2 ? "right" : "left"} parallax={i ? 4 : 6} className="tf-work-pic" />
                <div>
                  <h3 className="tf-d">{`${L(p.name)}, ${p.place}`}</h3>
                  <p>{L(p.fact)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="process" className="tf-process" style={HEAD} aria-labelledby="process-title">
        <div className="tf-wrap">
          <h2 id="process-title" className="tf-d tf-h2">
            {L(c.process.title)}
          </h2>
          <div ref={line} className="tf-chalk" data-on={snapped || still} data-still={still} aria-hidden="true">
            <i />
            <i />
          </div>
          <div className="tf-process-body">
            <RevealImage image={c.process.image} alt={L(c.process.image.alt)} sizes="(min-width: 1000px) 40vw, 92vw" fill from="bottom" parallax={5} className="tf-process-pic" />
            <ol>
              {c.process.steps.map((s) => (
                <li key={s.title.en}>
                  <h3 className="tf-d">{L(s.title)}</h3>
                  <p>{L(s.body)}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="tf-said" aria-labelledby="said-title">
        <div className="tf-wrap">
          <h2 id="said-title" className="tf-d">
            {L(c.reviewsTitle)}
          </h2>
          <ul>
            {c.reviews.map((r) => (
              <li key={r.name}>
                <blockquote className="tf-d">{`“${L(r.quote)}”`}</blockquote>
                <p>{r.name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="visit" className="tf-visit" style={HEAD} aria-labelledby="visit-title">
        <div className="tf-wrap">
          <h2 id="visit-title" className="tf-d">
            {L(c.visit.title)}
          </h2>
          <div className="tf-visit-foot">
            <div>
              <p className="tf-lead">{L(c.visit.lead)}</p>
              <div className="tf-row">
                <BookButton className="tf-btn">{L(c.hero.cta)}</BookButton>
                <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="tf-text">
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
              <HoursPill hours={c.hours} location={c.address} openClassName="bg-[#f4f1ea] text-[#20362b]" closedClassName="bg-[#14241c] text-white" />
              <p>{L(c.visit.area)}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="tf-foot">
        <div className="tf-wrap">
          <p>{`${c.business}. ${L(c.footer.tagline)}`}</p>
          <DemoCredit>{L(c.footer.credit)}</DemoCredit>
        </div>
      </footer>
    </div>
  );
}
