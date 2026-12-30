"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Wordmark } from "@/components/ui/Wordmark";
import type { Locale } from "@/i18n/types";
import { barePath, homeUrl, isHomePath, langFromSearch, readLangPref, writeLangPref } from "@/lib/langPref";
import { EASE_EDITORIAL } from "@/lib/motion";
import { useFocusTrap } from "@/lib/useFocusTrap";
import "./language-modal.css";

function bootSettled(): boolean {
  const root = document.documentElement;
  return root.classList.contains("boot-skip") || root.classList.contains("boot-off");
}

/**
 * First-visit language picker for `/` and `/es/`. Rendered only after hydration,
 * and only when `serma_lang` is unset, so crawlers and returning visitors see the page.
 */
export function LanguageModal() {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!isHomePath(window.location.pathname)) return;

    const hint = langFromSearch();
    if (hint) {
      writeLangPref(hint);
      const onEs = barePath(window.location.pathname) === "/es";
      if ((hint === "es") !== onEs) {
        window.location.replace(homeUrl(hint));
      }
      return;
    }

    const stored = readLangPref();
    if (stored) {
      const onEs = barePath(window.location.pathname) === "/es";
      if ((stored === "es") !== onEs) window.location.replace(homeUrl(stored));
      return;
    }

    let cancelled = false;
    let fallback = 0;
    let observer: MutationObserver | null = null;
    const reveal = () => {
      if (cancelled || readLangPref()) return;
      observer?.disconnect();
      window.clearTimeout(fallback);
      setOpen(true);
    };

    if (bootSettled()) {
      reveal();
      return;
    }

    observer = new MutationObserver(() => {
      if (bootSettled()) reveal();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    fallback = window.setTimeout(reveal, 8000);
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.clearTimeout(fallback);
    };
  }, [mounted]);

  const choose = useCallback((locale: Locale) => {
    writeLangPref(locale);
    setLeaving(true);
    const onEs = barePath(window.location.pathname) === "/es";
    const needsNav = (locale === "es") !== onEs;
    window.setTimeout(() => {
      setOpen(false);
      if (needsNav) window.location.assign(homeUrl(locale));
    }, 220);
  }, []);

  const keepOpen = useCallback(() => undefined, []);
  useFocusTrap(dialogRef, open && !leaving, keepOpen);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    const main = document.getElementById("main");
    const nav = document.querySelector(".gx .nav");
    const foot = document.querySelector(".gx .foot");
    const dock = document.querySelector(".gx .dock");
    const covered = [main, nav, foot, dock].filter((el): el is HTMLElement => el instanceof HTMLElement);
    for (const el of covered) el.inert = true;
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      for (const el of covered) el.inert = false;
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="lang-modal"
          className="lang-modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: leaving ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
        >
          <div className="lang-modal-scrim" aria-hidden="true" />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lang-modal-title"
            aria-describedby="lang-modal-sub"
            className="lang-modal"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: leaving ? 0 : 1, y: leaving ? 10 : 0, scale: leaving ? 0.98 : 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
          >
            <div className="lang-modal-brand">
              <Wordmark className="text-[#0B1220]" markClassName="h-7" />
            </div>
            <h2 id="lang-modal-title" className="lang-modal-title">
              Choose your language
            </h2>
            <p id="lang-modal-sub" className="lang-modal-sub" lang="es">
              Elija su idioma
            </p>
            <div className="lang-modal-grid">
              <button
                type="button"
                className="lang-modal-choice is-primary"
                data-autofocus
                onClick={() => choose("en")}
              >
                <span className="lang-modal-badge" aria-hidden="true">
                  EN
                </span>
                <span className="lang-modal-label">English</span>
              </button>
              <button type="button" className="lang-modal-choice" onClick={() => choose("es")}>
                <span className="lang-modal-badge" aria-hidden="true">
                  ES
                </span>
                <span className="lang-modal-label" lang="es">
                  Español
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
