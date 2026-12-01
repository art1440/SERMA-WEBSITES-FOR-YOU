import type { Locale } from "@/i18n/types";

/**
 * Spanish and English are separate documents (each has its own root layout), so a link
 * from /es to /privacy loads a fresh page and would otherwise forget the visit's language.
 * In-page links stay on /es. Other pages get ?lang=es, which the language provider already honors.
 * English links are unchanged.
 */
export function localeHref(href: string, locale: Locale): string {
  if (locale !== "es" || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) return href;
  if (href.startsWith("/#")) return `/es/${href.slice(1)}`;
  if (href === "/") return "/es/";
  if (href.startsWith("/es")) return href;
  const hashAt = href.indexOf("#");
  const hash = hashAt >= 0 ? href.slice(hashAt) : "";
  const path = hashAt >= 0 ? href.slice(0, hashAt) : href;
  if (/[?&]lang=/.test(path)) return href;
  return `${path}${path.includes("?") ? "&" : "?"}lang=es${hash}`;
}
