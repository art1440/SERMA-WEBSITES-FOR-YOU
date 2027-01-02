import type { Metadata, Viewport } from "next";
import { HOME } from "@/content/site/home";
import type { L10n, Locale } from "@/i18n/types";
import { BASE_PATH } from "@/lib/asset";
import { to } from "./routes";

export const SITE_URL = (process.env.SITE_URL ?? "https://sermawebdesign.com").replace(/\/$/, "");

/** The link-preview picture, one per language (scripts/make-site-share.mjs). */
const share = (locale: Locale) => ({
  url: `${BASE_PATH}/media/site/share-${locale}-v2.jpg`,
  width: 1200,
  height: 630,
  alt: `Serma. ${HOME.hero.line1[locale]} ${HOME.hero.line2[locale]}`,
});

/** Title, description, canonical and the en/es pair for one page. `path` is the language-neutral path. */
export function pageMeta(locale: Locale, path: string, title: L10n, description: L10n): Metadata {
  const abs = (l: Locale) => `${BASE_PATH}${to(l, path)}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: path === "/" ? title[locale] : `${title[locale]} | Serma`,
    description: description[locale],
    alternates: {
      canonical: abs(locale),
      languages: { en: abs("en"), es: abs("es"), "x-default": abs("en") },
    },
    openGraph: {
      type: "website",
      siteName: "SermaWebDesign",
      title: title[locale],
      description: description[locale],
      url: abs(locale),
      images: [share(locale)],
      locale: locale === "es" ? "es_US" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_US"],
    },
    twitter: {
      card: "summary_large_image",
      title: title[locale],
      description: description[locale],
      images: [share(locale).url],
    },
    robots: { index: true, follow: true },
    referrer: "strict-origin-when-cross-origin",
  };
}

/** Matches --ground and --panel in site.css (browser chrome cannot read CSS variables). */
export const siteViewport: Viewport = { themeColor: "#F7F9FB", colorScheme: "light" };
