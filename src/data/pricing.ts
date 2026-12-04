import type { L10n, Locale } from "@/i18n/types";

/**
 * The three packages on the Pricing tab, and the single source of truth for every price on the
 * site: the cards, the price comparison bars, the "Why Serma" table, the hero chip, the enquiry
 * form and the FAQ all read their numbers from here (the FAQ through `priceTokens`).
 *
 * Two ways to pay. Monthly is the default and the first thing people see:
 *  - monthly: one price a month that includes the build, hosting and care (speed, uptime, support,
 *    and the edits listed in each package). $0 up front. The first payment is due the day the client
 *    approves the finished site, and the plan runs for PLAN.termMonths from that day, then month to month.
 *  - once: a one-time build fee quoted after the intro call, plus PLAN.careMonthly a month for hosting and care.
 *
 * `from: true` shows "from" before a price: the exact figure is set on the 15-minute call.
 * Every feature is a two-language string. A feature with `soon: true` is shown with a
 * "When it launches" tag (the phone side is still being built).
 */
export type Billing = "monthly" | "once";

export const BILLINGS: readonly Billing[] = ["monthly", "once"] as const;

export type Feature = L10n & { soon?: boolean };

export type Price = {
  /** Whole US dollars. */
  amount: number;
  /** True when the price is a starting point ("from $149/mo"). */
  from: boolean;
};

export type Tier = {
  id: "starter" | "business" | "growth";
  name: L10n;
  tagline: L10n;
  prices: Record<Billing, Price>;
  /** The middle card: lifted and marked "Most popular". */
  featured?: boolean;
  /** "Everything in X, plus:" line above the list (tiers 2 and 3). */
  inherits?: L10n;
  features: Feature[];
};

export const PLAN = {
  /** Minimum length of a monthly plan, in months, counted from the day the client approves the site. */
  termMonths: 12,
  /** Hosting and care on a one-time build, in US dollars a month. */
  careMonthly: 49,
} as const;

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: { en: "Starter", es: "Inicial" },
    tagline: {
      en: "Everything a customer needs to call you, on one sharp page.",
      es: "Todo lo que un cliente necesita para llamarle, en una página impecable.",
    },
    prices: {
      monthly: { amount: 99, from: false },
      once: { amount: 999, from: true },
    },
    features: [
      { en: "One-page website (services, hours, location, contact)", es: "Sitio de una página (servicios, horario, ubicación, contacto)" },
      { en: "15-minute intro call to get your details", es: "Llamada de presentación de 15 minutos" },
      { en: "Copy written for you, approved by you", es: "Textos redactados por nosotros, aprobados por usted" },
      { en: "Your best photos, picked and cropped", es: "Sus mejores fotos, elegidas y recortadas" },
      { en: "Tap-to-call button on every screen", es: "Botón para llamar en cada pantalla" },
      { en: "Fast on any phone", es: "Rápido en cualquier teléfono" },
      { en: "Live on a custom domain", es: "Publicado en un dominio personalizado" },
      { en: "Free Google Business Profile makeover", es: "Renovación gratis de su Perfil de Google Business" },
      { en: "See the finished draft before you pay", es: "Vea el borrador terminado antes de pagar" },
      { en: "1 round of revisions", es: "1 ronda de cambios" },
    ],
  },
  {
    id: "business",
    name: { en: "Business", es: "Negocio" },
    tagline: {
      en: "The full website that makes you look like the best in town.",
      es: "El sitio completo que lo hace ver como el mejor de la zona.",
    },
    prices: {
      monthly: { amount: 149, from: true },
      once: { amount: 1299, from: true },
    },
    featured: true,
    inherits: { en: "Everything in Starter, plus:", es: "Todo lo de Inicial, y además:" },
    features: [
      { en: "Up to 5 pages (home, services, about, gallery, contact)", es: "Hasta 5 páginas (inicio, servicios, nosotros, galería, contacto)" },
      { en: "Enquiry form that lands in your inbox", es: "Formulario de contacto que llega a su correo" },
      { en: "Link to the booking tool you already use", es: "Enlace a la herramienta de citas que ya usa" },
      { en: "Basic local SEO (titles, descriptions, map)", es: "SEO local básico (títulos, descripciones, mapa)" },
      { en: "2 rounds of revisions", es: "2 rondas de cambios" },
      { en: "Small text and photo edits each month", es: "Cambios pequeños de texto y fotos cada mes" },
      { en: "Replies within one business day", es: "Respuesta en un día hábil" },
    ],
  },
  {
    id: "growth",
    name: { en: "Growth", es: "Crecimiento" },
    tagline: {
      en: "Your site in English and Spanish, plus the phone tools as they launch.",
      es: "Su sitio en inglés y español, más las herramientas del teléfono al lanzarse.",
    },
    prices: {
      monthly: { amount: 199, from: true },
      once: { amount: 1699, from: true },
    },
    inherits: { en: "Everything in Business, plus:", es: "Todo lo de Negocio, y además:" },
    features: [
      { en: "Up to 10 pages, one per service", es: "Hasta 10 páginas, una por servicio" },
      { en: "Bilingual site (English and Spanish)", es: "Sitio bilingüe (inglés y español)" },
      { en: "Unlimited revisions before launch", es: "Cambios ilimitados antes del lanzamiento" },
      { en: "Priority same-day replies", es: "Respuesta prioritaria el mismo día" },
      { en: "Quarterly refresh of photos and offers", es: "Actualización trimestral de fotos y ofertas" },
      { en: "Missed calls answered by text in seconds", es: "Llamadas perdidas contestadas por mensaje de texto en segundos", soon: true },
      { en: "Online booking with deposits", es: "Citas en línea con anticipo", soon: true },
      { en: "Automatic reminder the day before", es: "Recordatorio automático un día antes", soon: true },
    ],
  },
];

