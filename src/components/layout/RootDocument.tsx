import type { ReactNode } from "react";
import { BootLoader } from "@/components/layout/BootLoader";
import { Providers } from "@/components/layout/Providers";
import { SkipLink } from "@/components/layout/SkipLink";
import { cinzel, displaySerif, geist, geistMono, workSans } from "@/app/fonts";
import { buildCsp } from "@/config/csp";
import { siteConfig } from "@/config/site";
import { BASE_PATH } from "@/lib/asset";
import { BOOT_SCRIPT, BOOT_SKIP_SCRIPT } from "@/lib/bootLoader";
import { OFFER_INIT_SCRIPT } from "@/data/pricing";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { WORK_SEEN_SCRIPT } from "@/lib/workSeen";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";
/** Only when a host cannot send the header itself (Netlify sends it from the build). */
const cspMeta = process.env.CSP_META === "true";

const SITE_DESCRIPTION =
  "Websites for food trucks, barbershops, beauty salons and any local business that runs on customers, built to turn searches into calls. We write and build it for you, and you only pay once you’ve seen it and said yes. Get your free preview.";

/** Structured data for search engines. Only facts we hold: no ratings, reviews, addresses or prices. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  url: `${siteUrl}${BASE_PATH}/`,
  description: SITE_DESCRIPTION,
  ...(siteConfig.contactEmail ? { email: siteConfig.contactEmail } : {}),
  ...(siteConfig.contactPhone ? { telephone: siteConfig.contactPhone.e164 } : {}),
  areaServed: { "@type": "Country", name: "US" },
  availableLanguage: ["en", "es"],
};

/**
 * The document shell. English and Spanish each have their own root layout so the
 * server HTML carries the right `lang` (a nested layout cannot change <html>).
 */
export function RootDocument({ lang, children }: { lang: "en" | "es"; children: ReactNode }) {
  return (
    <html
      lang={lang}
      data-scroll-behavior="smooth"
      className={`${displaySerif.variable} ${workSans.variable} ${geistMono.variable} ${cinzel.variable} ${geist.variable}`}
      // The inline script below may add `dark` to <html> before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {cspMeta ? <meta httpEquiv="Content-Security-Policy" content={buildCsp({ meta: true })} /> : null}
        {/* Sets html.dark before first paint (no flash of the wrong theme). Inline scripts are allowed by the CSP. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* Hides the holiday price before first paint once the printed end date has passed. */}
        <script dangerouslySetInnerHTML={{ __html: OFFER_INIT_SCRIPT }} />
        {/* Unpins the phone "Our work" row before first paint if this visit already walked it (lib/workSeen.ts). */}
        <script dangerouslySetInnerHTML={{ __html: WORK_SEEN_SCRIPT }} />
        {/* Hides the loading screen before first paint when this tab already showed it. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SKIP_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        {/* No-JS visitors and non-JS crawlers see the page, not a permanent cover. */}
        <noscript dangerouslySetInnerHTML={{ __html: "<style>#boot-loader{display:none !important}</style>" }} />
        <BootLoader lang={lang} />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <Providers>
          <SkipLink />
          {children}
        </Providers>
      </body>
    </html>
  );
}
