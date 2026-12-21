"use client";

import type { Locale } from "@/i18n/types";
import "./gallery.css";

/*
 * Referral callout under the pricing cards. Both the referring client and the
 * new business get 1 month free, with no limit.
 */

const COPY = {
  en: {
    eyebrow: "Referral Program · Unlimited",
    title: "Refer a business — both get 1 month free.",
    body: "Know another business owner who wants more clients? Send them our way. Once they sign up, you get 1 month free and they get 1 month free — no limit.",
    cta: "Ask about referrals",
  },
  es: {
    eyebrow: "Recomendaciones · Sin límite",
    title: "Recomiéndenos un negocio. Los dos reciben 1 mes gratis.",
    body: "¿Conoce a otro dueño que quiere más clientes? Pásenos su contacto. En cuanto se inscriba, usted recibe 1 mes gratis y ellos también. Sin límite.",
    cta: "Preguntar por recomendaciones",
  },
} as const;

export function ReferralBand({ locale = "en" }: { locale?: Locale }) {
  const T = COPY[locale];
  return (
    <section className="ref-callout" aria-labelledby="ref-title">
      <p className="ref-pill">{T.eyebrow}</p>
      <h3 id="ref-title" className="ref-callout-title">
        {T.title}
      </h3>
      <p className="ref-callout-body">{T.body}</p>
      <a className="ref-callout-cta" href="#enquire">
        {T.cta}
      </a>
    </section>
  );
}
