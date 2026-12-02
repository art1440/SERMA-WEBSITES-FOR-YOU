"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Wordmark } from "@/components/ui/Wordmark";
import { useLanguage } from "@/context/LanguageContext";
import { useTabs } from "@/context/TabsContext";
import { localeHref } from "@/lib/localeHref";
import { EASE_EDITORIAL, SPRING_SMOOTH, SPRING_SNAPPY } from "@/lib/motion";
import { TAB_IDS, type TabId } from "@/lib/tabs";
import { useMockup } from "@/context/MockupContext";
import { ClientLoginModal } from "./ClientLoginModal";

/** Controls inside the glass bar: flat glass pebbles (no nested blur), 44px tall. */
const BAR_ICON = "btn-line-dark btn-sm glass-flat h-11 w-11 shrink-0 p-0";
const BAR_BUTTON = "btn-sm h-11 py-0";

const INSTANT = { duration: 0 } as const;

/** Menu button icon: three lines that rotate into an X (transform/opacity only). */
function MenuIcon({ open, reduce }: { open: boolean; reduce: boolean }) {
  const tr = reduce ? INSTANT : SPRING_SNAPPY;
  const line = "absolute left-0 top-1/2 -mt-[0.875px] h-[1.75px] w-full rounded-full bg-current";
  return (
    <span aria-hidden="true" className="relative block h-[18px] w-[18px]">
      <motion.span className={line} initial={false} animate={open ? { y: 0, rotate: 45 } : { y: -5, rotate: 0 }} transition={tr} />
      <motion.span className={line} initial={false} animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.4 : 1 }} transition={reduce ? INSTANT : { duration: 0.12 }} />
      <motion.span className={line} initial={false} animate={open ? { y: 0, rotate: -45 } : { y: 5, rotate: 0 }} transition={tr} />
    </span>
  );
}

/**
 * Floating navigation: a sticky Liquid Glass capsule that hovers over the 3D
 * engine and films (real backdrop blur, dense tint so text stays AA over any
 * section). The outer wrapper is transparent and click-through. No scroll
 * listeners of any kind — the reading-progress line is CSS scroll-driven.
 */
