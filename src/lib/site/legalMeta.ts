import { legalDocs, type LegalSlug } from "@/i18n/legal";
import type { L10n } from "@/i18n/types";

export const legalTitle = (slug: LegalSlug): L10n => ({ en: legalDocs[slug].en.title, es: legalDocs[slug].es.title });

export const LEGAL_DESCRIPTION: Record<LegalSlug, L10n> = {
  privacy: {
    en: "What this website collects, why, and who can see it. No cookies, no trackers and no sale of personal data.",
    es: "Qué información recopila este sitio, para qué y quién puede verla. Sin cookies, sin rastreadores y sin venta de datos.",
  },
  terms: {
    en: "The terms for Serma website and system plans: billing, term, cancellation, build fee and what each side does.",
    es: "Los términos de los planes de Serma: cobro, duración, cancelación, pago por hacer el sitio y lo que hace cada parte.",
  },
  disclaimer: {
    en: "What the examples, figures and information on this website are, and what they are not.",
    es: "Qué son y qué no son los ejemplos, las cifras y la información de este sitio.",
  },
};
