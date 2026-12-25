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
import { Fragment, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { CalendarClock, Globe, Lock, Mail, Phone, PhoneMissed, Star } from "lucide-react";
import { BootLoaderReady } from "@/components/layout/BootLoaderReady";
import { ClientLoginModal } from "@/components/layout/ClientLoginModal";
import { LanguageModal } from "@/components/layout/LanguageModal";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { CostCompare } from "@/components/preview/CostCompare";
import { GalleryFaq } from "@/components/preview/GalleryFaq";
import { PilotStrip } from "@/components/preview/PilotStrip";
import { PlanBuilder } from "@/components/preview/PlanBuilder";
import { ReferralBand } from "@/components/preview/ReferralBand";
import { Wordmark } from "@/components/ui/Wordmark";
import { GALLERY, type GalleryCopy } from "@/components/preview/galleryCopy";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { NicheProvider } from "@/context/NicheContext";
import { DEMOS, type DemoId } from "@/data/demos";
import { barbershop } from "@/data/demos/barbershop";
import { beauty } from "@/data/demos/beauty";
import { contractor } from "@/data/demos/contractor";
import { restaurant } from "@/data/demos/restaurant";
import { salon } from "@/data/demos/salon";
import { service } from "@/data/demos/service";
import { BUILD_FEE, STRIPE_PAY, TIERS, approxPerDay, usd, type AddonId, type OnceId, type RetentionId, type Tier } from "@/data/pricing";
import { fill, type Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { writeLangPref } from "@/lib/langPref";
import { localeHref } from "@/lib/localeHref";
import { MOTION } from "@/lib/motion";
import { useFocusTrap } from "@/lib/useFocusTrap";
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
  // True from the first paint only when a dark band sits under the bar. The hero is now
  // light alabaster, so the bar starts in its light treatment until a dark section arrives.
  const [onDark, setOnDark] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuScrollY = useRef(0);
  const menuHash = useRef("");
  const unlockPageScroll = () => {
    const html = document.documentElement;
    html.style.overflow = "";
    document.body.style.overflow = "";
    html.classList.remove("gx-menu-open");
  };
  const restoreMenuScroll = () => {
    if (location.hash !== menuHash.current) return;
    const y = menuScrollY.current;
    window.scrollTo(0, y);
    requestAnimationFrame(() => window.scrollTo(0, y));
  };
  const uncoverPage = () => {
    for (const el of document.querySelectorAll<HTMLElement>("#main, .gx footer, .gx .dock, a[href='#main']")) {
      el.inert = false;
    }
  };
  const closeMenu = () => {
    // Unlock and uncover before the browser follows a hash, otherwise the jump is swallowed.
    unlockPageScroll();
    uncoverPage();
    setMenuOpen(false);
  };
  const openMenu = () => {
    menuScrollY.current = window.scrollY;
    menuHash.current = location.hash;
    setMenuOpen(true);
  };
  const onMenuAnchor = (e: MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute("href") ?? "";
    if (!href.startsWith("#")) {
      closeMenu();
      return;
    }
    // The sheet unmounts on click, which can cancel the browser's hash jump. Drive the scroll ourselves.
    // Record the history entry before closeMenu removes the spacer, which can clamp a bottom scroll.
    e.preventDefault();
    if (location.hash !== href) history.pushState(null, "", href);
    closeMenu();
    const id = href.slice(1);
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    });
  };
  useFocusTrap(headerRef, menuOpen, closeMenu);
  useEffect(() => {
    // The bar takes on the tone of whatever is passing beneath it (checked at its mid-line).
    const on = () => {
      setScrolled(window.scrollY > 8);
      // The open phone sheet covers the viewport, so sampling under it would clear onDark
      // and let the light-theme hover paint the close icon navy on navy.
      if (document.querySelector(".gx .nav.menu-open")) {
        setOnDark(true);
        return;
      }
      // Sample across the bar, skipping the header and open menu, so a gallery gap or sheet
      // cannot flip the tone away from the section covering most of the bar.
      const nav = document.querySelector<HTMLElement>(".gx .nav");
      const probeY = (nav?.getBoundingClientRect().bottom ?? 52) + 2;
      const darkVotes = [0.2, 0.5, 0.8].filter((part) => {
        const stack = document.elementsFromPoint(window.innerWidth * part, probeY);
        const under = stack.find((el) => !el.closest(".nav"));
        return Boolean(under?.closest("[data-nav-dark]"));
      }).length;
      setOnDark(darkVotes >= 2);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  useEffect(() => {
    window.dispatchEvent(new Event("scroll"));
  }, [menuOpen]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  // Phones: freeze the page behind the full-screen sheet so hero buttons cannot peek or scroll through.
  useEffect(() => {
    if (!menuOpen) return;
    const phone = window.matchMedia("(max-width: 760px)");
    if (!phone.matches) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    html.classList.add("gx-menu-open");
    const covered = [
      document.getElementById("main"),
      document.querySelector(".gx footer, .gx .foot"),
      document.querySelector(".gx .dock"),
      document.querySelector('a[href="#main"]'),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);
    for (const el of covered) el.inert = true;
    const onWide = () => {
      if (!phone.matches) closeMenu();
    };
    phone.addEventListener("change", onWide);
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      html.classList.remove("gx-menu-open");
      for (const el of covered) el.inert = false;
      phone.removeEventListener("change", onWide);
      // Sticky-to-fixed can clamp scroll near the bottom. Restore unless a hash jump already moved the page.
      restoreMenuScroll();
    };
  }, [menuOpen]);
  const next = locale === "en" ? "es" : "en";
  return (
    <header
      ref={headerRef}
      className={`nav${scrolled ? " scrolled" : ""}${onDark || menuOpen ? " on-dark" : ""}${menuOpen ? " menu-open" : ""}`}
    >
      <div className="wrap nav-in">
        <a href="#top" className="nav-brand" aria-label={c.home} onClick={(e) => menuOpen && onMenuAnchor(e)}>
          <Wordmark className="" markClassName="h-[19px]" />
        </a>
        <nav className="nav-links" aria-label={c.navLabel}>
          <a href="#how">{c.how}</a>
          <a href="#why" className="nav-why-link">{c.whyNav}</a>
          <a href="#work">{c.work}</a>
          <a href="#pricing">{c.pricing}</a>
        </nav>
        <div className="nav-actions">
          <a href="#why" className="nav-util nav-why" onClick={(e) => menuOpen && onMenuAnchor(e)}>
            {c.whyNav}
          </a>
          <a
            href={locale === "en" ? "/es/" : "/"}
            className="nav-util"
            lang={next}
            hrefLang={next}
            aria-label={c.switchTo}
            onClick={() => writeLangPref(next)}
          >
            {c.switchCode}
          </a>
          <button type="button" className="nav-util login" onClick={() => { closeMenu(); setLoginOpen(true); }} aria-label={c.login}>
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
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
          >
            <span className="nav-menu-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-menu" className="nav-sheet" aria-label={c.navLabel}>
          <a href="#how" onClick={onMenuAnchor}>
            {c.how}
          </a>
          <a href="#why" onClick={onMenuAnchor}>
            {c.whyNav}
          </a>
          <a href="#work" onClick={onMenuAnchor}>
            {c.work}
          </a>
          <a href="#pricing" onClick={onMenuAnchor}>
            {c.pricing}
          </a>
          <a href={PREVIEW_CTA} className="pill" onClick={onMenuAnchor}>
            {c.cta}
          </a>
        </nav>
      ) : null}
      <ClientLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </header>
  );
}

