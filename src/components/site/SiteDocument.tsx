import type { ReactNode } from "react";
import { archivo } from "@/app/site-fonts";
import { buildCsp } from "@/config/csp";
import { siteConfig } from "@/config/site";
import { HOME } from "@/content/site/home";
import { UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { BASE_PATH } from "@/lib/asset";
import { HEAD_SCRIPT } from "@/lib/site/headScript";
import { SITE_URL } from "@/lib/site/meta";
import { CtaDock } from "./CtaDock";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { LanguageDock } from "./Language";
import { RevealObserver } from "./Reveal";

/** Only when a host cannot send the header itself (Netlify sends it from the build). */
const cspMeta = process.env.CSP_META === "true";

/** Facts we hold, and nothing else: no ratings, no address, no prices. */
const jsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}${BASE_PATH}/#serma`,
  name: siteConfig.name,
  alternateName: "Serma",
  url: `${SITE_URL}${BASE_PATH}/`,
  description: HOME.metaDescription[locale],
  email: siteConfig.contactEmail,
  ...(siteConfig.contactPhone ? { telephone: siteConfig.contactPhone.e164 } : {}),
  founder: [
    { "@type": "Person", name: "Sergio Zuñiga" },
    { "@type": "Person", name: "Armando Pineda" },
  ],
  areaServed: { "@type": "Country", name: "US" },
  availableLanguage: ["en", "es"],
});

/** Document shell for the main site. English and Spanish each get their own, so `lang` is in the HTML. */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {cspMeta ? <meta httpEquiv="Content-Security-Policy" content={buildCsp({ meta: true })} /> : null}
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {UI.skip[locale]}
        </a>
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <CtaDock locale={locale} />
        <LanguageDock locale={locale} />
        <RevealObserver />
      </body>
    </html>
  );
}