/** "$1,299". Both languages use U.S. number conventions. */
export function usd(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

/** The lowest monthly price on the site ("Websites from $99/mo"). */
export const FROM_MONTHLY = Math.min(...TIERS.map((t) => t.prices.monthly.amount));

const tier = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/**
 * Price tokens for copy kept outside this file (FAQ answers, dictionary lines), so a price is
 * only ever typed once. Use them with `fill()`: "Starter is {starter}/mo".
 */
export function priceTokens(): Record<string, string> {
  return {
    starter: usd(tier("starter").prices.monthly.amount),
    business: usd(tier("business").prices.monthly.amount),
    growth: usd(tier("growth").prices.monthly.amount),
    starterOnce: usd(tier("starter").prices.once.amount),
    businessOnce: usd(tier("business").prices.once.amount),
    growthOnce: usd(tier("growth").prices.once.amount),
    fromMonthly: usd(FROM_MONTHLY),
    care: usd(PLAN.careMonthly),
    term: String(PLAN.termMonths),
  };
}

/** One package's price as words, for screen readers: "Business: from $149 a month". */
export function spokenPrice(t: Tier, billing: Billing, locale: Locale): string {
  const p = t.prices[billing];
  const words = {
    en: { from: "from ", monthly: " a month", once: " one-time" },
    es: { from: "desde ", monthly: " al mes", once: " en un solo pago" },
  }[locale];
  return `${t.name[locale]}: ${p.from ? words.from : ""}${usd(p.amount)}${words[billing]}`;
}

/**
 * The promises shown above the packages, side by side. Each applies to EVERY package, so only
 * keep one while you can honor it for every client. Remove an entry to drop it; an empty list
 * hides the banner. `icon` picks the glyph in PricingSection.
 * The 7-day promise says "ready to review" (not "live") on purpose: going live also waits on
 * the client's approval.
 */
export type Promise = {
  icon: "shield" | "clock" | "map";
  title: { en: string; es: string };
  detail: { en: string; es: string };
};

export const PROMISES: Promise[] = [
  {
    icon: "shield",
    title: { en: "Love it or don't pay", es: "Si no le encanta, no paga" },
    detail: {
      en: "See your finished site before you pay a cent. Don't love it? Walk away and owe nothing.",
      es: "Vea su sitio terminado antes de pagar un centavo. ¿No le encanta? Se va sin deber nada.",
    },
  },
  {
    icon: "clock",
    title: { en: "Ready in 7 days", es: "Listo en 7 días" },
    detail: {
      en: "Ready to review within 7 days of our intro call, or your first month is free.",
      es: "Listo para revisar a más tardar 7 días después de nuestra llamada, o su primer mes es gratis.",
    },
  },
  {
    icon: "map",
    title: { en: "Free Google profile makeover", es: "Perfil de Google renovado, gratis" },
    detail: {
      en: "With every package we set up or polish your Google Business Profile so you stand out in Maps.",
      es: "Con cada paquete creamos o mejoramos su Perfil de Google Business para que destaque en Maps.",
    },
  },
];