/* ------------------------------------------------------------------ Hero */

const LIVE_ICONS = [PhoneMissed, CalendarClock, Star] as const;

function Hero({ reduce }: { reduce: boolean }) {
  const { locale, c } = useCopy();
  const still = reduce;

  return (
    <section className={`hero${still ? " static" : ""}`} aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-layout">
        <MotionConfig reducedMotion="user">
          <noscript>
            <style>{`.gx .hero-title .wword, .gx .hero-title .accent { transform: none !important; opacity: 1 !important; }`}</style>
          </noscript>
          <div className="hero-copy">
            <motion.p
              className="hero-chip"
              initial={still ? false : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            >
              <span className="hero-chip-dot" aria-hidden="true" />
              <strong>{c.chipStrong}</strong>
              <span aria-hidden="true">·</span>
              <span>{c.chipRest}</span>
            </motion.p>
            <h1 id="hero-title" className="display hero-title">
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
                  </span>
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
                </motion.span>
              </span>
            </h1>
            <motion.p
              className="lead hero-promise"
              initial={still ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.55 }}
            >
              {c.leadBefore}
            </motion.p>
            {c.whatWeBuild ? (
              <motion.p
                className="hero-what"
                initial={still ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.62 }}
              >
                {c.whatWeBuild}
              </motion.p>
            ) : null}
            <motion.div
              className="ctas"
              initial={still ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.68 }}
            >
              <a href={PREVIEW_CTA} className="pill hero-cta">
                {c.cta} <span aria-hidden="true">→</span>
              </a>
              <a href={c.heroDemoHref} className="hero-price" target="_blank" rel="noopener noreferrer">
                {c.heroSecondary} <Chevron />
              </a>
            </motion.div>
          </div>

        <motion.ul
          className="hero-live"
          aria-label={c.heroLiveLabel}
          initial={still ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.45 }}
        >
          {c.heroLive.map((item, i) => {
            const Icon = LIVE_ICONS[i] ?? Star;
            return (
              <li key={item.kicker} className={`hero-live-card live-${i + 1}`}>
                <span className="hero-live-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <div>
                  <strong>{item.kicker}</strong>
                  <span>{item.text}</span>
                </div>
              </li>
            );
          })}
        </motion.ul>
        </MotionConfig>
      </div>
      <div className="hero-marquee" aria-label={c.marquee(c.businesses.join(", "))} role="img">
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
    <section ref={ref} className={`statement${rest ? " static" : ""}`} aria-labelledby="statement-title">
      <div className="statement-pin">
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
    r.you ? `0 0 0 ${1 + g * 0.5}px rgba(37,99,235,${0.35 + g * 0.55}), 0 18px 50px -12px rgba(37,99,235,${g * 0.45})` : "none",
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

