"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Lock, Mail, Phone } from "lucide-react";
import { BootLoaderReady } from "@/components/layout/BootLoaderReady";
import { ClientLoginModal } from "@/components/layout/ClientLoginModal";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig } from "@/config/site";
import { useBilling } from "@/context/BillingContext";
import { useLanguage } from "@/context/LanguageContext";
import { NicheProvider } from "@/context/NicheContext";
import { DEMOS, type DemoId } from "@/data/demos";
import { NICHES } from "@/data/niches";
import { OFFER_COPY, PLAN, SETUP_FEE, TIERS, onceCareLine, onceSaveLabel, saveLabel, usd, type Tier } from "@/data/pricing";
import { fill } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { MOTION } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import "./gallery.css";

/*
 * Redesign preview: a calm, gallery-like product page.
 *
 * Motion language (one system, used everywhere):
 *  - Scroll scenes are pinned and scrubbed, never time-based: the reader's thumb is the playhead.
 *    Progress is smoothed through the site's existing `cinematic` spring, so trackpad jitter
 *    never reaches the screen.
 *  - Entrances are slow fades with a short rise (0.9s, ease-out), not bounces.
 *  - Presses scale to 0.97. Nothing wobbles.
 *  - Only transform and opacity animate. Reduced motion: scenes unpin and rest in their final state.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
/** Every "get started" action lands on the enquiry form near the end of the page. */
const PREVIEW_CTA = "#enquire";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Scroll progress through a tall section, smoothed by the cinematic spring. */
function useScene(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return useSpring(scrollYProgress, MOTION.cinematic);
}

