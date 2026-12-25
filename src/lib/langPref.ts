import type { Locale } from "@/i18n/types";
import { BASE_PATH } from "@/lib/asset";

/** First-visit language choice. Kept in the visitor's browser only; never sent to us. */
export const LANG_KEY = "serma_lang";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "es";
}

export function readLangPref(): Locale | null {
  try {
    const stored = localStorage.getItem(LANG_KEY);
    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function writeLangPref(locale: Locale): void {
  try {
    localStorage.setItem(LANG_KEY, locale);
  } catch {
    /* storage unavailable: the choice lasts for this page only */
  }
}

export function langFromSearch(search = typeof window === "undefined" ? "" : window.location.search): Locale | null {
  const hint = new URLSearchParams(search).get("lang");
  return isLocale(hint) ? hint : null;
}

/** Path without the deployment base path or trailing slash ("" is the English home page). */
export function barePath(pathname: string): string {
  const p = BASE_PATH && pathname.startsWith(BASE_PATH) ? pathname.slice(BASE_PATH.length) : pathname;
  return p.replace(/\/+$/, "");
}

export function isHomePath(pathname: string): boolean {
  const path = barePath(pathname);
  return path === "" || path === "/es";
}

export function homeHref(locale: Locale): string {
  return locale === "es" ? `${BASE_PATH}/es/` : `${BASE_PATH}/`;
}

/** Keep the current hash and any query other than `lang` when moving between / and /es/. */
export function homeUrl(locale: Locale, loc: Pick<Location, "search" | "hash"> = window.location): string {
  const params = new URLSearchParams(loc.search);
  params.delete("lang");
  const query = params.toString();
  return `${homeHref(locale)}${query ? `?${query}` : ""}${loc.hash}`;
}