function Steps() {
  const { c } = useCopy();
  return (
    <section id="how" className="steps" aria-labelledby="how-title">
      <div className="wrap">
        <Rise className="center">
          <p className="eyebrow">{c.howEyebrow}</p>
          <h2 id="how-title" className="h2 steps-title" style={{ marginTop: 10 }}>
            {c.howTitle}
            <br />
            {c.howTitle2}
          </h2>
          <p className="lead" style={{ marginTop: 16 }}>
            {c.howLead}
          </p>
        </Rise>
        <ol className="steps-strip">
          {c.howSteps.map((step, i) => (
            <li key={step.num}>
              <Rise delay={i * 0.08}>
                <article className={`step-card${"featured" in step && step.featured ? " featured" : ""}`}>
                  {"badge" in step && step.badge ? <span className="step-badge">{step.badge}</span> : null}
                  <span className="step-num tabular" aria-hidden="true">
                    {step.num}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <span className="step-chip">{step.chip}</span>
                </article>
              </Rise>
            </li>
          ))}
        </ol>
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

function highlightRoi(text: string) {
  return text.split(/(\d+)/).map((part, i) =>
    /^\d+$/.test(part) ? (
      <strong key={`${part}-${i}`} className="why-roi-num">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function Why() {
  const { c } = useCopy();
  return (
    <>
      <span id="why-serma" className="anchor-alias" aria-hidden="true" />
      <span id="porque" className="anchor-alias" aria-hidden="true" />
      <section id="why" className="tile why" aria-labelledby="why-title" data-nav-dark>
        <div className="wrap">
          <Rise className="center">
            <p className="eyebrow why-eyebrow">{c.whyEyebrow}</p>
            <h2 id="why-title" className="h2">
              {c.whyTitle}
            </h2>
            <p className="lead">{c.whyLead}</p>
          </Rise>
          <div className="why-grid">
            {c.whyRows.map((row, i) => {
              const mark = WHY_MARKS[i] ?? WHY_MARKS[0];
              const Icon = mark.Icon;
              const num = String(i + 1).padStart(2, "0");
              return (
                <Rise key={row.leak}>
                  <article className="why-card">
                    <div className="why-card-top">
                      <div className="why-card-id">
                        <span className="why-num">{num}</span>
                        <span className="why-icon" aria-hidden="true">
                          <Icon size={20} strokeWidth={2} />
                        </span>
                      </div>
                      <span className="why-tag">{row.tag}</span>
                    </div>
                    <div className="why-leak">
                      <p className="why-kicker">{c.whyLeak}</p>
                      <h3>{row.leak}</h3>
                    </div>
                    <div className="why-fix">
                      <p className="why-kicker fix">{c.whyFix}</p>
                      <p className="why-fix-copy">{row.fix}</p>
                    </div>
                  </article>
                </Rise>
              );
            })}
          </div>
          <Rise>
            <div className="why-roi">
              <p className="why-roi-copy">{highlightRoi(c.whyRoi)}</p>
              <a className="why-roi-cta" href={c.whyCtaHref} target="_blank" rel="noopener noreferrer">
                {c.whyCta}
              </a>
            </div>
          </Rise>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ Services */

function ServicePreview({ item }: { item: GalleryCopy["services"][number]["items"][number] }) {
  if (item.preview === "review") {
    return (
      <p className="svc-preview review">
        <span aria-hidden="true">★★★★★</span> “{item.previewText}”
      </p>
    );
  }
  if (item.preview === "punch") {
    const filled = Number(item.previewAction) || 4;
    return (
      <p className="svc-preview punch">
        <span className="svc-dots" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} className={i < filled ? "on" : undefined} />
          ))}
        </span>
        {item.previewText}
      </p>
    );
  }
  if (item.preview === "alert") {
    return <p className="svc-preview alert">{item.previewText}</p>;
  }
  return (
    <p className="svc-preview sms">
      <span>{item.previewText}</span>
      {"previewAction" in item && item.previewAction ? <b>{item.previewAction}</b> : null}
    </p>
  );
}

function Services() {
  const { c } = useCopy();
  const [tab, setTab] = useState<string>(c.services[0].id);
  const active = c.services.find((s) => s.id === tab) ?? c.services[0];
  return (
    <section id="services" className={`tile services svc-${active.id}`} aria-labelledby="services-title">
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
              data-industry={s.id}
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
              <ServicePreview item={item} />
            </article>
          ))}
        </div>
        <div className="svc-payback">
          <p>{active.payback}</p>
          <div className="svc-actions">
            <a href="#pricing" className="pill">
              {c.servicesPricing}
            </a>
            <a href={c.servicesDemoHref} className="pill ghost" target="_blank" rel="noopener noreferrer">
              {c.servicesDemo}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Work */

/** Where each photo's subject sits, so the crop keeps it. */
const FOCUS: Partial<Record<DemoId, string>> = { restaurant: "50% 78%", barbershop: "50% 40%" };
const WORK_IDS: DemoId[] = ["restaurant", "barbershop", "contractor", "salon", "service", "beauty"];
const WORK_HERO = {
  restaurant: restaurant.hero.image,
  barbershop: barbershop.hero.image,
  contractor: contractor.hero.image,
  salon: salon.hero.image,
  service: service.hero.image,
  beauty: beauty.hero.image,
} as const;

function WorkTile({ id }: { id: DemoId }) {
  const { locale, c } = useCopy();
  const demo = DEMOS.find((d) => d.id === id)!;
  const photo = WORK_HERO[id];
  return (
    <article className="work-tile">
      <a href={demoHref(demo.href, locale)} className="work-photo" aria-label={`${c.visit}: ${demo.business}`}>
        <img
          src={asset(`/media/work/${id}/hero-wide-v1-640.webp`)}
          srcSet={`${asset(`/media/work/${id}/hero-wide-v1-640.webp`)} 640w, ${asset(`/media/work/${id}/hero-wide-v1.webp`)} 1600w`}
          sizes="(max-width: 760px) 84vw, 33vw"
          alt={photo.alt[locale]}
          loading="lazy"
          style={{ objectPosition: FOCUS[id] }}
        />
      </a>
      <div className="work-copy">
        <p className="kicker">
          {c.demo} · {demo.tag[locale]}
        </p>
        <h3>{demo.business}</h3>
        <div className="work-links">
          <a href={demoHref(demo.href, locale)} className="pill sm">
            {c.visit}
          </a>
          <a href={PREVIEW_CTA} className="link">
            {c.wantOne} <Chevron />
          </a>
        </div>
      </div>
    </article>
  );
}

function Work() {
  const { c } = useCopy();
  const phone = usePhone();
  const [filter, setFilter] = useState("all");
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const ids = WORK_IDS.filter((id) => filter === "all" || id === filter);

  const go = (next: number) => {
    const node = scroller.current;
    if (!node) return;
    const clamped = Math.max(0, Math.min(ids.length - 1, next));
    const card = node.querySelectorAll<HTMLElement>(".work-tile")[clamped];
    if (card) {
      const left = card.getBoundingClientRect().left - node.getBoundingClientRect().left + node.scrollLeft;
      node.scrollTo({ left, behavior: "smooth" });
    }
    setIndex(clamped);
  };

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap work-head center">
        <Rise>
          <p className="eyebrow">{c.workEyebrow}</p>
          <h2 id="work-title" className="h2" style={{ marginTop: 10 }}>
            {c.workTitle}
          </h2>
          <p className="lead" style={{ marginTop: 14 }}>
            {c.workLead}
          </p>
        </Rise>
        <div className="work-filters" role="tablist" aria-label={c.workEyebrow}>
          {c.workFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={filter === f.id ? "on" : undefined}
              onClick={() => {
                setFilter(f.id);
                setIndex(0);
                scroller.current?.scrollTo({ left: 0 });
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={scroller}
        className="work-grid"
        onScroll={(e) => {
          if (!phone) return;
          const node = e.currentTarget;
          const card = node.querySelector<HTMLElement>(".work-tile");
          if (!card) return;
          const step = card.getBoundingClientRect().width + 12;
          setIndex(Math.max(0, Math.min(ids.length - 1, Math.round(node.scrollLeft / step))));
        }}
      >
        {ids.map((id) => (
          <WorkTile key={id} id={id} />
        ))}
      </div>
      {phone && ids.length > 1 ? (
        <div className="work-controls">
          <button type="button" onClick={() => go(index - 1)} aria-label={c.workPrev} disabled={index === 0}>
            ←
          </button>
          <span>{c.workCount(index + 1, ids.length)}</span>
          <button type="button" onClick={() => go(index + 1)} aria-label={c.workNext} disabled={index === ids.length - 1}>
            →
          </button>
        </div>
      ) : null}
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

/** A package picked on a card or built in the plan builder; the summary rides into the enquiry form. */
type Pick = { tier: Tier; summary?: string };

function Pricing({ onChoose }: { onChoose: (pick: Pick) => void }) {
  const { locale, c } = useCopy();
  const phone = usePhone();
  const reduce = useReducedMotionSafe();
  const tiers = phone ? [...TIERS].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))) : TIERS;
  // Revenue Partner by default: the growth pick, and the plan the pricing cards spotlight.
  const [goal, setGoal] = useState<Tier["id"]>("partner");
  const [builderPlan, setBuilderPlan] = useState<Tier["id"]>("partner");
  const [builderOpen, setBuilderOpen] = useState(false);
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [once, setOnce] = useState<OnceId[]>([]);
  const [retention, setRetention] = useState<RetentionId>("rebooking");

  const pickGoal = (id: Tier["id"]) => {
    setGoal(id);
    setBuilderPlan(id);
    // Cards stack below 900px, including tablets, so bring the chosen card into view.
    if (!window.matchMedia("(max-width: 900px)").matches) return;
    const card = document.getElementById(`plan-${id}`);
    card?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  useEffect(() => {
    const fee = new URLSearchParams(window.location.search).get("fee");
    if (window.location.hash === "#build" || fee) setBuilderOpen(true);
    const openFromHash = () => {
      if (window.location.hash === "#build") setBuilderOpen(true);
    };
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  useEffect(() => {
    if (!builderOpen) return;
    const fee = new URLSearchParams(window.location.search).get("fee");
    if (window.location.hash !== "#build" && !fee) return;
    // Next.js resets scroll to the top after load, so jump again once that settles.
    // Later in-page hash changes must not reuse a leftover fee query to pull the page back.
    const go = () => {
      if (window.location.hash && window.location.hash !== "#build") return;
      document.getElementById("build")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    const frame = window.requestAnimationFrame(go);
    const timer = window.setTimeout(go, 350);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [builderOpen, reduce]);

  return (
    <section id="pricing" className="tile pricing-x dark" aria-labelledby="pricing-title" data-nav-dark>
      <div className="wrap">
        <Rise className="center">
          <p className="eyebrow">{c.pricingEyebrow}</p>
          <h2 id="pricing-title" className="h2" style={{ marginTop: 10 }}>
            {c.pricingTitle}
            <br />
            <span className="pricing-title-2">{c.pricingTitle2}</span>
          </h2>
          <p className="bridge">{c.pricingLead}</p>
        </Rise>

        <CostCompare />

        <div className="goal-bar" role="group" aria-label={c.goalLabel}>
          <p className="goal-label">{c.goalLabel}</p>
          <div className="goal-options">
            {c.goals.map((option) => (
              <button
                key={option.id}
                type="button"
                className={goal === option.id ? "on" : undefined}
                aria-pressed={goal === option.id}
                onClick={() => pickGoal(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div data-pricing-board>
          <div className="plans">
            {tiers.map((tier, i) => {
              const picked = goal === tier.id;
              return (
                <Rise key={tier.id} delay={i * 0.1} className="plan-cell">
                  <div
                    id={`plan-${tier.id}`}
                    className={`plan${tier.featured ? " featured" : ""}${tier.popular ? " plan-bridge" : ""}${picked ? " picked" : ""}`}
                  >
                    {tier.featured ? <span className="flag">{c.popular}</span> : null}
                    {tier.popular ? <span className="flag popular">{c.popularBridge}</span> : null}
                    {picked ? <p className="flag rec">{c.recommendedForYou}</p> : null}
                    <h3 className="h3 plan-name">{tier.name[locale]}</h3>
                    <p className="best-for">{tier.bestFor[locale]}</p>
                    <div className="price">
                      {tier.price.from ? <span className="from">{c.from.toLowerCase()}</span> : null}
                      <span className="amt tabular">{usd(tier.price.amount)}</span>
                      <span className="per">{c.perMo}</span>
                    </div>
                    {tier.featured ? <p className="per-day">{c.perDay(approxPerDay(tier.price.amount))}</p> : null}
                    <p className={`closer${tier.featured ? " roi" : ""}`}>{tier.closer ? tier.closer[locale] : ""}</p>
                    <div className="plan-actions">
                      <a
                        href={PREVIEW_CTA}
                        className={`pill${tier.featured ? " glow" : ""}`}
                        onClick={() => {
                          setBuilderPlan(tier.id);
                          onChoose({ tier });
                        }}
                      >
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
                    <p className="inherits">{tier.inherits ? tier.inherits[locale] : c.includesLabel}</p>
                    <ul>
                      {tier.features.map((f) => (
                        <li key={f.en} className={f.excluded ? "excluded" : undefined}>
                          {f.excluded ? <Dash /> : <Check />}
                          <span>
                            {f.lead ? <strong>{f.lead[locale]}:</strong> : null}
                            {f.lead ? " " : null}
                            {f[locale]}
                          </span>
                          {f.soon ? <span className="soon">{c.soon}</span> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Rise>
              );
            })}
          </div>
        </div>

        <p className="pricing-gain">{c.pricingGain}</p>

        <PilotStrip />

        <ReferralBand locale={locale} />

        <ul className="trust-strip">
          <li>{c.trustDown}</li>
          <li>{c.trustPreview}</li>
          <li>{c.trustTerm}</li>
          <li>{BUILD_FEE.line[locale]}</li>
        </ul>

        <div className="builder-callout">
          <button
            type="button"
            className="builder-toggle"
            aria-expanded={builderOpen}
            aria-controls="build"
            onClick={() => setBuilderOpen((open) => !open)}
          >
            {builderOpen ? c.builderClose : c.builderToggle}
          </button>
          <div className="pricing-builder dark" data-nav-dark hidden={!builderOpen}>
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
          </div>
        </div>

        <BuildFee />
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
        <p className="lead" style={{ color: "rgba(255,255,255,0.92)", marginTop: 20 }}>
          {c.finaleLead}
        </p>
        <div className="ctas" style={{ marginTop: 30 }}>
          <a href={PREVIEW_CTA} className="pill" style={{ background: "var(--canvas)", color: "var(--ink)" }}>
            {c.cta}
          </a>
        </div>
        <p style={{ marginTop: 14, fontSize: 13, color: "rgba(226,232,240,0.92)" }}>{c.finaleNote}</p>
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
    <section id="enquire" className="tile enquire" aria-labelledby="enquire-title">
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
        <Rise delay={0.1} className="enquire-panel">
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
    <footer className="foot" data-nav-dark>
      <div className="wrap">
        <p className="foot-note">{c.footNote}</p>
        <div className="foot-cols">
          <div>
            <h4>{c.websites}</h4>
            <a href="#how">{c.how}</a>
            <a href="#pricing">{c.pricing}</a>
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
        <LanguageModal />
        <Nav />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          <Hero reduce={reduce} />
          <Statement reduce={reduce} />
          <Steps />
          <Why />
          <Services />
          <Work />
          <Pricing onChoose={setPick} />
          <Finale />
          <GalleryFaq />
          <Enquire pick={pick} />
        </main>
        <Footer />
        <Dock />
      </div>
    </NicheProvider>
  );
}
