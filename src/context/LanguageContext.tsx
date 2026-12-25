"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { dictionaries, type Dictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/types";
import { BASE_PATH } from "@/lib/asset";
import { barePath, homeUrl, isHomePath, langFromSearch, readLangPref, writeLangPref } from "@/lib/langPref";

/**
 * Language engine.
 * - `/es` is Spanish in the server HTML; `/` is English.
 * - A `?lang=` hint or a stored `serma_lang` preference wins after hydration.
 * - First visit with no preference leaves the URL language in place and the homepage modal asks.
 * - Switching writes `serma_lang` so the first-visit modal never returns.
 */
type LanguageContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
  /** Explicit language pick: sets the locale and, on the home page, moves the URL between / and /es. */
  switchLocale: (next: Locale) => void;
  /** BCP-47 tag for Intl formatting. */
  intlLocale: "en-US" | "es-US";
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const isEsPath = (pathname: string) => barePath(pathname) === "/es";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // /es renders Spanish from the very first (server) render so the exported HTML is Spanish.
  const [locale, setLocaleState] = useState<Locale>(isEsPath(pathname) ? "es" : "en");
  const lastPath = useRef(barePath(pathname));

  // After hydration: ?lang= wins, then a stored preference. First visit with neither
  // leaves the document language alone so the homepage modal can ask.
  useEffect(() => {
    const hint = langFromSearch();
    if (hint) {
      writeLangPref(hint);
      setLocaleState(hint);
      if (isHomePath(window.location.pathname) && isEsPath(window.location.pathname) !== (hint === "es")) {
        window.location.replace(homeUrl(hint));
      }
      return;
    }
    const stored = readLangPref();
    if (!stored) return;
    setLocaleState(stored);
    if (isHomePath(window.location.pathname) && isEsPath(window.location.pathname) !== (stored === "es")) {
      window.location.replace(homeUrl(stored));
    }
  }, []);

  // Arriving on /es (link, back/forward) makes Spanish the visitor's language for the rest of the visit.
  useEffect(() => {
    if (isEsPath(pathname)) setLocaleState("es");
    lastPath.current = barePath(pathname);
  }, [pathname]);

  // Back/forward between / and /es follows the URL; other history moves (tabs, other pages) leave the language alone.
  useEffect(() => {
    const onPop = () => {
      const now = barePath(window.location.pathname);
      const before = lastPath.current;
      lastPath.current = now;
      if (now === before) return;
      if (now === "/es") setLocaleState("es");
      else if (now === "" && before === "/es") setLocaleState("en");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Keep <html lang> in sync so screen readers switch pronunciation (WCAG 3.1.1).
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    writeLangPref(next);
    setLocaleState(next);
  }, []);

  const switchLocale = useCallback((next: Locale) => {
    writeLangPref(next);
    setLocaleState(next);
    const here = barePath(window.location.pathname);
    if (here !== "" && here !== "/es") return; // legal pages keep their own URL
    if (here === (next === "es" ? "/es" : "")) return;
    const target = next === "es" ? "/es/" : "/";
    // Same document, new URL: the open tab and scroll position survive. Next syncs usePathname.
    window.history.pushState(null, "", `${BASE_PATH}${target}${window.location.search}${window.location.hash}`);
    lastPath.current = barePath(window.location.pathname);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      setLocale,
      switchLocale,
      intlLocale: locale === "es" ? "es-US" : "en-US",
    }),
    [locale, setLocale, switchLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>.");
  return ctx;
}
