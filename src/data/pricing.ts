import type { L10n, Locale } from "@/i18n/types";

/**
 * The three packages on the Pricing tab, and the single source of truth for every price on the
 * site: the cards, the "Why Serma" table, the hero chip, the enquiry form and the FAQ all read
 * their numbers from here (the FAQ through `priceTokens`).
 *
 * The site shows monthly prices only. Every new site also has a one-time build fee, and that fee
 * is never printed as a number: it depends on the business and how much goes on the site, so it
 * is quoted on the intro call (BUILD_FEE). The build fee and the first month are due when the
 * client approves the finished site. The plan then runs for PLAN.termMonths from the date of that
 * first payment (see /terms), then month to month.
 *
 * Monthly prices are flat: `from` is false, so no card says "from".
 * Every feature is a two-language string. `excluded: true` is a limit (Starter), shown without a check.
 */
export type Feature = L10n & { soon?: boolean; excluded?: boolean };

export type Price = {
  /** Whole US dollars a month. */
  amount: number;
  /** True when the price is a starting point. Monthly prices are flat, so this stays false. */
  from: boolean;
};

export type Tier = {
  id: "starter" | "business" | "growth";
  name: L10n;
  tagline: L10n;
  /** The monthly price. */
  price: Price;
  /** The highlighted card: lifted and marked "Most popular". */
  featured?: boolean;
  /** "Everything in X, plus:" line above the list (Business and Growth). */
  inherits?: L10n;
  /** Short line under Growth's monthly price. */
  closer?: L10n;
  /** One line under the name: who this package is for. */
  bestFor: L10n;
  /** Small label beside the name (Growth: "More customers"). */
  kicker?: L10n;
  /** Button label, when it differs from "Choose {name}". */
  cta?: L10n;
  features: Feature[];
};

export const PLAN = {
  /** Minimum length of a monthly plan, in months, counted from the date of the first payment. */
  termMonths: 12,
  /** Hosting fee named in the terms for older pay-once builds, in US dollars a month. Not shown on the pricing cards. */
  careMonthly: 29,
} as const;

/**
 * The one-time build fee. Deliberately no number: it varies from business to business.
 * `line` sits under every monthly price; `title` and `body` explain it once under the packages.
 */