export function Navbar({ overHeroAtTop = false }: { overHeroAtTop?: boolean } = {}) {
  const { t, locale } = useLanguage();
  const [loginOpen, setLoginOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // Over the hero the bar dissolves: no glass, light-on-dark tokens, the light field runs to the top
  // edge. A 1px sentinel near the hero's foot ([data-hero-end]) flips it back — no scroll listener.
  const [overHero, setOverHero] = useState(overHeroAtTop);
  useEffect(() => {
    const end = document.querySelector("[data-hero-end]");
    if (!end) {
      setOverHero(false);
      return;
    }
    const io = new IntersectionObserver(([e]) => setOverHero(e.isIntersecting || e.boundingClientRect.top > 0));
    io.observe(end);
    return () => io.disconnect();
  }, []);
  const clear = overHero && !menuOpen;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const tabs = useTabs();
  const { openMockup } = useMockup();
  const reduce = !!useReducedMotion();
  // Open: panel springs in, then children cascade 35ms apart (bottom buttons last).
  // Close: one quick fade/scale, children stay put (no reverse cascade).
  const panelVariants: Variants = {
    hidden: { opacity: 0, scale: 0.96 },
    show: { opacity: 1, scale: 1, transition: reduce ? INSTANT : { ...SPRING_SMOOTH, staggerChildren: 0.035, delayChildren: 0.04 } },
    exit: { opacity: 0, scale: 0.98, transition: reduce ? INSTANT : { duration: 0.16, ease: EASE_EDITORIAL } },
  };
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12 },
    show: { opacity: 1, y: 0, transition: reduce ? INSTANT : SPRING_SMOOTH },
  };
  const tabItems = TAB_IDS.map((id) => ({ id, label: t.nav.tabs[id] }));

  const links = [
    { href: localeHref("/#work", locale), label: t.nav.links.work },
    { href: localeHref("/#compare", locale), label: t.nav.links.compare },
  ];

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeLogin = useCallback(() => setLoginOpen(false), []);

  // Esc closes the mobile menu and returns focus to its toggle.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const onStartClick = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setMenuOpen(false);
    openMockup();
  };

  const openLogin = () => {
    setMenuOpen(false);
    setLoginOpen(true);
  };

  return (
    <>
      <header
        data-theme="dark"
        data-clear={clear || undefined}
        className={`pointer-events-none sticky top-0 z-50 px-3 pt-2 sm:px-4 sm:pt-3 lg:px-5 ${clear ? "hero-night" : ""}`}
      >
        {/* Scrim behind the open menu: mutes the page (opacity only, no blur) and closes on tap. */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              key="menu-scrim"
              aria-hidden="true"
              onClick={closeMenu}
              className="pointer-events-auto fixed inset-0 -z-10 bg-ink/40 [@media(min-width:80em)]:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduce ? INSTANT : { duration: 0.25, ease: EASE_EDITORIAL }}
            />
          ) : null}
        </AnimatePresence>
        <div className="relative mx-auto max-w-[87.5rem]">
          <div className="pointer-events-auto relative isolate flex h-14 items-center justify-between gap-2 rounded-full pl-3.5 pr-1.5 text-bone sm:pl-4 lg:pl-5">
            {/* The glass lives on its own backing layer so it can fade out over the hero. */}
            <NavGlass clear={clear} className="glass-solid [--glass-blur:14px]" />
            {/* Reading-progress line along the capsule's lower edge (CSS scroll-driven; no JS).
                The wrapper clips it to the capsule's rounded shape. */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
              <span className="sd-progress absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-aqua-deep via-aqua to-aqua-glow" />
            </span>

            <Link
              href={localeHref("/", locale)}
              aria-label={t.common.homeLabel}
              onClick={(e) => {
                if (!tabs) return;
                e.preventDefault();
                tabs.go("home");
              }}
              className="-ml-1 flex min-h-[44px] shrink-0 items-center rounded-full px-1"
            >
              <Wordmark />
            </Link>

            {tabs ? (
              <TabBar
                items={tabItems}
                selected={tabs.selected}
                onPick={tabs.go}
                label={t.nav.tabsLabel}
                clear={clear}
                className="max-xl:absolute max-xl:inset-x-0 max-xl:top-full max-xl:mt-2 max-xl:rounded-full xl:mx-1 xl:min-w-0 xl:flex-1"
              />
            ) : (
            <nav aria-label={t.nav.primaryLabel} className="hidden [@media(min-width:80em)]:block">
              <ul className="flex items-center gap-0.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group relative isolate inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3 text-[0.84375rem] font-medium tracking-[-0.005em] text-bone/80 hover:text-bone"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 inset-y-1 -z-10 rounded-full bg-aqua/[0.104] opacity-0 transition-opacity duration-300 ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            )}

            <div className="flex shrink-0 items-center gap-1.5">
              <ThemeToggle className="hidden sm:inline-flex" />
              {/* Wide screens (lg and up) fold the login to its lock icon; from xl the tab bar shares the capsule. */}
              <button
                type="button"
                onClick={openLogin}
                aria-label={tabs ? t.nav.clientLogin : undefined}
                title={tabs ? t.nav.clientLogin : undefined}
                className={`btn-line-dark glass-flat ${BAR_BUTTON} hidden md:inline-flex ${tabs ? "lg:w-11 lg:!px-0" : ""}`}
              >
                <Lock aria-hidden="true" size={13} strokeWidth={1.75} className="hidden lg:block" />
                <span className={tabs ? "lg:sr-only" : undefined}>{t.nav.clientLogin}</span>
              </button>
              <MagneticButton href="#enquiry-form" onClick={onStartClick} aria-haspopup="dialog" className={`btn-aqua ${BAR_BUTTON} hidden md:inline-flex`}>
                {t.common.getStarted}
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.75} className="hidden lg:block" />
              </MagneticButton>
              {/* Language switch sits right of the CTAs: their labels change width with the language,
                  so anything left of them would jump away from the pointer after a tap. */}
              <LanguageToggle tone="dark" />
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
                className={`${BAR_ICON} [@media(min-width:80em)]:hidden`}
              >
                <MenuIcon open={menuOpen} reduce={reduce} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                id="mobile-menu"
                key="mobile-menu"
                className={`glass-dark glass-solid pointer-events-auto absolute inset-x-0 top-full rounded-glass-lg ${tabs ? "mt-2 max-xl:mt-[3.75rem]" : "mt-2"} [--glass-blur:18px] max-sm:glass-flat sm:left-auto sm:w-[23rem] [@media(min-width:80em)]:hidden`}
                // Origin sits under the menu button (capsule padding + half the 44px button).
                style={{ transformOrigin: "calc(100% - 1.75rem) 0" }}
                variants={panelVariants}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                {/* Inner scroller keeps the glass rim fixed while short (landscape) screens scroll. */}
                <nav aria-label={t.nav.primaryLabel} className="max-h-[calc(100svh-6rem)] overflow-y-auto overscroll-contain p-2">
                  <ul className="space-y-0.5">
                    {tabs
                      ? tabItems.map((item, i) => (
                          <motion.li key={item.id} variants={itemVariants}>
                            <a
                              href={item.id === "home" ? "/" : `#${item.id}`}
                              aria-current={tabs.selected === item.id ? "page" : undefined}
                              onClick={(e) => {
                                e.preventDefault();
                                closeMenu();
                                tabs.go(item.id);
                              }}
                              className={`flex min-h-[52px] items-center justify-between rounded-glass-sm px-4 font-display text-[1.375rem] leading-tight tracking-[-0.03em] transition-transform duration-100 hover:bg-aqua/[0.078] active:scale-[0.98] active:bg-aqua/[0.16] motion-reduce:transition-none ${
                                tabs.selected === item.id ? "bg-aqua/[0.091] text-bone" : "text-bone/80"
                              }`}
                            >
                              {item.label}
                              <span aria-hidden="true" className={`tabular text-sm font-medium tracking-normal ${tabs.selected === item.id ? "text-aqua" : "text-ash"}`}>
                                0{i + 1}
                              </span>
                            </a>
                          </motion.li>
                        ))
                      : links.map((link, i) => (
                      <motion.li key={link.href} variants={itemVariants}>
                        <Link
                          href={link.href}
                          onClick={closeMenu}
                          className="flex min-h-[56px] items-center justify-between rounded-glass-sm px-4 font-display text-[1.5rem] leading-tight tracking-[-0.03em] transition-transform duration-100 hover:bg-aqua/[0.078] active:scale-[0.98] active:bg-aqua/[0.16] motion-reduce:transition-none"
                        >
                          {link.label}
                          <span aria-hidden="true" className="tabular text-sm font-medium tracking-normal text-ash">
                            0{i + 1}
                          </span>
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div variants={itemVariants} className="mx-2 mt-2 grid gap-2 border-t border-bone/[0.14] pb-2 pt-4">
                    <ThemeToggle variant="menu" className="sm:hidden" />
                    <button type="button" onClick={openLogin} className="btn-line-dark glass-flat w-full">
                      <Lock aria-hidden="true" size={13} strokeWidth={1.75} />
                      {t.nav.clientLogin}
                    </button>
                    <a href="#enquiry-form" onClick={onStartClick} aria-haspopup="dialog" className="btn-aqua w-full">
                      {t.common.getStarted}
                    </a>
                  </motion.div>
                </nav>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <ClientLoginModal open={loginOpen} onClose={closeLogin} />
    </>
  );
}

/**
 * The bar's glass as a backing layer (behind the content, inside the isolated capsule). While clear
 * it fades out and then goes visibility:hidden — a hidden layer's backdrop blur is not computed, which
 * matters because the hero canvas under it repaints every frame.
 */
function NavGlass({ clear, className = "" }: { clear: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`nav-glass glass-dark pointer-events-none rounded-[inherit] ${clear ? "is-clear" : ""} ${className}`}
      style={{ position: "absolute", inset: 0, zIndex: -1 }}
    />
  );
}

