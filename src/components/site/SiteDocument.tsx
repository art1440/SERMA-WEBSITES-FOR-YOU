import type { ReactNode } from "react";
import { archivo } from "@/app/site-fonts";
import { buildCsp } from "@/config/csp";
import { UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { HEAD_SCRIPT } from "@/lib/site/headScript";
import { organizationGraph } from "@/lib/site/jsonld";
import { JsonLd } from "./JsonLd";
import { CtaDock } from "./CtaDock";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { LanguageDock } from "./Language";
import { RevealObserver } from "./Reveal";

/** Only when a host cannot send the header itself (Netlify sends it from the build). */
const cspMeta = process.env.CSP_META === "true";

/** Document shell for the main site. English and Spanish each get their own, so `lang` is in the HTML. */
export function SiteDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={archivo.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {cspMeta ? <meta httpEquiv="Content-Security-Policy" content={buildCsp({ meta: true })} /> : null}
        <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
        <JsonLd data={organizationGraph(locale)} />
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
