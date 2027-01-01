import type { Locale } from "@/i18n/types";

/** Every public page lives at the same path in both languages: `/pricing/` and `/es/pricing/`. */
export function to(locale: Locale, path: string): string {
  const [bare, tail = ""] = split(path);
  const clean = bare === "/" ? "/" : `${bare.replace(/\/+$/, "")}/`;
  return `${locale === "es" ? `/es${clean}` : clean}${tail}`;
}

/** The same page in the other language. `pathname` is what `usePathname()` returns (no base path). */
export function mirror(pathname: string): string {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/es") return "/";
  // One leading slash only: "//other.site/" would be an address on another site.
  if (p.startsWith("/es/")) return `${p.slice(3).replace(/^\/+/, "/")}/`;
  return p === "/" ? "/es/" : `/es${p}/`;
}

/**
 * What the current address carries after its path: a quoted fee, a plan, a section. Added when the
 * language changes. `lang` is dropped, or the new page would send the visitor straight back.
 */
export function carried({ search, hash }: { search: string; hash: string }): string {
  const q = new URLSearchParams(search);
  q.delete("lang");
  const s = q.toString();
  return `${s ? `?${s}` : ""}${hash}`;
}

/** Path without the language prefix or trailing slash: "/es/pricing/" → "/pricing". */
export function neutral(pathname: string): string {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/es") return "/";
  return p.startsWith("/es/") ? p.slice(3) : p;
}

/** The interactive demo is a static file outside the app, so it takes the language as a query. */
export function demoHref(locale: Locale, industry?: string): string {
  const q = new URLSearchParams();
  if (locale === "es") q.set("lang", "es");
  if (industry) q.set("industry", industry);
  const s = q.toString();
  return `/demo${s ? `?${s}` : ""}`;
}

/** Example sites stay at one address and take the language as a query. */
export const exampleHref = (locale: Locale, id: string) => `/work/${id}/${locale === "es" ? "?lang=es" : ""}`;

function split(path: string): [string, string?] {
  const i = path.search(/[?#]/);
  return i < 0 ? [path] : [path.slice(0, i) || "/", path.slice(i)];
}
