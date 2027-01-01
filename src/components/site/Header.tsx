"use client";

import { ArrowUpRight, ChevronDown, Phone as PhoneIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { siteConfig } from "@/config/site";
import { BAR, NAV, UI } from "@/content/site/common";
import { INDUSTRIES } from "@/content/site/industries";
import { PICTURE_VERSION } from "@/content/site/pictures";
import { SOLUTIONS } from "@/content/site/solutions";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { demoHref, mirror, neutral, to } from "@/lib/site/routes";
import { SystemIcon } from "./icons";
import { LanguageLink } from "./Language";
import { LoginDialog } from "./LoginDialog";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

type MenuId = "solutions" | "serve" | "why";
const MENUS: MenuId[] = ["solutions", "serve", "why"];
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Site header: a solid bar with three full-width menus that share one panel.
 *
 * Moving between menus never closes the panel. It is as tall as the tallest menu and is clipped to
 * the open one, so its lower edge glides (clip-path and transform only) while the contents slide in
 * from the side you moved towards. Opened by hover, click or keyboard; a keyboard open is instant.
 */
export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const here = neutral(pathname);
  const [open, setOpen] = useState<MenuId | null>(null);
  const [last, setLast] = useState<MenuId>("solutions");
  const [dir, setDir] = useState(0);
  const [instant, setInstant] = useState(false);
  const [login, setLogin] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const byHover = useRef(false);

  const show = useCallback((id: MenuId | null, opts: { instant?: boolean; hover?: boolean } = {}) => {
    window.clearTimeout(timer.current);
    byHover.current = !!opts.hover;
    setInstant(!!opts.instant);
    setOpen((prev) => {
      if (id) {
        setDir(prev ? Math.sign(MENUS.indexOf(id) - MENUS.indexOf(prev)) : 0);
        setLast(id);
      }
      return id;
    });
  }, []);

  // Close on navigation.
  useEffect(() => {
    show(null, { instant: true });
    setMobile(false);
  }, [pathname, show]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The panel clips itself to the open menu's height; the nav marker sits under the open item.
  useIsoLayout(() => {
    const p = panel.current;
    const r = root.current;
    if (!p || !r) return;
    const set = () => {
      const pane = p.querySelector<HTMLElement>(`[data-pane="${open ?? last}"]`);
      const btn = r.querySelector<HTMLElement>(`[data-menu="${open ?? last}"]`);
      if (pane) r.style.setProperty("--pane-h", `${pane.offsetHeight}px`);
      if (btn) {
        r.style.setProperty("--mark-x", `${btn.offsetLeft}px`);
        r.style.setProperty("--mark-w", String(btn.offsetWidth / 100));
      }
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(p);
    ro.observe(r);
    return () => ro.disconnect();
  }, [open, last]);

  // A click anywhere else closes it.
  useEffect(() => {
    if (!open) return;
    const away = (e: globalThis.PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) show(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open, show]);

  const hover = (id: MenuId | null) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    if (id === open) return;
    // Quick to switch, a beat to open, a longer beat to close so a diagonal move never drops it.
    timer.current = window.setTimeout(() => show(id, { hover: true }), id ? (open ? 40 : 90) : 220);
  };
  const keep = (e: PointerEvent) => {
    if (e.pointerType === "mouse") window.clearTimeout(timer.current);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      root.current?.querySelector<HTMLElement>(`[data-menu="${open}"]`)?.focus();
      show(null, { instant: true });
    }
  };
  const onTriggerKey = (id: MenuId) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    show(id, { instant: true });
    requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>(`[data-pane="${id}"] a`)?.focus());
  };
  // Leaving the header with Tab closes the panel.
  const onBlur = (e: React.FocusEvent<HTMLElement>) => {
    if (open && e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) show(null, { instant: true });
  };

  const active: Record<MenuId, boolean> = {
    solutions: here.startsWith("/solutions"),
    serve: here.startsWith("/who-we-serve"),
    why: here === "/why-serma" || here.startsWith("/work"),
  };
  const phone = siteConfig.contactPhone;

  const pane = (id: MenuId) => ({
    "data-pane": id,
    className: `mega-pane pane-${id}${open === id ? " is-open" : ""}`,
    id: `menu-${id}`,
    inert: open !== id,
    style: { "--from": open === id ? dir : MENUS.indexOf(id) < MENUS.indexOf(last) ? -1 : 1 } as React.CSSProperties,
  });

  return (
    <>
      <aside className="bar" aria-label={BAR.link[locale]}>
        <p className="wrap">
          <span>{BAR.text[locale]}</span>
          <Link href={to(locale, "/pricing#pilot")}>{BAR.link[locale]}</Link>
        </p>
      </aside>
      <header
        ref={root}
        className={`head${open ? " is-open" : ""}${instant ? " is-instant" : ""}`}
        onKeyDown={onKey}
        onBlur={onBlur}
        onPointerLeave={hover(null)}
        onPointerEnter={keep}
      >
        <div className="wrap head-row">
          <Link href={to(locale, "/")} className="head-logo" aria-label={UI.home[locale]} onPointerEnter={hover(null)}>
            <Logo />
          </Link>
          <nav className="head-nav" aria-label={UI.mainNav[locale]}>
            {MENUS.map((id) => (
              <button
                key={id}
                type="button"
                data-menu={id}
                className={`head-link${active[id] ? " is-here" : ""}`}
                aria-expanded={open === id}
                aria-controls={`menu-${id}`}
                onPointerEnter={hover(id)}
                onClick={(e) => {
                  // A click right after hover opened it should not slam it shut.
                  if (open === id && !byHover.current) show(null);
                  else show(id, { instant: e.detail === 0 });
                }}
                onKeyDown={onTriggerKey(id)}
              >
                {NAV[id].label[locale]}
                <ChevronDown aria-hidden="true" size={16} strokeWidth={1.75} />
              </button>
            ))}
            <Link href={to(locale, "/pricing")} className={`head-link${here === "/pricing" ? " is-here" : ""}`} aria-current={here === "/pricing" ? "page" : undefined} onPointerEnter={hover(null)}>
              {NAV.pricing[locale]}
            </Link>
            <Link href={to(locale, "/about")} className={`head-link${here === "/about" ? " is-here" : ""}`} aria-current={here === "/about" ? "page" : undefined} onPointerEnter={hover(null)}>
              {NAV.about[locale]}
            </Link>
            <span className="head-mark" aria-hidden="true" />
          </nav>
          <div className="head-side" onPointerEnter={hover(null)}>
            {phone ? (
              <a className="head-tel" href={`tel:${phone.e164}`}>
                <PhoneIcon aria-hidden="true" size={16} strokeWidth={1.75} />
                {phone.display}
              </a>
            ) : null}
            <LanguageLink locale={locale} href={mirror(pathname)} className="head-quiet" />
            <button type="button" className="head-quiet head-login" onClick={() => setLogin(true)}>
              {UI.login[locale]}
            </button>
            <Link href={to(locale, "/contact")} className="btn btn-solid btn-head">
              <span className="long">{UI.preview[locale]}</span>
              <span className="short">{UI.previewShort[locale]}</span>
            </Link>
            <button type="button" className="head-burger" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(true)}>
              <span className="burger" aria-hidden="true" />
              {UI.menu[locale]}
            </button>
          </div>
        </div>

        <div className="mega" ref={panel} onPointerEnter={keep}>
          <div className="mega-bg" aria-hidden="true" />
          <div {...pane("solutions")}>
            <ul className="wrap mega-grid mega-4">
              {SOLUTIONS.map((s) => (
                <li key={s.slug}>
                  <Link href={to(locale, `/solutions/${s.slug}`)} className="mega-item" aria-current={here === `/solutions/${s.slug}` ? "page" : undefined}>
                    <SystemIcon slug={s.slug} />
                    <strong>{s.name[locale]}</strong>
                    <span>{s.line[locale]}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a href={asset(demoHref(locale))} className="mega-item mega-demo">
                  <ArrowUpRight aria-hidden="true" size={22} strokeWidth={1.5} />
                  <strong>{NAV.solutions.demoTitle[locale]}</strong>
                  <span>{NAV.solutions.demoLine[locale]}</span>
                </a>
              </li>
            </ul>
            <p className="wrap mega-foot">
              <Link href={to(locale, "/solutions")}>{NAV.solutions.all[locale]}</Link>
            </p>
          </div>
          <div {...pane("serve")}>
            <ul className="wrap mega-grid mega-3 mega-photos">
              {INDUSTRIES.map((n) => (
                <li key={n.slug}>
                  <Link href={to(locale, `/who-we-serve/${n.slug}`)} className="mega-item mega-photo" aria-current={here === `/who-we-serve/${n.slug}` ? "page" : undefined}>
                    <img src={asset(`/media/site/${n.picture.name}-${PICTURE_VERSION}-640.webp`)} alt="" width={160} height={108} loading="lazy" style={{ objectPosition: n.picture.focus }} />
                    <span className="mega-text">
                      <strong>{n.name[locale]}</strong>
                      <span>{n.line[locale]}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="wrap mega-foot">
              <Link href={to(locale, "/who-we-serve")}>{NAV.serve.all[locale]}</Link>
            </p>
          </div>
          <div {...pane("why")}>
            <ul className="wrap mega-grid mega-4">
              {NAV.why.items.map((i) => (
                <li key={i.href}>
                  <Link href={to(locale, i.href)} className="mega-item" onClick={() => show(null)}>
                    <strong>{i.name[locale]}</strong>
                    <span>{i.line[locale]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mega-edge" aria-hidden="true" />
        </div>
      </header>
      <MobileMenu locale={locale} open={mobile} onClose={() => setMobile(false)} onLogin={() => setLogin(true)} langHref={mirror(pathname)} />
      <LoginDialog locale={locale} open={login} onClose={() => setLogin(false)} />
    </>
  );
}