/**
 * The section nav. Inside the capsule from 1280px (xl); a slim rail just below it on
 * smaller screens (eight tabs, and the longer Spanish labels, don't fit the capsule at 1024). A glass pill marks the section in view and slides between
 * items (shared layout, snappy spring). Overflowing items scroll sideways under
 * soft edge fades, and the current item glides to the middle of the rail.
 */
function TabBar({
  items,
  selected,
  onPick,
  label,
  clear = false,
  className = "",
}: {
  clear?: boolean;
  items: { id: TabId; label: string }[];
  selected: TabId;
  onPick: (id: TabId) => void;
  label: string;
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);

  // Keep the picked tab in view: centre it in the rail (horizontal only, never the page).
  useEffect(() => {
    const rail = railRef.current;
    const tab = rail?.querySelector<HTMLElement>(`[data-tab="${selected}"]`);
    if (!rail || !tab || rail.scrollWidth <= rail.clientWidth) return;
    const left = tab.offsetLeft - (rail.clientWidth - tab.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
  }, [selected]);

  return (
    <nav aria-label={label} data-nav-rail className={`pointer-events-auto isolate ${className}`}>
      {/* Phones/tablets: the rail is its own glass strip below the capsule (inside it from xl). */}
      <NavGlass clear={clear} className="glass-solid glass-flat xl:hidden" />
      <div
        ref={railRef}
        className="flex h-11 items-center gap-0.5 overflow-x-auto xl:gap-0 overscroll-x-contain px-1.5 [mask-image:linear-gradient(to_right,transparent,#000_14px,#000_calc(100%-14px),transparent)] [scrollbar-width:none] lg:[justify-content:safe_center] xl:px-2 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => {
          const on = item.id === selected;
          return (
            <button
              key={item.id}
              data-tab={item.id}
              type="button"
              aria-current={on ? "location" : undefined}
              onClick={() => onPick(item.id)}
              className={`group relative isolate inline-flex h-11 shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[0.8125rem] font-medium tracking-[-0.005em] transition-colors duration-300 ease-editorial xl:px-2 [@media(min-width:85.5em)]:px-2.5 ${
                on ? "text-bone" : "text-bone/65 hover:text-bone"
              }`}
            >
              {/* Hover wash (inactive tabs only). */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 inset-y-1.5 -z-10 rounded-full bg-aqua/[0.078] opacity-0 transition-opacity duration-300 ease-editorial group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              {on ? (
                <motion.span
                  layoutId="tab-pill"
                  aria-hidden="true"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-x-0 inset-y-1.5 -z-10 rounded-full bg-aqua/[0.143] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                >
                  {/* A short aqua filament under the label: the one coloured mark in the bar. */}
                  <span className="absolute bottom-[3px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-aqua" />
                </motion.span>
              ) : null}
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
