import type { L10n, Locale } from "@/i18n/types";

/**
 * The three packages on the Pricing tab, and the single source of truth for every price on the
 * site: the cards, the price comparison bars, the "Why Serma" table, the hero chip, the enquiry
 * form and the FAQ all read their numbers from here (the FAQ through `priceTokens`).
 *
 * Two ways to pay. Monthly is the default and the first thing people see:
 *  - monthly: a flat price a month. Starter adds SETUP_FEE once. Business and Growth are $0 setup
 *    for a limited time; their regular setup (`normalSetup`) is shown struck through.
 *    The first payment is due when the client approves the finished site. The plan then runs for
 *    PLAN.termMonths from the date of that first payment (see /terms), then month to month.
 *  - once: a flat price for the design and build. Serma keeps the site and hosts it.
 *    The first year of hosting is included. After that, hosting and management is PLAN.careMonthly
 *    a month. Growth is discounted through the holiday offer (OFFER_ENDS).
 *
 * Monthly prices are flat: `from` is false, so no card says "from".
 * Every feature is a two-language string. `excluded: true` is a limit (Starter), shown without a check.
 */
export type Billing = "monthly" | "once";

export const BILLINGS: readonly Billing[] = ["monthly", "once"] as const;

export type Feature = L10n & { soon?: boolean; excluded?: boolean };

export type Price = {
  /** Whole US dollars. The regular price. */
  amount: number;
  /** True when the price is a starting point. Monthly and pay-once prices are flat, so this stays false. */
  from: boolean;
  /** Holiday price. Shown instead of `amount` until OFFER_ENDS, with `amount` struck through. */
  sale?: number;
};

export type Tier = {
  id: "starter" | "business" | "growth";
  name: L10n;
  tagline: L10n;
  prices: Record<Billing, Price>;
  /** Line under the monthly price: the setup fee, or "$0 setup". */
  setupLine: L10n;
  /** Replaces setupLine while the holiday offer is on (Growth: first month free). */
  setupOfferLine?: L10n;
  /** Regular one-time setup, waived for a limited time (Business, Growth). `plus` reads "$1,000+". */
  normalSetup?: { amount: number; plus?: boolean };
  /** Holiday save on the monthly card, in whole dollars. Growth's is the large one. */
  monthlySave?: number;
  monthlySaveProminent?: boolean;
  /** Monthly button label while the holiday offer is on. */
  offerCta?: L10n;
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
  /** Button label on the monthly card, when it differs from "Choose {name}". */
  cta?: L10n;
  features: Feature[];
};

export const PLAN = {
  /** Minimum length of a monthly plan, in months, counted from the date of the first payment. */
  termMonths: 12,
  /** Hosting and support after the first year of a one-time purchase, in US dollars a month. */
  careMonthly: 29,
} as const;

/** One-time setup on the Starter monthly plan. Business and Growth are $0. */
export const SETUP_FEE = 399;

/**
 * Real end of the holiday offer: end of December 31, 2026, US Central (Texas).
 * No countdown. After this instant the sale price, save badges, and first month free turn off.
 */
export const OFFER_ENDS = "2026-12-31T23:59:59-06:00";

export function offerActive(now = Date.now()): boolean {
  return now <= Date.parse(OFFER_ENDS);
}

/**
 * Runs in <head> before first paint. Static HTML includes both the holiday price and the
 * regular price. After OFFER_ENDS this sets data-offer="0" so CSS hides the sale. It does not
 * run during React render, so the built HTML and the hydrated tree stay the same.
 */
export const OFFER_INIT_SCRIPT = `(function(){var end=Date.parse(${JSON.stringify(OFFER_ENDS)});if(!(Date.now()<=end))document.documentElement.setAttribute("data-offer","0");})();`;

export const OFFER_COPY = {
  banner: {
    en: "Limited time: $0 setup on Business and Growth (normally $800 to $1,000+), plus your first month free on Growth. Ends December 31, 2026.",
    es: "Por tiempo limitado: arranque en $0 en Negocio y Crecimiento (normalmente de $800 a más de $1,000), y el primer mes gratis en Crecimiento. Termina el 31 de diciembre de 2026.",
  },
  bridge: {
    en: `Pay once for your build. We host and manage it for you: first year included, then just ${usd(PLAN.careMonthly)}/mo.`,
    es: `Pague una vez por la creación. Nosotros lo hospedamos y lo administramos: el primer año va incluido y después solo ${usd(PLAN.careMonthly)} al mes.`,
  },
} as const;