function Chevron() {
  return (
    <svg className="chev" width="10" height="16" viewBox="0 0 10 16" aria-hidden="true">
      <path d="M2 2.5 7.5 8 2 13.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3.5 8.4 2.9 2.9 6.1-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A quiet dash for a limit ("no contact form"), so it does not read as something you get. */
function Dash({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8h9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Slow fade + short rise when the element first enters the viewport. */
function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ Nav */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  useEffect(() => {
    // The bar takes on the tone of whatever is passing beneath it (checked at its mid-line).
    const on = () => {
      setScrolled(window.scrollY > 8);
      const dark = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 26 && r.bottom >= 26;
      });
      setOnDark(dark);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${onDark ? " on-dark" : ""}`}>
      <div className="wrap nav-in">
        <a href="#top" className="nav-brand" aria-label="SermaWebDesign, back to top">
          <Wordmark className="" markClassName="h-[19px]" />
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#how">How it works</a>
          <a href="#work">Our work</a>
          <a href="#compare">Compare</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="nav-actions">
          <a href="/es/" className="nav-util" lang="es" hrefLang="es" aria-label="Ver en español">
            ES
          </a>
          <button type="button" className="nav-util login" onClick={() => setLoginOpen(true)} aria-label="Client login">
            <Lock size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <a href={PREVIEW_CTA} className="pill sm">
            Free preview
          </a>
        </div>
      </div>
      <ClientLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </header>
  );
}

/* ------------------------------------------------------------------ Hero */

const HERO_DEMO = DEMOS.find((d) => d.id === "restaurant")!;
const PHONE_DEMO = DEMOS.find((d) => d.id === "barbershop")!;

const START_SCALE = 0.74;

function Hero({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const p = useScene(ref);

  // Act 1 (0 → .3): the headline steps back as the laptop rises to centre and grows to full size.
  const copyY = useTransform(p, [0, 0.28], ["0vh", "-14vh"]);
  const copyOpacity = useTransform(p, [0, 0.2], [1, 0]);
  // Where the laptop starts: its top edge sits just under the buttons, whatever the headline's length
  // or the screen's size (measured, so a three-line headline never collides with the device).
  const copyRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const [startY, setStartY] = useState(320);
  useIsoLayoutEffect(() => {
    const measure = () => {
      const copy = copyRef.current;
      const laptop = laptopRef.current;
      if (!copy || !laptop) return;
      const copyBottom = copy.offsetTop + copy.offsetHeight; // untransformed layout box
      const h = laptop.offsetHeight * START_SCALE;
      const centredTop = window.innerHeight / 2 - h / 2;
      setStartY(Math.max(0, copyBottom + 36 - centredTop));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (copyRef.current) ro.observe(copyRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const deviceY = useTransform(p, [0, 0.32], [startY, 0]);
  const deviceScale = useTransform(p, [0, 0.32], [START_SCALE, 1]);
  // Act 2 (.36 → 1): the site scrolls itself inside the screen, as a visitor would.
  const screenY = useTransform(p, [0.36, 1], ["0%", "-58%"]);
  // The phone slides in late and scrolls a little faster: two devices, one site system.
  const phoneY = useTransform(p, [0.22, 0.48], ["60vh", "0vh"]);
  const phoneOpacity = useTransform(p, [0.22, 0.4], [0, 1]);
  const phoneScreenY = useTransform(p, [0.42, 1], ["0%", "-36%"]);
  const captionOpacity = useTransform(p, [0.45, 0.6], [0, 1]);

  const s = <T,>(v: MotionValue<T>) => (reduce ? undefined : v);

  return (
    <section ref={ref} className={`hero${reduce ? " static" : ""}`} aria-labelledby="hero-title">
      <div className="hero-pin">
        <motion.div ref={copyRef} className="hero-copy" style={{ y: s(copyY), opacity: s(copyOpacity) }}>
          <div className="wrap">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            >
              For barbershops, salons, restaurants and the trades
            </motion.p>
            <motion.h1
              id="hero-title"
              className="display"
              style={{ marginTop: 14 }}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.18 }}
            >
              Premium websites
              <br />
              that really make
              <br />
              your business stand out.
            </motion.h1>
            <motion.p
              className="lead"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.32 }}
            >
              We write it, design it and build it for you. You see it finished before you pay anything.
            </motion.p>
            <motion.div
              className="ctas"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.44 }}
            >
              <a href={PREVIEW_CTA} className="pill">
                Get your free preview
              </a>
              <a href="#pricing" className="link">
                From {usd(TIERS[0].prices.monthly.amount)}/mo <Chevron />
              </a>
            </motion.div>
          </div>
        </motion.div>

        <div className="hero-stage">
          <motion.div
            ref={laptopRef}
            className="laptop"
            style={{ y: s(deviceY), scale: s(deviceScale) }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          >
            <div className="laptop-lid">
              <div className="laptop-screen">
                <motion.img
                  src={HERO_DEMO.shots.en.full}
                  width={HERO_DEMO.shots.en.width}
                  height={HERO_DEMO.shots.en.height}
                  alt={`The ${HERO_DEMO.business} demo website: a wood-fired restaurant homepage.`}
                  style={{ y: s(screenY) }}
                  fetchPriority="high"
                />
              </div>
            </div>
            <div className="laptop-base" aria-hidden="true" />
            <div className="laptop-shadow" aria-hidden="true" />
          </motion.div>

          <motion.div className="phone" style={{ y: s(phoneY), opacity: s(phoneOpacity) }} aria-hidden="true">
            <div className="phone-screen">
              <span className="phone-island" />
              <motion.img
                src={PHONE_DEMO.shots.en.mobile.src}
                width={PHONE_DEMO.shots.en.mobile.width}
                height={PHONE_DEMO.shots.en.mobile.height}
                alt=""
                loading="lazy"
                style={{ y: s(phoneScreenY) }}
              />
            </div>
          </motion.div>
        </div>

        <motion.p className="hero-caption fine" style={{ opacity: s(captionOpacity) }}>
          Shown: {HERO_DEMO.business} and {PHONE_DEMO.business}, demo sites we built. The businesses are fictional.
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Statement */

const STATEMENT: { text: string; em?: boolean }[] = [
  { text: "Your next customer is searching for you right now." },
  { text: "We build the website that makes them call you, not the shop down the street." },
  { text: "And you don't pay until you've seen it and said yes.", em: true },
];

function Word({ word, p, range, em }: { word: string; p: MotionValue<number>; range: [number, number]; em?: boolean }) {
  const opacity = useTransform(p, range, [0.16, 1]);
  return (
    <motion.span className={`w${em ? " em" : ""}`} style={{ opacity }}>
      {word}{" "}
    </motion.span>
  );
}

function Statement({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const p = useScene(ref);
  const words = STATEMENT.flatMap((s) => s.text.split(" ").map((w) => ({ w, em: s.em })));
  const n = words.length;
  return (
    <section ref={ref} className={`statement dark${reduce ? " static" : ""}`} aria-label="Why it works" data-nav-dark>
      <div className="statement-pin">
        <div className="narrow">
          <p>
            {words.map(({ w, em }, i) =>
              reduce ? (
                <span key={i} className={`w${em ? " em" : ""}`}>
                  {w}{" "}
                </span>
              ) : (
                // Each word lights up across a short window; windows overlap so the line reads as a sweep.
                <Word key={i} word={w} em={em} p={p} range={[0.08 + (i / n) * 0.72, 0.08 + (i / n) * 0.72 + 0.08]} />
              ),
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Steps */

function Steps({ reduce }: { reduce: boolean }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const p = useScene(ref);
  // Hold still for the first and last 8% so each end gets a beat to be read.
  const x = useTransform(p, [0.08, 0.92], [0, -distance]);
  const bar = useTransform(p, [0.08, 0.92], [0, 1]);

  useIsoLayoutEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const items = t.included.items;
  return (
    <section
      id="how"
      ref={ref}
      className={`steps${reduce ? " static" : ""}`}
      style={{ height: reduce ? undefined : `calc(100vh + ${distance * 1.15}px)` }}
      aria-labelledby="how-title"
    >
      <div className="steps-pin">
        <div className="wrap steps-head">
          <Rise>
            <p className="eyebrow">How it works</p>
            <h2 id="how-title" className="h2 steps-title" style={{ marginTop: 10 }}>
              Four steps.
              <br />
              Your part takes fifteen minutes.
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <p className="lead">We do everything else, and you only pay once you love it.</p>
          </Rise>
        </div>

        <motion.div ref={trackRef} className="track" style={{ x: reduce ? undefined : x }}>
          {items.map((item, i) => {
            const feature = i === 2;
            return (
              <article key={item.title} className={`card${feature ? " feature" : ""}`}>
                {feature ? <span className="badge">{t.included.featuredBadge}</span> : null}
                <span className="card-num tabular" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="h3">{item.title}</h3>
                <p>{item.detail}</p>
                <div className="tags">
                  {item.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </motion.div>

        <div className="wrap">
          <div className="progress" aria-hidden="true">
            <motion.span style={{ scaleX: reduce ? 1 : bar }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Work */

/** Where each photo's subject sits, so the crop keeps it (the copy sits over the top third). */
const FOCUS: Partial<Record<DemoId, string>> = { restaurant: "50% 78%", barbershop: "50% 40%" };

function WorkTile({ id, wide }: { id: DemoId; wide?: boolean }) {
  const demo = DEMOS.find((d) => d.id === id)!;
  const niche = NICHES.find((n) => n.id === id);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The photo drifts slower than the page: the tile is a window, the photo is behind it.
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1.02]);
  return (
    <article ref={ref} className={`work-tile${wide ? " wide" : ""}`} data-nav-dark>
      <motion.div className="photo" style={{ y, scale }}>
        <img
          src={asset(`/media/work/${id}/hero-wide-v1.webp`)}
          srcSet={`${asset(`/media/work/${id}/hero-wide-v1-640.webp`)} 640w, ${asset(`/media/work/${id}/hero-wide-v1.webp`)} 1600w, ${asset(`/media/work/${id}/hero-wide-v1-2560.webp`)} 2560w`}
          sizes={wide ? "100vw" : "(max-width: 760px) 100vw, 50vw"}
          alt=""
          loading="lazy"
          style={{ objectPosition: FOCUS[id] }}
        />
      </motion.div>
      <Rise className="work-copy">
        <p className="kicker">Demo · {demo.tag.en}</p>
        <h3 className="h2">{demo.business}</h3>
        {niche ? <p className="sub">{niche.tagline.en}</p> : null}
        <div className="ctas">
          <a href={demo.href} className="pill sm" style={{ minHeight: 40, fontSize: 15 }}>
            Visit the demo
          </a>
          <a href={PREVIEW_CTA} className="link">
            Want one like this <Chevron />
          </a>
        </div>
      </Rise>
    </article>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="tile center" style={{ paddingBottom: 56 }}>
        <Rise className="wrap">
          <p className="eyebrow">Our work</p>
          <h2 id="work-title" className="h2" style={{ marginTop: 10 }}>
            Sites we&rsquo;d build for you.
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            Six demo sites, one per trade. Open any of them on your phone.
          </p>
        </Rise>
      </div>
      <div className="work-grid">
        <WorkTile id="restaurant" wide />
        <WorkTile id="barbershop" />
        <WorkTile id="salon" />
        <WorkTile id="contractor" />
        <WorkTile id="service" />
        <WorkTile id="beauty" wide />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Compare */

function Compare() {
  const { t } = useLanguage();
  const c = t.compare;
  const rows = c.rows;
  const mark = (yes: boolean) =>
    yes ? (
      <span className="yes" aria-label="Yes">
        <Check size={20} />
      </span>
    ) : (
      <span className="no" aria-label="No">
        —
      </span>
    );
  return (
    <section id="compare" className="tile" aria-labelledby="compare-title">
      <div className="wrap" style={{ maxWidth: 1000 }}>
        <Rise className="center">
          <p className="eyebrow">Why Serma</p>
          <h2 id="compare-title" className="h2" style={{ marginTop: 10 }}>
            Don&rsquo;t settle for cheap or good.
            <br />
            Get both.
          </h2>
        </Rise>
        <Rise delay={0.1}>
          <div className="compare" role="table" aria-label="Serma compared with a big agency and a DIY website builder">
            <div className="feat head" role="columnheader" />
            {c.others.map((o) => (
              <div key={o.name} className="head" role="columnheader">
                <span className="h3">{o.name}</span>
                <span className="fine">{o.note}</span>
              </div>
            ))}
            <div className="head us" role="columnheader">
              <span className="h3">{c.us.name}</span>
              <span className="fine">{c.us.note}</span>
            </div>
            {rows.map((r) => (
              <Fragment key={r.feature}>
                <div className="feat" role="rowheader">
                  {r.feature}
                </div>
                {r.others.map((v, i) => (
                  <div key={i} role="cell">
                    {mark(v)}
                  </div>
                ))}
                <div className="us" role="cell">
                  {mark(true)}
                </div>
              </Fragment>
            ))}
            <div className="feat" role="rowheader">
              {c.priceLabel}
            </div>
            {c.prices.map((pr) => (
              <div key={pr} role="cell" className="fine" style={{ fontSize: 14 }}>
                {pr}
              </div>
            ))}
            <div className="us last" role="cell" style={{ flexDirection: "column", gap: 2 }}>
              <strong style={{ fontWeight: 600 }}>From {usd(TIERS[0].prices.monthly.amount)}/mo</strong>
              <span className="fine">{c.usPriceNote}</span>
            </div>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Pricing */

function Pricing({ onChoose }: { onChoose: (tier: Tier) => void }) {
  // Shared with the enquiry form, so the payment choice it sends matches the switch.
  const { billing, setBilling } = useBilling();
  return (
    <section id="pricing" className="tile parchment" aria-labelledby="pricing-title">
      <div className="wrap">
        <Rise className="center">
          <p className="eyebrow">Pricing</p>
          <h2 id="pricing-title" className="h2" style={{ marginTop: 10 }}>
            Pick your package.
            <br />
            Pay only when you love it.
          </h2>
          <div style={{ marginTop: 32 }}>
            <div className="seg" role="group" aria-label="How would you like to pay?">
              {(["monthly", "once"] as const).map((b) => (
                <button key={b} type="button" aria-pressed={billing === b} onClick={() => setBilling(b)}>
                  {billing === b ? (
                    <motion.span layoutId="seg-thumb" className="seg-thumb" transition={{ type: "spring", ...MOTION.snappy }} />
                  ) : null}
                  {b === "monthly" ? "Monthly" : "Pay once"}
                </button>
              ))}
            </div>
            <p className="bridge">{OFFER_COPY.bridge.en}</p>
          </div>
        </Rise>

        <div data-pricing-board>
        {billing === "monthly" ? <p className="offer holiday-only">{OFFER_COPY.banner.en}</p> : null}

        <div className="plans">
          {TIERS.map((tier, i) => {
            const regular = tier.prices[billing];
            const sale = billing === "once" ? regular.sale : undefined;
            return (
              <Rise key={tier.id} delay={i * 0.08} className={`plan${tier.featured ? " featured" : ""}`}>
                {tier.featured ? <span className="flag">Most popular</span> : null}
                <h3 className="h3">{tier.name.en}</h3>
                <p className="tagline">{tier.tagline.en}</p>
                <div className="save-slot holiday-only">
                  {billing === "monthly" && tier.monthlySave ? (
                    <span className={`save${tier.monthlySaveProminent ? " big" : ""}`}>{saveLabel(tier.monthlySave, "en")}</span>
                  ) : null}
                </div>
                <div className="price" aria-live="polite">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={billing}
                      style={{ display: "inline-flex", alignItems: "baseline", gap: 6, flexWrap: "wrap", justifyContent: "center" }}
                      initial={{ y: 28, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -28, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      {sale != null ? <s className="was holiday-only">{usd(regular.amount)}</s> : null}
                      {regular.from ? <span className="from">from</span> : null}
                      {sale != null ? <span className="amt tabular holiday-only">{usd(sale)}</span> : null}
                      <span className={`amt tabular${sale != null ? " holiday-off" : ""}`}>{usd(regular.amount)}</span>
                      <span className="per">{billing === "monthly" ? "/mo" : "one-time"}</span>
                    </motion.span>
                  </AnimatePresence>
                </div>
                <p className="save-once">
                  {sale != null ? <span className="holiday-only">{onceSaveLabel(regular.amount - sale, "en")}</span> : null}
                </p>
                <p className="terms">
                  {billing === "monthly" ? (
                    <>
                      <span className="block">
                        {tier.monthlySave ? <s className="was-fee holiday-only">{usd(SETUP_FEE)} </s> : null}
                        {tier.setupOfferLine ? (
                          <>
                            <span className="holiday-only">{tier.setupOfferLine.en}</span>
                            <span className="holiday-off">{tier.setupLine.en}</span>
                          </>
                        ) : (
                          tier.setupLine.en
                        )}
                      </span>
                      <span className="block">{PLAN.termMonths}-month minimum, then month to month.</span>
                    </>
                  ) : (
                    onceCareLine("en")
                  )}
                </p>
                <p className="closer">{billing === "monthly" && tier.closer ? tier.closer.en : ""}</p>
                <a href={PREVIEW_CTA} className={`pill${tier.featured ? "" : " ghost"}`} onClick={() => onChoose(tier)}>
                  {billing === "monthly" && tier.offerCta ? (
                    <>
                      <span className="holiday-only">{tier.offerCta.en}</span>
                      <span className="holiday-off">{`Choose ${tier.name.en}`}</span>
                    </>
                  ) : (
                    `Choose ${tier.name.en}`
                  )}
                </a>
                <ul>
                  {tier.inherits ? (
                    <li className="inherits">
                      <span>{tier.inherits.en}</span>
                    </li>
                  ) : null}
                  {tier.features.map((f) => (
                    <li key={f.en} className={f.excluded ? "excluded" : undefined}>
                      {f.excluded ? <Dash /> : <Check />}
                      <span>{f.en}</span>
                      {f.soon ? <span className="soon">When it launches</span> : null}
                    </li>
                  ))}
                </ul>
              </Rise>
            );
          })}
        </div>
        </div>
        <p className="fine center" style={{ marginTop: 28, maxWidth: 640, marginInline: "auto", fontSize: 13 }}>
          {billing === "monthly"
            ? `These prices are flat. Starter adds a one-time ${usd(SETUP_FEE)} setup fee. Business and Growth are $0 setup. You still see your finished site before you pay.`
            : `The first year of hosting is included. After that, hosting and support is ${usd(PLAN.careMonthly)} a month. You still see your finished site before you pay.`}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Finale */

function Finale() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  return (
    <section ref={ref} className="finale" aria-labelledby="finale-title" data-nav-dark>
      <motion.div className="photo" style={{ scale }}>
        <img src={asset("/media/work/barbershop/hero-wide-v1.webp")} alt="" loading="lazy" />
      </motion.div>
      <Rise className="narrow">
        <h2 id="finale-title" className="display" style={{ fontSize: "clamp(40px, 6.4vw, 80px)" }}>
          See it finished.
          <br />
          Then decide.
        </h2>
        <p className="lead" style={{ color: "rgba(244,236,221,0.88)", marginTop: 20 }}>
          No risk: you see your whole site before you pay a cent.
        </p>
        <div className="ctas" style={{ marginTop: 30 }}>
          <a href={PREVIEW_CTA} className="pill" style={{ background: "var(--canvas)", color: "var(--ink)" }}>
            Get your free preview
          </a>
        </div>
        <p style={{ marginTop: 14, fontSize: 13, color: "rgba(244,236,221,0.8)" }}>Free · No card needed · Takes 1 minute</p>
      </Rise>
    </section>
  );
}

/* ------------------------------------------------------------------ Enquire */

function Enquire({ plan }: { plan: Tier | null }) {
  const { t } = useLanguage();
  const p = t.pricing;
  const phone = siteConfig.contactPhone;
  return (
    <section id="enquire" className="tile dark enquire" aria-labelledby="enquire-title" data-nav-dark>
      <div className="wrap enquire-grid">
        <Rise className="enquire-copy">
          <p className="eyebrow">Your free preview</p>
          <h2 id="enquire-title" className="h2" style={{ marginTop: 10 }}>
            Tell us about your business.
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            It takes a minute. We reply within one business day, and you pay nothing until you have seen your finished
            site and said yes.
          </p>
          <div className="enquire-contact">
            {siteConfig.contactEmail ? (
              <a href={`mailto:${siteConfig.contactEmail}`} className="link">
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" /> {siteConfig.contactEmail}
              </a>
            ) : null}
            {phone ? (
              <a href={`tel:${phone.e164}`} className="link">
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" /> {fill(p.phoneCta, { phone: phone.display })}
              </a>
            ) : null}
          </div>
        </Rise>
        <Rise delay={0.1} className="enquire-panel hero-night">
          <div className="enquire-head">
            <p className="enquire-label">{p.formLabel}</p>
            <AnimatePresence mode="popLayout" initial={false}>
              {plan ? (
                <motion.span
                  key={plan.id}
                  className="enquire-plan"
                  initial={{ opacity: 0, y: -10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.92 }}
                  transition={{ type: "spring", ...MOTION.snappy }}
                >
                  {fill(p.selected, { plan: plan.name.en })}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
          <EnquiryForm prefill={plan ? fill(p.prefill, { plan: plan.name.en }) : undefined} />
        </Rise>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot-note">
          Demo sites shown are examples of our work; the businesses in them are fictional. Prices in US dollars. The
          12-month minimum starts on the date of your first payment, then the plan is month to month.
        </p>
        <div className="foot-cols">
          <div>
            <h4>Websites</h4>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#compare">Compare</a>
          </div>
          <div>
            <h4>Our work</h4>
            {DEMOS.slice(0, 3).map((d) => (
              <a key={d.id} href={d.href}>
                {d.business}
              </a>
            ))}
          </div>
          <div>
            <h4>&nbsp;</h4>
            {DEMOS.slice(3).map((d) => (
              <a key={d.id} href={d.href}>
                {d.business}
              </a>
            ))}
          </div>
          <div>
            <h4>Legal</h4>
            <a href="/privacy/">Privacy</a>
            <a href="/terms/">Terms</a>
            <a href="/disclaimer/">Disclaimer</a>
          </div>
        </div>
        <div className="foot-legal">
          <span>© {new Date().getFullYear()} SermaWebDesign. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ Page */

export function GalleryPreview() {
  const reduce = useReducedMotionSafe();
  const [plan, setPlan] = useState<Tier | null>(null);

  return (
    <NicheProvider>
      <div className="gx" id="top">
        <BootLoaderReady />
        <Nav />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          <Hero reduce={reduce} />
          <Statement reduce={reduce} />
          <Steps reduce={reduce} />
          <Work />
          <Compare />
          <Pricing onChoose={setPlan} />
          <Finale />
          <Enquire plan={plan} />
        </main>
        <Footer />
      </div>
    </NicheProvider>
  );
}
