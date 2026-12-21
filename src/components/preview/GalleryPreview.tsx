"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { CalendarClock, Globe, Lock, Mail, Phone, PhoneMissed, Star } from "lucide-react";
import { BootLoaderReady } from "@/components/layout/BootLoaderReady";
import { ClientLoginModal } from "@/components/layout/ClientLoginModal";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { PlanBuilder } from "@/components/preview/PlanBuilder";
import { ReferralBand } from "@/components/preview/ReferralBand";
import { Wordmark } from "@/components/ui/Wordmark";
import { GALLERY } from "@/components/preview/galleryCopy";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { NicheProvider } from "@/context/NicheContext";
import { DEMOS, type DemoId } from "@/data/demos";
import { NICHES } from "@/data/niches";
import { BUILD_FEE, PLAN, STRIPE_PAY, TIERS, usd, type AddonId, type OnceId, type RetentionId, type Tier } from "@/data/pricing";
import { fill, type Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { localeHref } from "@/lib/localeHref";
import { MOTION } from "@/lib/motion";
import { usePhone } from "@/lib/usePhone";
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

/** Slow fade + short rise when the element first enters the viewport. Phones skip the hide so copy is never washed out. */
function Rise({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const phone = usePhone();
  const reduce = useReducedMotionSafe();
  if (phone || reduce) return <div className={className}>{children}</div>;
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

function useCopy() {
  const { locale } = useLanguage();
  return { locale, c: GALLERY[locale] };
}

function demoHref(href: string, locale: Locale) {
  return locale === "es" ? `${href}?lang=es` : href;
}

/* ------------------------------------------------------------------ Nav */

function Nav() {
  const { locale } = useLanguage();
  const { c } = useCopy();
  const [scrolled, setScrolled] = useState(false);
  // True from the first paint: the page opens on the navy hero, so the bar must not flash light
  // before hydration. The scroll check below corrects it at once anywhere else.
  const [onDark, setOnDark] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    // The bar takes on the tone of whatever is passing beneath it (checked at its mid-line).
    const on = () => {
      setScrolled(window.scrollY > 8);
      // Sample just below the bar, so the tone matches the section the reader actually sees.
      const nav = document.querySelector<HTMLElement>(".gx .nav");
      const probeY = (nav?.getBoundingClientRect().bottom ?? 52) + 2;
      const under = document.elementFromPoint(Math.min(window.innerWidth / 2, window.innerWidth - 8), probeY);
      setOnDark(Boolean(under?.closest("[data-nav-dark]")));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onScroll = () => setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuOpen]);
  const next = locale === "en" ? "es" : "en";
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${onDark ? " on-dark" : ""}${menuOpen ? " menu-open" : ""}`}>
      <div className="wrap nav-in">
        <a href="#top" className="nav-brand" aria-label={c.home}>
          <Wordmark className="" markClassName="h-[19px]" />
        </a>
        <nav className="nav-links" aria-label={c.navLabel}>
          <a href="#how">{c.how}</a>
          <a href="#why" className="nav-why-link">{c.whyNav}</a>
          <a href="#work">{c.work}</a>
          <a href="#compare">{c.compare}</a>
          <a href="#pricing">{c.pricing}</a>
        </nav>
        <div className="nav-actions">
          <a href="#why" className="nav-util nav-why">
            {c.whyNav}
          </a>
          <a
            href={locale === "en" ? "/es/" : "/"}
            className="nav-util"
            lang={next}
            hrefLang={next}
            aria-label={c.switchTo}
          >
            {c.switchCode}
          </a>
          <button type="button" className="nav-util login" onClick={() => setLoginOpen(true)} aria-label={c.login}>
            <Lock size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <a href={PREVIEW_CTA} className="pill sm">
            {c.preview}
          </a>
          <button
            type="button"
            className="nav-util nav-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? c.closeMenu : c.menu}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="nav-menu-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-menu" className="nav-sheet" aria-label={c.navLabel}>
          <a href="#how" onClick={() => setMenuOpen(false)}>
            {c.how}
          </a>
          <a href="#why" onClick={() => setMenuOpen(false)}>
            {c.whyNav}
          </a>
          <a href="#work" onClick={() => setMenuOpen(false)}>
            {c.work}
          </a>
          <a href="#compare" onClick={() => setMenuOpen(false)}>
            {c.compare}
          </a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>
            {c.pricing}
          </a>
          <a href={PREVIEW_CTA} className="pill" onClick={() => setMenuOpen(false)}>
            {c.cta}
          </a>
        </nav>
      ) : null}
      <ClientLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </header>
  );
}

/* ------------------------------------------------------------------ Hero */

const HERO_DEMO = DEMOS.find((d) => d.id === "restaurant")!;
const PHONE_DEMO = DEMOS.find((d) => d.id === "barbershop")!;

const START_SCALE = 0.74;

function Hero({ reduce }: { reduce: boolean }) {
  const { locale, c } = useCopy();
  const phone = usePhone();
  const still = reduce || phone;
  const shots = HERO_DEMO.shots[locale];
  const phoneShots = PHONE_DEMO.shots[locale];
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

  const s = <T,>(v: MotionValue<T>) => (still ? undefined : v);

  return (
    <section ref={ref} className={`hero dark${still ? " static" : ""}`} aria-labelledby="hero-title" data-nav-dark>
      <div className="hero-pin">
        {/* Slow drifting light: royal blue, warm sand and a peach, behind everything. */}
        <div className="hero-aurora" aria-hidden="true">
          <span className="hb hb1" />
          <span className="hb hb2" />
          <span className="hb hb3" />
        </div>
        <motion.div ref={copyRef} className="hero-copy" style={{ y: s(copyY), opacity: s(copyOpacity) }}>
          {/* `reduce` arrives after hydration; MotionConfig checks the OS setting before the first
              frame, so reduced-motion visitors never see the words rise (fades still play). */}
          <MotionConfig reducedMotion="user">
          {/* The reveal starts hidden in the server HTML; without JavaScript it would never play. */}
          <noscript>
            <style>{`.gx .hero-title .wword, .gx .hero-title .accent { transform: none !important; opacity: 1 !important; }`}</style>
          </noscript>
          <div className="wrap">
            <motion.p
              className="hero-chip"
              initial={still ? false : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            >
              <span className="hero-chip-dot" aria-hidden="true" />
              <strong>{c.chipStrong}</strong> <span>{c.chipRest}</span>
            </motion.p>
            <h1 id="hero-title" className="display hero-title">
              {/* Each word rises out of its own line mask, 50ms apart; the accent lands last and its
                  underline draws itself, so the eye ends on the accent. */}
              {c.words.map((w, i) => (
                <Fragment key={`${locale}-${i}`}>
                  <span className="wmask">
                    <motion.span
                      className="wword"
                      initial={still ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.2 + i * 0.05 }}
                    >
                      {w}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              ))}
              <span className="wmask accent-mask">
                <motion.span
                  className="accent"
                  initial={still ? false : { y: "45%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.2 + c.words.length * 0.05 + 0.05 }}
                >
                  {c.accent}
                  <svg className="swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="swoosh-g" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#D4A44C" />
                        <stop offset="0.55" stopColor="#E8C57A" />
                        <stop offset="1" stopColor="#1F8A65" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 17 C 70 6, 150 4, 296 12"
                      fill="none"
                      stroke="url(#swoosh-g)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={still ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}
                    />
                  </svg>
                </motion.span>
              </span>
            </h1>
            <motion.p
              className="lead"
              initial={still ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            >
              {c.leadBefore}
              <em>{c.leadEm}</em>
            </motion.p>
            <motion.div
              className="ctas"
              initial={still ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.82 }}
            >
              <a href={PREVIEW_CTA} className="pill hero-cta">
                {c.cta} <span aria-hidden="true">→</span>
              </a>
              <a href="#pricing" className="hero-price">
                {c.heroSecondary} <Chevron />
              </a>
            </motion.div>
            <motion.div
              className="hero-marquee"
              aria-label={c.marquee(c.businesses.join(", "))}
              role="img"
              initial={still ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 1.05 }}
            >
              <div className="hero-marquee-track" aria-hidden="true">
                {[0, 1].map((k) => (
                  <span key={k} className="hero-marquee-set">
                    {c.businesses.map((b) => (
                      <span key={b} className="hero-biz">
                        {b}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
          </MotionConfig>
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
                  src={phone ? shots.small : shots.full}
                  srcSet={`${shots.small} 640w, ${shots.full} 1280w`}
                  sizes="(max-width: 760px) 88vw, 980px"
                  width={shots.width}
                  height={shots.height}
                  alt={c.heroAlt(HERO_DEMO.business)}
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
                src={phoneShots.mobile.src}
                width={phoneShots.mobile.width}
                height={phoneShots.mobile.height}
                alt=""
                loading="lazy"
                style={{ y: s(phoneScreenY) }}
              />
            </div>
          </motion.div>
        </div>

        <motion.p className="hero-caption fine" style={{ opacity: s(captionOpacity) }}>
          {c.shown(HERO_DEMO.business, PHONE_DEMO.business)}
        </motion.p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Statement */

/*
 * "Win the search." One pinned scene the reader scrolls through:
 * a search is typed, three results land, the visitor's own business climbs past the
 * competition to #1, lights up, and a call comes in. The copy beside it says the same thing
 * in words. Reduced motion shows the finished state, unpinned.
 */
/** Row pitch in the results list, in px (row height + gap). Mirrors .sr-row in gallery.css. */
const ROW = 82;

function Statement({ reduce }: { reduce: boolean }) {
  const { c } = useCopy();
  const phone = usePhone();
  const rest = reduce || phone;
  const ref = useRef<HTMLElement>(null);
  const scene = useScene(ref);
  const still = useMotionValue(1);
  const p = rest ? still : scene;
  const SEARCH_QUERY = c.query;
  const RESULTS = c.results;

  const typed = useTransform(p, [0.02, 0.24], [0, 1]);
  const query = useTransform(typed, (v) => SEARCH_QUERY.slice(0, Math.round(v * SEARCH_QUERY.length)));
  const climb = useTransform(p, [0.4, 0.62], [0, 1]);
  const youY = useTransform(climb, [0, 1], [ROW * 2, 0]);
  const aY = useTransform(climb, [0, 1], [0, ROW]);
  const bY = useTransform(climb, [0, 1], [ROW, ROW * 2]);
  const rivals = useTransform(climb, [0, 1], [1, 0.42]);
  const youGlow = useTransform(p, [0.58, 0.68], [0, 1]);
  const rank = useTransform(climb, (v): string => (v < 0.34 ? "#3" : v < 0.67 ? "#2" : "#1"));
  const toastY = useTransform(p, [0.7, 0.8], [26, 0]);
  const toastO = useTransform(p, [0.7, 0.8], [0, 1]);
  const line2 = useTransform(p, [0.6, 0.72], [0, 1]);
  const line2Y = useTransform(p, [0.6, 0.72], [28, 0]);
  const sub = useTransform(p, [0.76, 0.88], [0, 1]);
  const ys = [aY, bY, youY];

  return (
    <section ref={ref} className={`statement dark${rest ? " static" : ""}`} aria-labelledby="statement-title" data-nav-dark>
      <div className="statement-pin">
        <div className="hero-aurora st-aurora" aria-hidden="true">
          <span className="hb hb1" />
          <span className="hb hb2" />
        </div>
        <div className="st-grid wrap">
          <div className="st-copy">
            <p className="eyebrow st-eyebrow">
              <span className="hero-chip-dot" aria-hidden="true" />
              {c.searchEyebrow}
            </p>
            <h2 id="statement-title" className="display st-title">
              {c.searchTitle}{" "}
              <motion.span className="st-win" style={{ opacity: rest ? 1 : line2, y: rest ? 0 : line2Y }}>
                {c.searchWin}
              </motion.span>
            </h2>
            <motion.p className="st-sub" style={{ opacity: rest ? 1 : sub }}>
              {c.searchSubBefore}
              <em>{c.searchSubEm}</em>
              {c.searchSubAfter}
            </motion.p>
          </div>

          <div className="st-card" aria-hidden="true">
            <div className="st-tabs">
              <span className="on">Google</span>
              <span>{c.mapsTab}</span>
              <span>{c.reviewsTab}</span>
            </div>
            <div className="st-search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <motion.span>{query}</motion.span>
              <span className="st-caret" />
            </div>
            <div className="st-results" style={{ height: ROW * 3 - 10 }}>
              {RESULTS.map((r, i) => (
                <Result key={r.id} r={r} i={i} p={p} y={ys[i]} dim={rivals} glow={youGlow} rank={rank} youLabel={c.thatsYou} callLabel={c.call} />
              ))}
            </div>
            <motion.div className="st-toast" style={{ y: rest ? 0 : toastY, opacity: rest ? 1 : toastO }}>
              <span className="st-toast-icon">
                <Phone size={16} strokeWidth={2.4} />
              </span>
              <span>
                <strong>{c.incoming}</strong>
                <small>{c.incomingSub}</small>
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Result({
  r,
  i,
  p,
  y,
  dim,
  glow,
  rank,
  youLabel,
  callLabel,
}: {
  r: { id: string; name: string; stars: string; meta: string; you: boolean };
  i: number;
  p: MotionValue<number>;
  y: MotionValue<number>;
  dim: MotionValue<number>;
  glow: MotionValue<number>;
  rank: MotionValue<string>;
  youLabel: string;
  callLabel: string;
}) {
  const inO = useTransform(p, [0.22 + i * 0.05, 0.3 + i * 0.05], [0, 1]);
  const inX = useTransform(p, [0.22 + i * 0.05, 0.3 + i * 0.05], [24, 0]);
  const opacity = useTransform([inO, dim] as MotionValue<number>[], ([a, d]: number[]) => (r.you ? a : a * d));
  const callScale = useTransform(glow, [0, 1], [0.8, 1]);
  const shadow = useTransform(glow, (g) =>
    r.you ? `0 0 0 ${1 + g * 0.5}px rgba(240,201,135,${0.25 + g * 0.65}), 0 18px 50px -12px rgba(240,201,135,${g * 0.7})` : "none",
  );
  return (
    <motion.div className={`sr-row${r.you ? " you" : ""}`} style={{ y, x: inX, opacity, boxShadow: shadow }}>
      <span className="sr-pin">{r.you ? <motion.span>{rank}</motion.span> : r.name[0]}</span>
      <span className="sr-text">
        <strong>
          {r.name}
          {r.you ? <em>{youLabel}</em> : null}
        </strong>
        <small>
          <b>★ {r.stars}</b> · {r.meta}
        </small>
      </span>
      {r.you ? (
        <motion.span className="sr-call" style={{ opacity: glow, scale: callScale }}>
          {callLabel}
        </motion.span>
      ) : null}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ Steps */

/** Set once the visitor has scrolled through the steps; the carousel stays swipeable after that. */
const STEPS_SEEN_KEY = "serma:steps-seen";

function Steps({ reduce }: { reduce: boolean }) {
  const { t } = useLanguage();
  const { c } = useCopy();
  const phone = usePhone();
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  /*
   * Two modes. First pass: the section pins and the reader's vertical scroll drives the cards
   * sideways, so the four steps are read in order. Once they have reached the end, the scene
   * hands control to the finger: the pin collapses, and the row becomes a native swipe carousel
   * with snap points. Scrolling back up the page now passes it in one screen instead of four.
   */
  const [free, setFree] = useState(false);
  const seen = useRef(false);
  const release = useRef<{ above: boolean; before: number; y: number } | null>(null);
  const p = useScene(ref);
  // Hold still for the first and last 8% so each end gets a beat to be read.
  const x = useTransform(p, [0.08, 0.92], [0, -distance]);
  const bar = useTransform(p, [0.08, 0.92], [0, 1]);
  const { scrollXProgress } = useScroll({ container: trackRef });

  useIsoLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(STEPS_SEEN_KEY)) setFree(true);
    } catch {
      /* storage blocked: start pinned */
    }
  }, []);

  useIsoLayoutEffect(() => {
    const el = trackRef.current;
    if (!el || free) return;
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [free]);

  // Watch for the end of the first pass, then release once the section is off screen,
  // so the collapse never happens under the reader's eyes.
  useEffect(() => {
    if (free || reduce || phone) return;
    const unsub = p.on("change", (v) => {
      if (v >= 0.97) seen.current = true;
    });
    const onScroll = () => {
      const sec = ref.current;
      if (!seen.current || !sec) return;
      const r = sec.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) return;
      release.current = { above: r.bottom <= 0, before: sec.offsetHeight, y: window.scrollY };
      try {
        sessionStorage.setItem(STEPS_SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
      setFree(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      unsub();
      window.removeEventListener("scroll", onScroll);
    };
  }, [free, reduce, phone, p]);

  // The section shrinks on release. If it sits above the viewport, pull the page up by the same
  // amount before the frame paints, so nothing under the reader's finger moves.
  useIsoLayoutEffect(() => {
    const r = release.current;
    const sec = ref.current;
    if (!free || !r || !sec) return;
    release.current = null;
    if (!r.above) return;
    const delta = r.before - sec.offsetHeight;
    const target = r.y - delta;
    // Chrome's scroll anchoring may already have made this correction; only do what is left.
    if (delta > 0 && Math.abs(window.scrollY - target) > 1) {
      const root = document.documentElement;
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo(0, target);
      root.style.scrollBehavior = prev;
    }
  }, [free]);

  const pinned = !reduce && !free && !phone;
  const items = t.included.items;
  return (
    <section
      id="how"
      ref={ref}
      className={`steps${reduce || phone ? " static" : ""}${free || phone ? " free" : ""}`}
      style={{ height: pinned ? `calc(100vh + ${distance * 1.15}px)` : undefined }}
      aria-labelledby="how-title"
    >
      <div className="steps-pin">
        <div className="wrap steps-head">
          <Rise>
            <p className="eyebrow">{c.howEyebrow}</p>
            <h2 id="how-title" className="h2 steps-title" style={{ marginTop: 10 }}>
              {c.howTitle}
              <br />
              {c.howTitle2}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <p className="lead">{c.howLead}</p>
          </Rise>
        </div>

        <motion.div
          ref={trackRef}
          className="track"
          style={{ x: pinned ? x : 0 }}
          tabIndex={free && !phone ? 0 : undefined}
          role={free && !phone ? "region" : undefined}
          aria-label={free && !phone ? c.stepsRegion : undefined}
        >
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
            <motion.span style={{ scaleX: reduce ? 1 : free ? scrollXProgress : bar }} />
          </div>
          {free && !phone ? (
            <p className="swipe-hint fine" aria-hidden="true">
              {c.swipe} <Chevron />
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Why */

const WHY_MARKS = [
  { Icon: PhoneMissed, tone: "gold" },
  { Icon: CalendarClock, tone: "emerald" },
  { Icon: Star, tone: "gold" },
  { Icon: Globe, tone: "emerald" },
] as const;

function Why() {
  const { c } = useCopy();
  return (
    <section id="why" className="tile why dark" aria-labelledby="why-title" data-nav-dark>
      <span id="why-serma" className="anchor-alias" aria-hidden="true" />
      <div className="why-aurora" aria-hidden="true">
        <span className="why-blob b1" />
        <span className="why-blob b2" />
        <span className="why-blob b3" />
      </div>
      <div className="wrap">
        <Rise className="center">
          <p className="eyebrow">{c.whyEyebrow}</p>
          <h2 id="why-title" className="h2" style={{ marginTop: 10 }}>
            {c.whyTitle}
          </h2>
          <p className="lead" style={{ marginTop: 16 }}>
            {c.whyLead}
          </p>
        </Rise>
        <div className="why-grid">
          {c.whyRows.map((row, i) => {
            const mark = WHY_MARKS[i] ?? WHY_MARKS[0];
            const Icon = mark.Icon;
            return (
              <Rise key={row.leak}>
                <article className={`why-card tone-${mark.tone}`}>
                  <div className="why-card-top">
                    <span className="why-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <span className="why-tag">{row.tag}</span>
                  </div>
                  <p className="why-kicker">{c.whyLeak}</p>
                  <h3>{row.leak}</h3>
                  <p className="why-kicker fix">{c.whyFix}</p>
                  <p>{row.fix}</p>
                </article>
              </Rise>
            );
          })}
        </div>
        <p className="why-roi">{c.whyRoi}</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Services */

function Services() {
  const { c } = useCopy();
  const [tab, setTab] = useState<string>(c.services[0].id);
  const active = c.services.find((s) => s.id === tab) ?? c.services[0];
  return (
    <section id="services" className="tile parchment services" aria-labelledby="services-title">
      <span id="how-we-bring-clients" className="anchor-alias" aria-hidden="true" />
      <div className="wrap">
        <Rise className="center">
          <p className="eyebrow">{c.servicesEyebrow}</p>
          <h2 id="services-title" className="h2" style={{ marginTop: 10 }}>
            {c.servicesTitle}
          </h2>
          <p className="lead" style={{ marginTop: 16 }}>
            {c.servicesLead}
          </p>
        </Rise>
        <div className="svc-tabs" role="tablist" aria-label={c.servicesTabsLabel}>
          {c.services.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              id={`svc-tab-${s.id}`}
              aria-selected={tab === s.id}
              aria-controls={`svc-panel-${s.id}`}
              className={tab === s.id ? "on" : undefined}
              onClick={() => setTab(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="svc-panel" role="tabpanel" id={`svc-panel-${active.id}`} aria-labelledby={`svc-tab-${active.id}`}>
          {active.items.map((item) => (
            <article key={item.name} className="svc-card">
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Work */

/** Where each photo's subject sits, so the crop keeps it (the copy sits over the top third). */
const FOCUS: Partial<Record<DemoId, string>> = { restaurant: "50% 78%", barbershop: "50% 40%" };

function WorkTile({ id, wide }: { id: DemoId; wide?: boolean }) {
  const { locale, c } = useCopy();
  const phone = usePhone();
  const demo = DEMOS.find((d) => d.id === id)!;
  const niche = NICHES.find((n) => n.id === id);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The photo drifts slower than the page: the tile is a window, the photo is behind it.
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.12, 1.02]);
  const photo = (
    <img
      src={asset(`/media/work/${id}/hero-wide-v1-640.webp`)}
      srcSet={`${asset(`/media/work/${id}/hero-wide-v1-640.webp`)} 640w, ${asset(`/media/work/${id}/hero-wide-v1.webp`)} 1600w, ${asset(`/media/work/${id}/hero-wide-v1-2560.webp`)} 2560w`}
      sizes={wide ? "100vw" : "(max-width: 760px) 100vw, 50vw"}
      alt=""
      loading="lazy"
      style={{ objectPosition: FOCUS[id] }}
    />
  );
  return (
    <article ref={ref} className={`work-tile${wide ? " wide" : ""}`} data-nav-dark>
      {phone ? <div className="photo">{photo}</div> : <motion.div className="photo" style={{ y, scale }}>{photo}</motion.div>}
      <Rise className="work-copy">
        <p className="kicker">
          {c.demo} · {demo.tag[locale]}
        </p>
        <h3 className="h2">{demo.business}</h3>
        {niche ? <p className="sub">{niche.tagline[locale]}</p> : null}
        <div className="ctas">
          <a href={demoHref(demo.href, locale)} className="pill sm" style={{ minHeight: 44, fontSize: 15 }}>
            {c.visit}
          </a>
          <a href={PREVIEW_CTA} className="link">
            {c.wantOne} <Chevron />
          </a>
        </div>
      </Rise>
    </article>
  );
}

function Work() {
  const { c } = useCopy();
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="tile work-head center" style={{ paddingBottom: 56 }}>
        <Rise className="wrap">
          <p className="eyebrow">{c.workEyebrow}</p>
          <h2 id="work-title" className="h2" style={{ marginTop: 10 }}>
            {c.workTitle}
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            {c.workLead}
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
  const { c: g } = useCopy();
  const c = t.compare;
  const rows = c.rows;
  const mark = (yes: boolean) =>
    yes ? (
      <span className="yes" aria-label={g.yes}>
        <Check size={20} />
      </span>
    ) : (
      <span className="no" aria-label={g.no}>
        —
      </span>
    );
  return (
    <section id="compare" className="tile compare-band" aria-labelledby="compare-title">
      <div className="wrap" style={{ maxWidth: 1000 }}>
        <Rise className="center">
          <p className="eyebrow">{g.compareEyebrow}</p>
          <h2 id="compare-title" className="h2" style={{ marginTop: 10 }}>
            {g.compareTitle}
            <br />
            {g.compareTitle2}
          </h2>
        </Rise>
        <Rise delay={0.1}>
          <div className="compare-cards">
            {rows.map((r) => (
              <article key={r.feature} className="compare-card">
                <h3>{r.feature}</h3>
                <ul>
                  {c.others.map((o, i) => (
                    <li key={o.name}>
                      <span>{o.name}</span>
                      {mark(r.others[i])}
                    </li>
                  ))}
                  <li className="us">
                    <span>{c.us.name}</span>
                    {mark(true)}
                  </li>
                </ul>
              </article>
            ))}
            <article className="compare-card price">
              <h3>{c.priceLabel}</h3>
              <ul>
                {c.others.map((o, i) => (
                  <li key={o.name}>
                    <span>{o.name}</span>
                    <span>{c.prices[i]}</span>
                  </li>
                ))}
                <li className="us">
                  <span>{c.us.name}</span>
                  <strong>{g.fromPrice}</strong>
                </li>
              </ul>
            </article>
          </div>
          <div className="compare" role="table" aria-label={g.compareTable}>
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
              <strong style={{ fontWeight: 600 }}>{g.fromPrice}</strong>
            </div>
          </div>
        </Rise>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Pricing */

/**
 * The build fee, explained once under the packages. No number on purpose: it is sized to the
 * business. The meter fills left to right as it scrolls in and three example businesses light up
 * along it, so "it depends" reads as a scale, not a dodge. Each label owns a third of the meter,
 * so they can wrap but never overlap, however narrow the screen.
 */
function BuildFee() {
  const { locale, c } = useCopy();
  const reduce = useReducedMotionSafe();
  const phone = usePhone();
  const still = reduce || phone;
  return (
    <Rise className="fee-card">
      <div className="fee-copy">
        <p className="fee-eyebrow">{c.feeEyebrow}</p>
        <h3 className="h3">{c.feeTitle}</h3>
        <p className="fee-body">{BUILD_FEE.body[locale]}</p>
      </div>
      <motion.div
        className="fee-scale"
        aria-hidden="true"
        initial={still ? false : "off"}
        whileInView="on"
        viewport={{ once: true, amount: 0.7 }}
      >
        <div className="fee-track">
          <motion.span
            className="fee-fill"
            variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
            transition={{ duration: still ? 0 : 1.6, ease: EASE }}
          />
        </div>
        {c.feeStops.map((stop) => (
          <motion.span
            key={stop.label}
            className="fee-stop"
            style={{ left: `${stop.at * 100}%` }}
            variants={{ off: { opacity: 0.25, y: 6 }, on: { opacity: 1, y: 0 } }}
            transition={{ duration: still ? 0 : 0.5, ease: EASE, delay: still ? 0 : stop.at * 1.6 }}
          >
            <span className="fee-dot" />
            <strong>{stop.label}</strong>
            <span>{stop.note}</span>
          </motion.span>
        ))}
        <div className="fee-ends">
          <span>{c.smaller}</span>
          <span>{c.bigger}</span>
        </div>
      </motion.div>
    </Rise>
  );
}

/**
 * Cards lean toward the pointer and a soft light follows it. Fine pointers only; one listener
 * on the grid, CSS variables do the rest, so React never re-renders on pointer move.
 */
function useCardLight() {
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const card = (e.target as HTMLElement).closest<HTMLElement>(".plan");
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    card.style.setProperty("--rx", `${(px - 0.5) * 6}deg`);
    card.style.setProperty("--ry", `${(0.5 - py) * 5}deg`);
  };
  const onPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.querySelectorAll<HTMLElement>(".plan").forEach((c) => {
      c.style.setProperty("--rx", "0deg");
      c.style.setProperty("--ry", "0deg");
    });
  };
  return { onPointerMove, onPointerLeave };
}

/** A package picked on a card or built in the plan builder; the summary rides into the enquiry form. */
type Pick = { tier: Tier; summary?: string };

function Pricing({ onChoose }: { onChoose: (pick: Pick) => void }) {
  const { locale, c } = useCopy();
  const phone = usePhone();
  const light = useCardLight();
  const tiers = phone ? [...TIERS].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))) : TIERS;
  // Local Growth by default: most visitors keep the default, and it is the recommended plan.
  const [builderPlan, setBuilderPlan] = useState<Tier["id"]>("local");
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [once, setOnce] = useState<OnceId[]>([]);
  const [retention, setRetention] = useState<RetentionId>("rebooking");
  return (
    <section id="pricing" className="tile dark pricing-x" aria-labelledby="pricing-title" data-nav-dark>
      {/* Slow drifting light behind the cards: navy, royal blue and a warm sand. */}
      <div className="aurora" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <div className="wrap">
        <Rise className="center">
          <p className="eyebrow">{c.pricingEyebrow}</p>
          <h2 id="pricing-title" className="h2" style={{ marginTop: 10 }}>
            {c.pricingTitle}
            <br />
            <span className="glow-text">{c.pricingTitle2}</span>
          </h2>
          <p className="bridge">{c.pricingLead}</p>
        </Rise>

        <div data-pricing-board>
          <div className="plans" onPointerMove={light.onPointerMove} onPointerLeave={light.onPointerLeave}>
            {tiers.map((tier, i) => (
              <Rise key={tier.id} delay={i * 0.1} className="plan-cell">
                <div className={`plan${tier.featured ? " featured" : ""}`}>
                  {tier.featured ? <span className="plan-ring" aria-hidden="true" /> : null}
                  <span className="plan-light" aria-hidden="true" />
                  {tier.featured ? <span className="flag">{c.popular}</span> : null}
                  <h3 className="h3 plan-name">
                    {tier.name[locale]}
                    {tier.kicker ? <span className="kicker">{tier.kicker[locale]}</span> : null}
                  </h3>
                  <p className="tagline">{tier.tagline[locale]}</p>
                  <p className="best-for">{tier.bestFor[locale]}</p>
                  <div className="price">
                    {tier.price.from ? <span className="from">{c.from.toLowerCase()}</span> : null}
                    <span className="amt tabular">{usd(tier.price.amount)}</span>
                    <span className="per">{c.perMo}</span>
                  </div>
                  <p className="terms">
                    <span className="block fee-line">{BUILD_FEE.line[locale]}</span>
                    <span className="block">{c.term(PLAN.termMonths)}</span>
                  </p>
                  <p className="closer">{tier.closer ? tier.closer[locale] : ""}</p>
                  <div className="plan-actions">
                    <a href={PREVIEW_CTA} className="pill glow" onClick={() => {
                        setBuilderPlan(tier.id);
                        onChoose({ tier });
                      }}>
                      {c.choose}
                    </a>
                    <a
                      href={STRIPE_PAY[tier.id]}
                      className="plan-pay"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.payHint} ${tier.name[locale]}`}
                    >
                      {c.payHint}
                    </a>
                  </div>
                  <ul>
                    {tier.inherits ? (
                      <li className="inherits">
                        <span>{tier.inherits[locale]}</span>
                      </li>
                    ) : null}
                    {tier.features.map((f) => (
                      <li key={f.en} className={f.excluded ? "excluded" : undefined}>
                        {f.excluded ? <Dash /> : <Check />}
                        <span>{f[locale]}</span>
                        {f.soon ? <span className="soon">{c.soon}</span> : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </Rise>
            ))}
          </div>
        </div>

        <PlanBuilder
          locale={locale}
          plan={builderPlan}
          onPlan={setBuilderPlan}
          addons={addons}
          onAddons={setAddons}
          once={once}
          onOnce={setOnce}
          retention={retention}
          onRetention={setRetention}
          href={PREVIEW_CTA}
          onSend={(tier, summary) => onChoose({ tier, summary })}
        />

        <BuildFee />
        <ReferralBand locale={locale} />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Finale */

function Finale() {
  const { c } = useCopy();
  const phone = usePhone();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const photo = (
    <img
      src={asset("/media/work/barbershop/hero-wide-v1-640.webp")}
      srcSet={`${asset("/media/work/barbershop/hero-wide-v1-640.webp")} 640w, ${asset("/media/work/barbershop/hero-wide-v1.webp")} 1600w`}
      sizes="100vw"
      alt=""
      loading="lazy"
    />
  );
  return (
    <section ref={ref} className="finale" aria-labelledby="finale-title" data-nav-dark>
      {phone ? <div className="photo">{photo}</div> : <motion.div className="photo" style={{ scale }}>{photo}</motion.div>}
      <Rise className="narrow">
        <h2 id="finale-title" className="display" style={{ fontSize: "clamp(40px, 6.4vw, 80px)" }}>
          {c.finaleTitle}
          <br />
          {c.finaleTitle2}
        </h2>
        <p className="lead" style={{ color: "rgba(244,236,221,0.88)", marginTop: 20 }}>
          {c.finaleLead}
        </p>
        <div className="ctas" style={{ marginTop: 30 }}>
          <a href={PREVIEW_CTA} className="pill" style={{ background: "var(--canvas)", color: "var(--ink)" }}>
            {c.cta}
          </a>
        </div>
        <p style={{ marginTop: 14, fontSize: 13, color: "rgba(244,236,221,0.8)" }}>{c.finaleNote}</p>
      </Rise>
    </section>
  );
}

/* ------------------------------------------------------------------ Enquire */

function Enquire({ pick }: { pick: Pick | null }) {
  const plan = pick?.tier ?? null;
  const { t, locale } = useLanguage();
  const { c } = useCopy();
  const p = t.pricing;
  const phone = siteConfig.contactPhone;
  return (
    <section id="enquire" className="tile dark enquire" aria-labelledby="enquire-title" data-nav-dark>
      <div className="wrap enquire-grid">
        <Rise className="enquire-copy">
          <p className="eyebrow">{c.enquireEyebrow}</p>
          <h2 id="enquire-title" className="h2" style={{ marginTop: 10 }}>
            {c.enquireTitle}
          </h2>
          <p className="lead" style={{ marginTop: 18 }}>
            {c.enquireLead}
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
                  {fill(p.selected, { plan: plan.name[locale] })}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </div>
          <EnquiryForm prefill={pick ? (pick.summary ?? fill(p.prefill, { plan: pick.tier.name[locale] })) : undefined} />
        </Rise>
      </div>
    </section>
  );
}

function Footer() {
  const { locale, c } = useCopy();
  return (
    <footer className="foot">
      <div className="wrap">
        <p className="foot-note">{c.footNote}</p>
        <div className="foot-cols">
          <div>
            <h4>{c.websites}</h4>
            <a href="#how">{c.how}</a>
            <a href="#pricing">{c.pricing}</a>
            <a href="#compare">{c.compare}</a>
          </div>
          <div>
            <h4>{c.work}</h4>
            {DEMOS.slice(0, 3).map((d) => (
              <a key={d.id} href={demoHref(d.href, locale)}>
                {d.business}
              </a>
            ))}
          </div>
          <div>
            <h4>&nbsp;</h4>
            {DEMOS.slice(3).map((d) => (
              <a key={d.id} href={demoHref(d.href, locale)}>
                {d.business}
              </a>
            ))}
          </div>
          <div>
            <h4>{c.legal}</h4>
            <a href={localeHref("/privacy/", locale)}>{c.privacy}</a>
            <a href={localeHref("/terms/", locale)}>{c.terms}</a>
            <a href={localeHref("/disclaimer/", locale)}>{c.disclaimer}</a>
          </div>
        </div>
        <div className="foot-legal">
          <span>
            © {new Date().getFullYear()} SermaWebDesign. {c.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}

function Dock() {
  const { c } = useCopy();
  const phone = siteConfig.contactPhone;
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".hero");
    const enquire = document.getElementById("enquire");
    const pricing = document.getElementById("pricing");
    const foot = document.querySelector(".foot");
    const seen = new Set<Element>();
    let heroVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === hero) heroVisible = e.isIntersecting;
          else if (e.isIntersecting) seen.add(e.target);
          else seen.delete(e.target);
        }
        setShow(!heroVisible && seen.size === 0);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    if (hero) io.observe(hero);
    if (enquire) io.observe(enquire);
    if (pricing) io.observe(pricing);
    if (foot) io.observe(foot);
    return () => io.disconnect();
  }, []);
  if (!show) return null;
  return (
    <div className="dock">
      <a href={PREVIEW_CTA} className="pill">
        {c.dockPreview}
      </a>
      {phone ? (
        <a href={`tel:${phone.e164}`} className="dock-call">
          <Phone size={18} strokeWidth={2.2} aria-hidden="true" />
          {c.dockCall}
        </a>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ Page */

export function GalleryPreview() {
  const reduce = useReducedMotionSafe();
  const [pick, setPick] = useState<Pick | null>(null);

  return (
    <NicheProvider>
      <div className="gx" id="top">
        <BootLoaderReady />
        <Nav />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          <Hero reduce={reduce} />
          <Statement reduce={reduce} />
          <Steps reduce={reduce} />
          <Why />
          <Services />
          <Work />
          <Compare />
          <Pricing onChoose={setPick} />
          <Finale />
          <Enquire pick={pick} />
        </main>
        <Footer />
        <Dock />
      </div>
    </NicheProvider>
  );
}
