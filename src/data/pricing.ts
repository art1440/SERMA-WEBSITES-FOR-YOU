import type { L10n } from "@/i18n/types";

/**
 * The three plans on the Pricing tab, and the single source of truth for every price on the
 * site: the cards, the price comparison bars, the "Why Serma" table, the hero chip, the enquiry
 * form, the FAQ (through `priceTokens`) and the Terms.
 *
 * How a plan is paid: a one-time BUILD FEE (designing, writing and building the site) plus a
 * MONTHLY price (hosting, speed, uptime, support and the updates listed in the plan). Nothing is
 * due until the client approves the finished site; on that day the build fee and the first month
 * are due and the plan's PLAN.termMonths minimum starts, then it runs month to month.
 *
 * Pricing strategy (keep it when changing numbers):
 *  - Business costs LESS to build than Starter. A one-page site is quick to outgrow, so the
 *    cheaper build makes the fuller plan the easy first step; the card shows the saving.
 *  - Growth is shown first and highlighted ("Most complete"). Its build fee is quoted per site
 *    (`buildFee: null`): Growth sites vary the most, and BuildFeePanel explains what sets it.
 *  - Each card lists only what differs; what every plan gets lives once in EVERY_PLAN. Lines
 *    with `off: true` are shown greyed out with a cross: what that plan is missing.
 */
export type Feature = L10n & {
  /** Not included in this plan: shown greyed out with a cross, so the step up is visible. */
  off?: boolean;
};

export type Tier = {
  id: "starter" | "business" | "growth";
  name: L10n;
  tagline: L10n;
  /** Monthly price in whole US dollars. */
  monthly: number;
  /** One-time build fee in whole US dollars, or null when it is quoted for each site. */
  buildFee: number | null;
  /** The highlighted plan: navy card, rim light, lifted, with `badge`. */
  featured?: boolean;
  badge?: L10n;
  features: Feature[];
};

export const PLAN = {
  /** Minimum length of a plan, in months, counted from the day the client approves the site. */
  termMonths: 12,
} as const;

/** Included in every plan: shown once above the cards instead of repeated on each. */
export const EVERY_PLAN: L10n[] = [
  { en: "Every word written for you", es: "Todos los textos escritos por nosotros" },
  { en: "Your best photos, picked and cropped", es: "Sus mejores fotos, elegidas y recortadas" },
  { en: "Fast on every phone, with a call button", es: "Rápido en cualquier teléfono, con botón para llamar" },
  { en: "Live on your own domain", es: "Publicado en su propio dominio" },
  { en: "Hosting, speed and uptime monitoring", es: "Hospedaje, velocidad y monitoreo constante" },
  { en: "Google Business Profile makeover", es: "Renovación de su Perfil de Google Business" },
  { en: "See it finished before you pay", es: "Lo ve terminado antes de pagar" },
];

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: { en: "Starter", es: "Inicial" },
    tagline: {
      en: "One sharp page so customers can find you and call.",
      es: "Una página impecable para que lo encuentren y le llamen.",
    },
    monthly: 99,
    buildFee: 499,
    features: [
      { en: "One page: your services, hours, map and contact", es: "Una página: servicios, horario, mapa y contacto" },
      { en: "1 round of changes before launch", es: "1 ronda de cambios antes de publicar" },
      { en: "Replies within 1 business day", es: "Respuesta en 1 día hábil" },
      { en: "Contact form and booking button", es: "Formulario de contacto y botón para agendar", off: true },
      { en: "Set up for local Google searches", es: "Configuración para búsquedas locales en Google", off: true },
      { en: "Monthly text and photo updates", es: "Cambios de texto y fotos cada mes", off: true },
    ],
  },
  {
    id: "business",
    name: { en: "Business", es: "Negocio" },
    tagline: {
      en: "A full website that wins the customers comparing you with the shop next door.",
      es: "Un sitio completo que gana a los clientes que lo comparan con el negocio de al lado.",
    },
    monthly: 149,
    buildFee: 299,
    features: [
      { en: "Up to 5 pages: home, services, about, gallery, contact", es: "Hasta 5 páginas: inicio, servicios, nosotros, galería, contacto" },
      { en: "Contact form that goes straight to your inbox", es: "Formulario de contacto que llega directo a su correo" },
      { en: "Booking button for the app you already use", es: "Botón para agendar con la aplicación que ya usa" },
      { en: "Set up to show up in local Google searches", es: "Configurado para aparecer en búsquedas locales de Google" },
      { en: "Small text and photo updates every month", es: "Cambios pequeños de texto y fotos cada mes" },
      { en: "2 rounds of changes before launch", es: "2 rondas de cambios antes de publicar" },
      { en: "Replies within 1 business day", es: "Respuesta en 1 día hábil" },
      { en: "Your site in Spanish too", es: "Su sitio también en español", off: true },
    ],
  },
  {
    id: "growth",
    name: { en: "Growth", es: "Crecimiento" },
    tagline: {
      en: "Every service on its own page, in English and Spanish, kept fresh all year.",
      es: "Cada servicio con su propia página, en inglés y español, y al día todo el año.",
    },
    monthly: 199,
    buildFee: null,
    featured: true,
    badge: { en: "Most complete", es: "El más completo" },
    features: [
      { en: "Up to 10 pages, one for every service", es: "Hasta 10 páginas, una para cada servicio" },
      { en: "Your whole site in English and Spanish", es: "Todo su sitio en inglés y español" },
      { en: "Contact form, booking button and local Google setup", es: "Formulario, botón para agendar y configuración para Google local" },
      { en: "Your best Google reviews shown on your site", es: "Sus mejores reseñas de Google en su sitio" },
      { en: "A fresh post on your Google profile every month", es: "Una publicación nueva en su perfil de Google cada mes" },
      { en: "Monthly updates, plus new photos and offers every quarter", es: "Cambios cada mes, y fotos y ofertas nuevas cada trimestre" },
      { en: "Unlimited changes before launch", es: "Cambios ilimitados antes de publicar" },
      { en: "Same-day priority replies", es: "Respuesta prioritaria el mismo día" },
    ],
  },
];

/** "$1,299". Both languages use U.S. number conventions. */
export function usd(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

const tier = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/** The lowest monthly price on the site ("Websites from $99/mo"). */
export const FROM_MONTHLY = Math.min(...TIERS.map((t) => t.monthly));
/** The lowest set build fee (Business). */
export const FROM_BUILD = Math.min(...TIERS.flatMap((t) => (t.buildFee === null ? [] : [t.buildFee])));
/** How much less Business costs to build than Starter (shown on the Business card). */
export const BUILD_SAVING = (tier("starter").buildFee ?? 0) - (tier("business").buildFee ?? 0);

/**
 * Price tokens for copy kept outside this file (FAQ answers, Terms), so a price is only ever
 * typed once. Use them with `fill()`: "Starter is {starter}/mo".
 */
export function priceTokens(): Record<string, string> {
  return {
    starter: usd(tier("starter").monthly),
    business: usd(tier("business").monthly),
    growth: usd(tier("growth").monthly),
    starterBuild: usd(tier("starter").buildFee ?? 0),
    businessBuild: usd(tier("business").buildFee ?? 0),
    buildSaving: usd(BUILD_SAVING),
    fromMonthly: usd(FROM_MONTHLY),
    fromBuild: usd(FROM_BUILD),
    term: String(PLAN.termMonths),
  };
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