const setupFee = usd(SETUP_FEE);

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: { en: "Starter", es: "Inicial" },
    tagline: {
      en: "One simple page so customers can find and call you.",
      es: "Una página sencilla para que sus clientes lo encuentren y le llamen.",
    },
    bestFor: { en: "Best for getting found and called, fast.", es: "Ideal para que lo encuentren y le llamen, rápido." },
    prices: {
      monthly: { amount: 99, from: false },
      once: { amount: 899, from: false },
    },
    setupLine: {
      en: `${setupFee} one-time setup`,
      es: `Pago de arranque: ${setupFee}, una sola vez`,
    },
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
    prices: {
      monthly: { amount: 149, from: false },
      once: { amount: 1499, from: false },
    },
    setupLine: { en: "$0 setup · limited time", es: "Arranque en $0 · por tiempo limitado" },
    normalSetup: { amount: 800 },
    monthlySave: 800,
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
    prices: {
      monthly: { amount: 199, from: false },
      once: { amount: 2399, from: false, sale: 2199 },
    },
    setupLine: { en: "$0 setup · limited time", es: "Arranque en $0 · por tiempo limitado" },
    setupOfferLine: {
      en: "$0 setup + first month free · limited time",
      es: "Arranque en $0 + primer mes gratis · por tiempo limitado",
    },
    normalSetup: { amount: 1000, plus: true },
    monthlySave: 1199,
    monthlySaveProminent: true,
    offerCta: {
      en: "Get more customers: first month free",
      es: "Quiero más clientes: primer mes gratis",
    },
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

/** "$800" / "$1,000+": the regular setup a limited-time $0 setup replaces. */
export function normalSetupLabel(t: Tier): string | null {
  return t.normalSetup ? `${usd(t.normalSetup.amount)}${t.normalSetup.plus ? "+" : ""}` : null;
}

/** Roughly what a monthly price costs a day, rounded down to the nearest 50 cents: $199 is "$6.50". */
export function perDay(monthly: number): string {
  const d = Math.floor(((monthly * 12) / 365) * 2) / 2;
  return `$${d.toFixed(2)}`;
}

/** "$1,299". Both languages use U.S. number conventions. */
export function usd(amount: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

/**
 * The price a card shows. `offer` is chosen by the caller. Render does not read the clock:
 * both prices are in the HTML, and the head script hides the sale after OFFER_ENDS.
 */
export function displayPrice(t: Tier, billing: Billing, offer: boolean): { amount: number; was?: number; from: boolean } {
  const p = t.prices[billing];
  if (offer && billing === "once" && p.sale != null) {
    return { amount: p.sale, was: p.amount, from: false };
  }
  return { amount: p.amount, from: p.from };
}

/** "SAVE $598" / "AHORRA $598". */
export function saveLabel(amount: number, locale: Locale): string {
  return locale === "es" ? `AHORRA ${usd(amount)}` : `SAVE ${usd(amount)}`;
}

/** Small pay-once chip. The dollars are the gap between the regular price and the sale. */
export function onceSaveLabel(saved: number, locale: Locale): string {
  const n = usd(saved);
  return locale === "es" ? `Ahorra ${n} hasta el 31 de dic.` : `Save ${n} through Dec 31`;
}

/** Hosting line under a pay-once price. */
export function onceCareLine(locale: Locale): string {
  const n = usd(PLAN.careMonthly);
  return locale === "es"
    ? `El primer año de hospedaje va incluido. Después, ${n} al mes.`
    : `First year of hosting included. Then ${n}/mo.`;
}

/** The lowest monthly price on the site ("Websites from $99/mo"). */
export const FROM_MONTHLY = Math.min(...TIERS.map((t) => t.prices.monthly.amount));

const tier = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/**
 * Price tokens for copy kept outside this file (FAQ answers, dictionary lines), so a price is
 * only ever typed once. Use them with `fill()`: "Starter is {starter}/mo". `{setup}` is the
 * Starter one-time setup fee.
 */
export function priceTokens(): Record<string, string> {
  return {
    starter: usd(tier("starter").prices.monthly.amount),
    business: usd(tier("business").prices.monthly.amount),
    growth: usd(tier("growth").prices.monthly.amount),
    starterOnce: usd(tier("starter").prices.once.amount),
    businessOnce: usd(tier("business").prices.once.amount),
    growthOnce: usd(tier("growth").prices.once.amount),
    growthOnceWas: usd(tier("growth").prices.once.amount),
    fromMonthly: usd(FROM_MONTHLY),
    care: usd(PLAN.careMonthly),
    setup: usd(SETUP_FEE),
    term: String(PLAN.termMonths),
  };
}

/** One package's price as words, for screen readers: "Business: $149 a month". */
export function spokenPrice(t: Tier, billing: Billing, locale: Locale, offer = false): string {
  const p = displayPrice(t, billing, offer);
  const words = {
    en: { from: "from ", monthly: " a month", once: " one-time", was: ", was " },
    es: { from: "desde ", monthly: " al mes", once: " en un solo pago", was: ", antes " },
  }[locale];
  const was = p.was != null ? `${words.was}${usd(p.was)}` : "";
  return `${t.name[locale]}: ${p.from ? words.from : ""}${usd(p.amount)}${words[billing]}${was}`;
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
