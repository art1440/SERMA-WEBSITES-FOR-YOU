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
import { Lock, Mail, Phone } from "lucide-react";
import { BootLoaderReady } from "@/components/layout/BootLoaderReady";
import { ClientLoginModal } from "@/components/layout/ClientLoginModal";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { ExtrasRail } from "@/components/preview/ExtrasRail";
import { PlanBuilder } from "@/components/preview/PlanBuilder";
import { ReferralBand } from "@/components/preview/ReferralBand";
import { Wordmark } from "@/components/ui/Wordmark";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { NicheProvider } from "@/context/NicheContext";
import { DEMOS, type DemoId } from "@/data/demos";
import { NICHES } from "@/data/niches";
import { BUILD_FEE, PLAN, TIERS, usd, type AddonId, type OnceId, type Tier } from "@/data/pricing";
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
  // True from the first paint: the page opens on the navy hero, so the bar must not flash light
  // before hydration. The scroll check below corrects it at once anywhere else.
  const [onDark, setOnDark] = useState(true);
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

/** The headline, word by word; "stand out." is set apart as the accent. */
const HERO_WORDS = ["Premium", "websites", "that", "really", "make", "your", "business"];
/** The marquee under the buttons: proof, at a glance, that it is for any business. */
const HERO_BUSINESSES = [
  "Barbershops",
  "Food trucks",
  "Beauty salons",
  "Restaurants",
  "Contractors",
  "Auto shops",
  "Bakeries",
  "Gyms",
  "Cleaning services",
  "Nail studios",
  "Landscapers",
  "Coffee shops",
];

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
    <section ref={ref} className={`hero dark${reduce ? " static" : ""}`} aria-labelledby="hero-title" data-nav-dark>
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
              initial={reduce ? false : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            >
              <span className="hero-chip-dot" aria-hidden="true" />
              <strong>For all types of businesses.</strong> <span>If your business runs on customers, we can build your website.</span>
            </motion.p>
            <h1 id="hero-title" className="display hero-title">
              {/* Each word rises out of its own line mask, 50ms apart; the accent lands last and its
                  underline draws itself, so the eye ends on "stand out." */}
              {HERO_WORDS.map((w, i) => (
                <Fragment key={i}>
                  <span className="wmask">
                    <motion.span
                      className="wword"
                      initial={reduce ? false : { y: "105%" }}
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
                  initial={reduce ? false : { y: "45%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.2 + HERO_WORDS.length * 0.05 + 0.05 }}
                >
                  stand out.
                  <svg className="swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="swoosh-g" x1="0" x2="1" y1="0" y2="0">
                        <stop offset="0" stopColor="#f0c987" />
                        <stop offset="0.55" stopColor="#ffb38a" />
                        <stop offset="1" stopColor="#7fa2ff" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 17 C 70 6, 150 4, 296 12"
                      fill="none"
                      stroke="url(#swoosh-g)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={reduce ? false : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.95 }}
                    />
                  </svg>
                </motion.span>
              </span>
            </h1>
            <motion.p
              className="lead"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.7 }}
            >
              We write it, design it and build it for you. <em>You see it finished before you pay anything.</em>
            </motion.p>
            <motion.div
              className="ctas"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.82 }}
            >
              <a href={PREVIEW_CTA} className="pill hero-cta">
                Get your free preview <span aria-hidden="true">→</span>
              </a>
              <a href="#pricing" className="hero-price">
                From <strong>{usd(TIERS[0].price.amount)}</strong>/mo <Chevron />
              </a>
            </motion.div>
            <motion.div
              className="hero-marquee"
              aria-label={`We build for ${HERO_BUSINESSES.join(", ")} and more.`}
              role="img"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 1.05 }}
            >
              <div className="hero-marquee-track" aria-hidden="true">
                {[0, 1].map((k) => (
                  <span key={k} className="hero-marquee-set">
                    {HERO_BUSINESSES.map((b) => (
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

/*
 * "Win the search." One pinned scene the reader scrolls through:
 * a search is typed, three results land, the visitor's own business climbs past the
 * competition to #1, lights up, and a call comes in. The copy beside it says the same thing
 * in words. Reduced motion shows the finished state, unpinned.
 */
const SEARCH_QUERY = "barbershop near me";
const RESULTS = [
  { id: "a", name: "The shop down the street", stars: "3.8", meta: "No website", you: false },
  { id: "b", name: "Another place in town", stars: "4.1", meta: "Site from 2014, not mobile", you: false },
  { id: "you", name: "Your business", stars: "4.9", meta: "Fast new site · Open now", you: true },
];
/** Row pitch in the results list, in px (row height + gap). Mirrors .sr-row in gallery.css. */
const ROW = 82;

function Statement({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const scene = useScene(ref);
  const still = useMotionValue(1);
  const p = reduce ? still : scene;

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
    <section ref={ref} className={`statement dark${reduce ? " static" : ""}`} aria-labelledby="statement-title" data-nav-dark>
      <div className="statement-pin">
        <div className="hero-aurora st-aurora" aria-hidden="true">
          <span className="hb hb1" />
          <span className="hb hb2" />
        </div>
        <div className="st-grid wrap">
          <div className="st-copy">
            <p className="eyebrow st-eyebrow">
              <span className="hero-chip-dot" aria-hidden="true" />
              Right now, near you
            </p>
            <h2 id="statement-title" className="display st-title">
              Someone is searching for exactly what you sell.{" "}
              <motion.span className="st-win" style={{ opacity: line2, y: line2Y }}>
                Make sure they find you.
              </motion.span>
            </h2>
            <motion.p className="st-sub" style={{ opacity: sub }}>
              We build the website that wins that search, so they call <em>you</em>, not the shop down the street. And
              you don&rsquo;t pay a cent until you&rsquo;ve seen it and said yes.
            </motion.p>
          </div>

          <div className="st-card" aria-hidden="true">
            <div className="st-tabs">
              <span className="on">Google</span>
              <span>Maps</span>
              <span className="ai">✦ AI answers</span>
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
                <Result key={r.id} r={r} i={i} p={p} y={ys[i]} dim={rivals} glow={youGlow} rank={rank} />
              ))}
            </div>
            <motion.div className="st-toast" style={{ y: toastY, opacity: toastO }}>
              <span className="st-toast-icon">
                <Phone size={16} strokeWidth={2.4} />
              </span>
              <span>
                <strong>Incoming call</strong>
                <small>A new customer found you · just now</small>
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
}: {
  r: (typeof RESULTS)[number];
  i: number;
  p: MotionValue<number>;
  y: MotionValue<number>;
  dim: MotionValue<number>;
  glow: MotionValue<number>;
  rank: MotionValue<string>;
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
          {r.you ? <em>That&rsquo;s you</em> : null}
        </strong>
        <small>
          <b>★ {r.stars}</b> · {r.meta}
        </small>
      </span>
      {r.you ? <motion.span className="sr-call" style={{ opacity: glow, scale: callScale }}>Call</motion.span> : null}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ Steps */

/** Set once the visitor has scrolled through the steps; the carousel stays swipeable after that. */
const STEPS_SEEN_KEY = "serma:steps-seen";

function Steps({ reduce }: { reduce: boolean }) {
  const { t } = useLanguage();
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
    if (free || reduce) return;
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
  }, [free, reduce, p]);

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

  const pinned = !reduce && !free;
  const items = t.included.items;
  return (
    <section
      id="how"
      ref={ref}
      className={`steps${reduce ? " static" : ""}${free ? " free" : ""}`}
      style={{ height: pinned ? `calc(100vh + ${distance * 1.15}px)` : undefined }}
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

        <motion.div
          ref={trackRef}
          className="track"
          style={{ x: pinned ? x : 0 }}
          tabIndex={free ? 0 : undefined}
          role={free ? "region" : undefined}
          aria-label={free ? "The four steps. Swipe or scroll sideways." : undefined}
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
          {free ? (
            <p className="swipe-hint fine" aria-hidden="true">
              Swipe to see all four <Chevron />
            </p>
          ) : null}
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
              <strong style={{ fontWeight: 600 }}>From {usd(TIERS[0].price.amount)}/mo</strong>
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
const FEE_STOPS = [
  { at: 1 / 6, label: "Food truck", note: "one menu" },
  { at: 0.5, label: "Barbershop", note: "a few services" },
  { at: 5 / 6, label: "Salon", note: "10 services + booking" },
] as const;

function BuildFee() {
  const reduce = useReducedMotionSafe();
  return (
    <Rise className="fee-card">
      <div className="fee-copy">
        <p className="fee-eyebrow">One-time build fee</p>
        <h3 className="h3">Sized to your business, not a fixed price.</h3>
        <p className="fee-body">{BUILD_FEE.body.en}</p>
      </div>
      <motion.div
        className="fee-scale"
        aria-hidden="true"
        initial={reduce ? false : "off"}
        whileInView="on"
        viewport={{ once: true, amount: 0.7 }}
      >
        <div className="fee-track">
          <motion.span
            className="fee-fill"
            variants={{ off: { scaleX: 0 }, on: { scaleX: 1 } }}
            transition={{ duration: 1.6, ease: EASE }}
          />
        </div>
        {FEE_STOPS.map((stop) => (
          <motion.span
            key={stop.label}
            className="fee-stop"
            style={{ left: `${stop.at * 100}%` }}
            variants={{ off: { opacity: 0.25, y: 6 }, on: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.5, ease: EASE, delay: stop.at * 1.6 }}
          >
            <span className="fee-dot" />
            <strong>{stop.label}</strong>
            <span>{stop.note}</span>
          </motion.span>
        ))}
        <div className="fee-ends">
          <span>Smaller build</span>
          <span>Bigger build</span>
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
  const light = useCardLight();
  // Growth by default: most visitors keep the default, and it is the best value.
  const [builderPlan, setBuilderPlan] = useState<Tier["id"]>("growth");
  // Shared with the extras strip under the cards, so a tap there lands in the builder.
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [once, setOnce] = useState<OnceId[]>([]);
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
          <p className="eyebrow">Pricing</p>
          <h2 id="pricing-title" className="h2" style={{ marginTop: 10 }}>
            Pick your package.
            <br />
            <span className="glow-text">Pay only when you love it.</span>
          </h2>
          <p className="bridge">
            Simple monthly plans. Every site also has a one-time build fee, and that depends on your business.
          </p>
        </Rise>

        <div data-pricing-board>
          <div className="plans" onPointerMove={light.onPointerMove} onPointerLeave={light.onPointerLeave}>
            {TIERS.map((tier, i) => (
              <Rise key={tier.id} delay={i * 0.1} className="plan-cell">
                <div className={`plan${tier.featured ? " featured" : ""}`}>
                  {tier.featured ? <span className="plan-ring" aria-hidden="true" /> : null}
                  <span className="plan-light" aria-hidden="true" />
                  {tier.featured ? <span className="flag">Most popular</span> : null}
                  <h3 className="h3 plan-name">
                    {tier.name.en}
                    {tier.kicker ? <span className="kicker">{tier.kicker.en}</span> : null}
                  </h3>
                  <p className="tagline">{tier.tagline.en}</p>
                  <p className="best-for">{tier.bestFor.en}</p>
                  <div className="price">
                    {tier.price.from ? <span className="from">from</span> : null}
                    <span className="amt tabular">{usd(tier.price.amount)}</span>
                    <span className="per">/mo</span>
                  </div>
                  <p className="terms">
                    <span className="block fee-line">{BUILD_FEE.line.en}</span>
                    <span className="block">{PLAN.termMonths}-month plan. Month to month available.</span>
                  </p>
                  <p className="closer">{tier.closer ? tier.closer.en : ""}</p>
                  <a href={PREVIEW_CTA} className={`pill${tier.featured ? " glow" : " ghost"}`} onClick={() => {
                      setBuilderPlan(tier.id);
                      onChoose({ tier });
                    }}>
                    {tier.cta?.en ?? `Choose ${tier.name.en}`}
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
                </div>
              </Rise>
            ))}
          </div>
        </div>

        {/* Every extra, right under the prices: tap one and it lands in the builder below. */}
        <ExtrasRail plan={builderPlan} addons={addons} onAddons={setAddons} once={once} onOnce={setOnce} href="#build" />

        <PlanBuilder
          plan={builderPlan}
          onPlan={setBuilderPlan}
          addons={addons}
          onAddons={setAddons}
          once={once}
          onOnce={setOnce}
          href={PREVIEW_CTA}
          onSend={(tier, summary) => onChoose({ tier, summary })}
        />

        <BuildFee />
        <ReferralBand />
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

function Enquire({ pick }: { pick: Pick | null }) {
  const plan = pick?.tier ?? null;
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
          <EnquiryForm prefill={pick ? (pick.summary ?? fill(p.prefill, { plan: pick.tier.name.en })) : undefined} />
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
          Demo sites shown are examples of our work; the businesses in them are fictional. Prices in US dollars. Plans run 12
          months, 24 months or month to month, counted from the date of your first payment. See the terms.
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
          <Work />
          <Compare />
          <Pricing onChoose={setPick} />
          <Finale />
          <Enquire pick={pick} />
        </main>
        <Footer />
      </div>
    </NicheProvider>
  );
}