export const BUILD_FEE = {
  line: {
    en: "+ a one-time build fee, quoted for your business",
    es: "+ un pago único de creación, cotizado para su negocio",
  },
  title: {
    en: "About the one-time build fee",
    es: "Sobre el pago único de creación",
  },
  body: {
    en: "Every business is different, so every build is too. Your one-time build fee depends on the size of your business and how much you want on your site: how many pages, services or menu items, photos, and features like booking or ordering. A food truck with one menu costs less to build than a salon with ten services and online booking. We quote you the exact amount when we get back to you, before you commit to anything, and nothing is due until you’ve seen your finished site and said yes.",
    es: "Cada negocio es diferente, y cada sitio también. Su pago único de creación depende del tamaño de su negocio y de lo que quiera en su sitio: cuántas páginas, servicios o platillos, fotos y funciones como citas o pedidos. Un food truck con un solo menú cuesta menos que un salón con diez servicios y citas en línea. Le damos el monto exacto cuando le contactemos, antes de que se comprometa a nada, y no paga nada hasta ver su sitio terminado y decir que sí.",
  },
} as const;

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: { en: "Starter", es: "Inicial" },
    tagline: {
      en: "One simple page so customers can find and call you.",
      es: "Una página sencilla para que sus clientes lo encuentren y le llamen.",
    },
    bestFor: { en: "Best for getting found and called, fast.", es: "Ideal para que lo encuentren y le llamen, rápido." },
    price: { amount: 99, from: false },
    features: [
      { en: "One-page site with your services, hours, and location", es: "Sitio de una página con sus servicios, horario y ubicación" },
      { en: "Tap-to-call button and map", es: "Botón para llamar y mapa" },
      { en: "Hosting, domain, and security included", es: "Hospedaje, dominio y seguridad incluidos" },
      { en: "1 small edit a month", es: "1 cambio pequeño al mes" },
      {
        en: "No extra pages, contact form, booking or social links, or Spanish",
        es: "Sin páginas extra, formulario, enlaces de citas o redes, ni español",
        excluded: true,
      },
    ],
  },
  {
    id: "business",
    name: { en: "Business", es: "Negocio" },
    tagline: {
      en: "A full website that makes your business look professional.",
      es: "Un sitio web completo que hace que su negocio se vea profesional.",
    },
    bestFor: {
      en: "Best for businesses that already stay busy through word of mouth.",
      es: "Ideal para negocios que ya se mantienen ocupados de boca en boca.",
    },
    price: { amount: 149, from: false },
    inherits: { en: "Everything in Starter, plus:", es: "Todo lo de Inicial, y además:" },
    features: [
      { en: "Up to 5 pages", es: "Hasta 5 páginas" },
      { en: "Contact form that sends to your email", es: "Formulario de contacto que llega a su correo" },
      { en: "Links to your booking tool, Instagram, and Facebook", es: "Enlaces a su herramienta de citas, Instagram y Facebook" },
      { en: "Photo gallery", es: "Galería de fotos" },
      { en: "3 edits a month", es: "3 cambios al mes" },
    ],
  },
  {
    id: "growth",
    name: { en: "Growth", es: "Crecimiento" },
    tagline: {
      en: "Your website in English and Spanish, plus tools that bring you more customers.",
      es: "Su sitio en inglés y en español, más herramientas que le traen más clientes.",
    },
    bestFor: { en: "Best for getting more customers every month.", es: "Ideal para conseguir más clientes cada mes." },
    kicker: { en: "More customers", es: "Más clientes" },
    cta: { en: "Get more customers", es: "Quiero más clientes" },
    price: { amount: 199, from: false },
    featured: true,
    inherits: { en: "Everything in Business, plus:", es: "Todo lo de Negocio, y además:" },
    closer: {
      en: "One extra customer a month pays for the difference.",
      es: "Un cliente extra al mes paga la diferencia.",
    },
    features: [
      { en: "Full site in English and Spanish", es: "Sitio completo en inglés y en español" },
      {
        en: "Google Business Profile set up and optimized every month, to help you rank higher on Google Maps and get found faster",
        es: "Configuramos su Perfil de Empresa en Google y lo optimizamos cada mes, para ayudarle a subir en Google Maps y que lo encuentren más rápido",
      },
      {
        en: "Online booking or ordering built into your site",
        es: "Citas o pedidos en línea dentro de su propio sitio",
      },
      { en: "Your Google reviews shown on your site", es: "Sus reseñas de Google, mostradas en su sitio" },
      {
        en: "A specials banner on your site: send us your deals or promos and we post them, so customers see them first",
        es: "Un banner de promociones en su sitio: nos manda sus ofertas y nosotros las publicamos, para que sus clientes las vean primero",
      },
      {
        en: "Unlimited text and photo edits, with same-day support",
        es: "Cambios ilimitados de textos y fotos, con soporte el mismo día",
      },
    ],
  },
];

/** "$1,299". Both languages use U.S. number conventions. */
export function usd(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

/** The lowest monthly price on the site ("Websites from $99/mo"). */
export const FROM_MONTHLY = Math.min(...TIERS.map((t) => t.price.amount));

const tier = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/**
 * Price tokens for copy kept outside this file (FAQ answers, dictionary lines), so a price is
 * only ever typed once. Use them with `fill()`: "Starter is {starter}/mo".
 */
export function priceTokens(): Record<string, string> {
  return {
    starter: usd(tier("starter").price.amount),
    business: usd(tier("business").price.amount),
    growth: usd(tier("growth").price.amount),
    fromMonthly: usd(FROM_MONTHLY),
    care: usd(PLAN.careMonthly),
    term: String(PLAN.termMonths),
  };
}

/** One package's price as words, for screen readers: "Business: $149 a month, plus a one-time build fee". */
export function spokenPrice(t: Tier, locale: Locale): string {
  const w = {
    en: { from: "from ", month: " a month, plus a one-time build fee" },
    es: { from: "desde ", month: " al mes, más un pago único de creación" },
  }[locale];
  return `${t.name[locale]}: ${t.price.from ? w.from : ""}${usd(t.price.amount)}${w.month}`;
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
