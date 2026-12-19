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

/**
 * Live Stripe Payment Links for the three base monthly plans. Checkout starts
 * that plan only: custom build fees and add-ons are invoiced separately.
 */
export const STRIPE_PAY: Record<Tier["id"], string> = {
  starter: "https://buy.stripe.com/9B63cu64raMv0VY0r7eAg01",
  business: "https://buy.stripe.com/7sY5kCeAX6wf48ac9PeAg02",
  growth: "https://buy.stripe.com/3cI8wO2Sf8En0VYehXeAg03",
};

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

/** Like usd, but keeps cents when there are any ($1,200 / $108.33). For the build-fee schedule. */
export function usdc(amount: number): string {
  const cents = Math.round(amount * 100) % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(amount);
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

/* ------------------------------------------------------------------ Plan builder */

/**
 * Add-ons for the "Build your plan" panel under the packages. Growth's own extras are priced so
 * that Business plus all of them costs far more than Growth: the builder shows the gap as a saving
 * ("Switch to Growth and save $X a month"). `growth: true` means Growth already includes it.
 * Prices are whole US dollars a month.
 */
export type AddonId = "spanish" | "booking" | "gbp" | "reviews" | "specials" | "edits" | "ai" | "textback" | "pages" | "social" | "ads";
export type Addon = {
  id: AddonId;
  name: L10n;
  note: L10n;
  monthly: number;
  growth?: boolean;
  /** Plans that can't take it (Starter is one page, so no extra pages). */
  notOn?: Tier["id"][];
  /** A short ribbon on the tile ("New", "More customers"). */
  badge?: L10n;
  /** Gets a full-width, highlighted tile in the builder. */
  featured?: boolean;
};

export const ADDONS: Addon[] = [
  { id: "spanish", monthly: 25, growth: true, name: { en: "Spanish version", es: "Versión en español" }, note: { en: "Your whole site in English and Spanish", es: "Todo su sitio en inglés y en español" } },
  { id: "booking", monthly: 30, growth: true, name: { en: "Online booking or ordering", es: "Citas o pedidos en línea" }, note: { en: "Customers book or order right on your site", es: "Sus clientes reservan o piden en su sitio" } },
  { id: "gbp", monthly: 49, growth: true, name: { en: "Google profile, optimized monthly", es: "Perfil de Google, optimizado cada mes" }, note: { en: "Rank higher on Google Maps, get found faster", es: "Suba en Google Maps y lo encuentran más rápido" } },
  { id: "reviews", monthly: 10, growth: true, name: { en: "Google reviews on your site", es: "Reseñas de Google en su sitio" }, note: { en: "Your best reviews, updated automatically", es: "Sus mejores reseñas, al día" } },
  { id: "specials", monthly: 10, growth: true, name: { en: "Specials banner", es: "Banner de promociones" }, note: { en: "Send us a deal, we post it the same day", es: "Mándenos una oferta y la publicamos el mismo día" } },
  { id: "edits", monthly: 25, growth: true, name: { en: "Unlimited edits", es: "Cambios ilimitados" }, note: { en: "Text and photo changes, same-day support", es: "Textos y fotos, soporte el mismo día" } },
  {
    id: "ai",
    monthly: 40,
    featured: true,
    badge: { en: "New", es: "Nuevo" },
    name: { en: "Get recommended by AI", es: "Que la IA lo recomiende" },
    note: {
      en: "People now ask ChatGPT, Gemini and Google’s AI who to call. We set up your business so the answer is you",
      es: "Hoy la gente le pregunta a ChatGPT, Gemini y la IA de Google a quién llamar. Preparamos su negocio para que la respuesta sea usted",
    },
  },
  {
    id: "textback",
    monthly: 29,
    featured: true,
    badge: { en: "Stop losing calls", es: "No pierda más llamadas" },
    name: { en: "Missed-call text back", es: "Respuesta a llamadas perdidas" },
    note: {
      en: "Miss a call and they get a text from you in seconds, before they call someone else",
      es: "Si pierde una llamada, le llega un texto suyo en segundos, antes de que llame a otro",
    },
  },
  { id: "pages", monthly: 15, notOn: ["starter"], name: { en: "5 more pages", es: "5 páginas más" }, note: { en: "For a bigger menu, more services, or a blog", es: "Para un menú más grande, más servicios o un blog" } },
  { id: "social", monthly: 99, name: { en: "Social media posts", es: "Publicaciones en redes" }, note: { en: "8 posts a month, written and designed for you", es: "8 publicaciones al mes, escritas y diseñadas" } },
  {
    id: "ads",
    monthly: 149,
    featured: true,
    badge: { en: "Fastest way to more customers", es: "La vía más rápida a más clientes" },
    name: { en: "Google Ads that bring in customers", es: "Google Ads que le traen clientes" },
    note: {
      en: "Be the first business people see when they search, starting this week. More visibility, more calls. We run it all; ad budget is separate",
      es: "Sea el primer negocio que ven al buscar, desde esta semana. Más visibilidad, más llamadas. Nosotros lo manejamos; el presupuesto de anuncios va aparte",
    },
  },
];

/** Referral rewards: the referrer gets a free month, the business they send gets money off its build fee. */
export const REFERRAL = { month: { en: "a month", es: "un mes" } as L10n, offBuild: 100 };

/** One-time extras: paid once, on top of the build fee. */
export type OnceId = "logo" | "photos";
export const ONCE: { id: OnceId; price: number; name: L10n; note: L10n }[] = [
  {
    id: "logo",
    price: 249,
    name: { en: "Logo refresh", es: "Logo renovado" },
    note: {
      en: "A clean, modern logo that looks sharp on your site, sign, truck and Google",
      es: "Un logo limpio y moderno que se ve bien en su sitio, letrero, camioneta y Google",
    },
  },
  {
    id: "photos",
    price: 399,
    name: { en: "Pro photo shoot", es: "Sesión de fotos profesional" },
    note: {
      en: "A photographer at your business. Real photos of your work win more customers than stock ever will",
      es: "Un fotógrafo en su negocio. Fotos reales de su trabajo atraen más clientes que cualquier foto genérica",
    },
  },
];

/** Every extra site costs less: the 2nd, then the 3rd and beyond. Each site can be on any plan. */
export const EXTRA_SITE: Record<Tier["id"], { second: number; more: number }> = {
  starter: { second: 89, more: 79 },
  business: { second: 129, more: 109 },
  growth: { second: 169, more: 149 },
};
export const MAX_SITES = 6;

/** Contract length. `perSite` is added to every site each month. 12 months is the standard plan. */
export type TermId = "flex" | "12" | "24";
export const TERMS: { id: TermId; label: L10n; note: L10n; perSite: number }[] = [
  { id: "flex", perSite: 20, label: { en: "Month to month", es: "Mes a mes" }, note: { en: "Cancel any time", es: "Cancele cuando quiera" } },
  { id: "12", perSite: 0, label: { en: "12 months", es: "12 meses" }, note: { en: "Standard", es: "Estándar" } },
  { id: "24", perSite: -10, label: { en: "24 months", es: "24 meses" }, note: { en: "Price locked", es: "Precio congelado" } },
];

/** Paying a year up front: 12 months for the price of this many. Not with month to month. */
export const PREPAY_MONTHS = 10;

/** How the client wants to pay the one-time build fee (the amount itself is always quoted). */
export type BuildPayId = "spread" | "split" | "full";
/** "$0 down" spreads the build fee over the first year, so it needs a 12 or 24 month plan. */
export const buildPayAllowed = (id: BuildPayId, term: TermId) => !(id === "spread" && term === "flex");
export const BUILD_PAY: { id: BuildPayId; label: L10n; note: L10n }[] = [
  { id: "spread", label: { en: "$0 down", es: "$0 de entrada" }, note: { en: "Spread over your first 12 months", es: "Repartido en sus primeros 12 meses" } },
  { id: "split", label: { en: "3 payments", es: "3 pagos" }, note: { en: "Split into three monthly payments", es: "Dividido en tres pagos mensuales" } },
  { id: "full", label: { en: "Pay in full", es: "Pago completo" }, note: { en: "Save 10% on the build fee", es: "Ahorre 10% en la creación" } },
];

export type PlanChoice = {
  plan: Tier["id"];
  addons: AddonId[];
  /** Plans of the 2nd, 3rd… sites, in order. */
  extraSites: Tier["id"][];
  term: TermId;
  prepay: boolean;
  buildPay: BuildPayId;
  /** One-time extras, paid once. */
  once?: OnceId[];
  /** The build fee Serma quoted, typed in by the client to see the full schedule. Optional. */
  buildFee?: number;
};

/**
 * Stripe Payment Links charge only the selected base monthly plan. Show a note
 * when the visitor has also picked add-ons, extra sites, a non-12-month term,
 * yearly prepay, one-time extras, or a build-fee option.
 */
export function stripePayNeedsNote(c: PlanChoice): boolean {
  const paidAddons = c.addons.some((id) => {
    const addon = ADDONS.find((a) => a.id === id);
    if (!addon || addon.notOn?.includes(c.plan)) return false;
    return !(c.plan === "growth" && addon.growth);
  });
  return (
    paidAddons ||
    c.extraSites.length > 0 ||
    c.term !== "12" ||
    c.prepay ||
    (c.once?.length ?? 0) > 0 ||
    Boolean(c.buildFee && c.buildFee > 0) ||
    Boolean(c.buildPay)
  );
}

/** Largest build fee the calculator accepts (a typo guard, not a price cap). */
export const MAX_BUILD_FEE = 50000;

/**
 * Reads a typed build fee as whole dollars. Trailing cents are dropped ("1200.50", "1200,50"),
 * and dots or commas used between thousands are ignored ("1,200", "1.200"). NaN when empty.
 */
export function parseFee(text: string): number {
  const digits = text.trim().replace(/[.,]\d{1,2}$/, "").replace(/[^0-9]/g, "");
  return digits ? Number(digits) : NaN;
}

/** A run of months that cost the same. `to` = `from` for a single month. */
export type PaySegment = { from: number; to: number; amount: number };

/**
 * What the client actually pays over the first year, once they know their build fee:
 * the first payment, the months after it (grouped where the amount is the same), the first-year
 * total, and the regular price after the build fee is paid off. Pure, so the panel and the
 * enquiry summary agree.
 */
export function paySchedule(o: {
  monthly: number;
  prepay: boolean;
  yearly: number;
  buildPay: BuildPayId;
  fee: number;
  onceTotal: number;
}) {
  const cents = (n: number) => Math.round(n * 100) / 100;
  const fee = o.buildPay === "full" ? o.fee * 0.9 : o.fee;
  const parts = o.buildPay === "spread" ? 12 : o.buildPay === "split" ? 3 : 1;
  const base = (m: number) => (o.prepay ? (m === 1 ? o.yearly : 0) : o.monthly);
  // Equal installments in cents; the last one takes the leftover cents so they add up to the fee exactly.
  const each = Math.floor((fee * 100) / parts) / 100;
  const feePart = (m: number) => (m < parts ? each : m === parts ? cents(fee - each * (parts - 1)) : 0);
  const month = (m: number) => cents(base(m) + feePart(m) + (m === 1 ? o.onceTotal : 0));
  const segments: PaySegment[] = [];
  for (let m = 2; m <= 12; m++) {
    const amount = month(m);
    const last = segments[segments.length - 1];
    if (last && last.amount === amount) last.to = m;
    else segments.push({ from: m, to: m, amount });
  }
  let firstYear = 0;
  for (let m = 1; m <= 12; m++) firstYear += month(m);
  return {
    dueAtStart: month(1),
    segments: segments.filter((g) => g.amount > 0),
    firstYear: cents(firstYear),
    feePaid: cents(fee),
    saved: cents(o.fee - fee),
  };
}

export type QuoteLine = { key: string; label: string; amount: number; included?: boolean };

/** Prices a plan choice. Pure, so the panel and the enquiry summary always agree. */
export function quote(c: PlanChoice, locale: Locale = "en") {
  const main = tier(c.plan);
  const planLabel = locale === "es" ? `Plan ${main.name.es}` : `${main.name.en} plan`;
  const lines: QuoteLine[] = [{ key: "plan", label: planLabel, amount: main.price.amount }];
  // On Growth, every extra it includes is listed (as "Included"), picked or not: that is the value.
  const usable = ADDONS.filter(
    (a) => (c.addons.includes(a.id) || (c.plan === "growth" && a.growth)) && !a.notOn?.includes(c.plan),
  );
  for (const a of usable) {
    const included = c.plan === "growth" && !!a.growth;
    lines.push({ key: a.id, label: a.name[locale], amount: included ? 0 : a.monthly, included });
  }
  c.extraSites.forEach((id, i) => {
    const p = i === 0 ? EXTRA_SITE[id].second : EXTRA_SITE[id].more;
    lines.push({ key: `site-${i}`, label: `${locale === "es" ? "Sitio" : "Site"} ${i + 2}: ${tier(id).name[locale]}`, amount: p });
  });
  const term = TERMS.find((t) => t.id === c.term)!;
  const sites = 1 + c.extraSites.length;
  if (term.perSite !== 0) {
    lines.push({ key: "term", label: `${term.label[locale]}${sites > 1 ? ` (${sites} ${locale === "es" ? "sitios" : "sites"})` : ""}`, amount: term.perSite * sites });
  }
  const monthly = lines.reduce((s, l) => s + l.amount, 0);
  const prepay = c.prepay && c.term !== "flex";
  // What Growth's extras would cost on top of this plan, and whether Growth would be cheaper.
  const growthExtras = usable.filter((a) => a.growth);
  const extrasCost = growthExtras.reduce((s, a) => s + a.monthly, 0);
  const growth = tier("growth").price.amount;
  const switchGap = c.plan === "growth" || growthExtras.length === 0 ? null : main.price.amount + extrasCost - growth;
  const includedValue = ADDONS.filter((a) => a.growth).reduce((s, a) => s + a.monthly, 0);
  const oneTime = ONCE.filter((o) => c.once?.includes(o.id)).map((o) => ({ key: o.id, label: o.name[locale], amount: o.price }));
  const oneTimeTotal = oneTime.reduce((s, o) => s + o.amount, 0);
  const fee = c.buildFee && c.buildFee > 0 && c.buildFee <= MAX_BUILD_FEE ? Math.round(c.buildFee) : 0;
  const schedule = fee
    ? paySchedule({ monthly, prepay, yearly: monthly * PREPAY_MONTHS, buildPay: c.buildPay, fee, onceTotal: oneTimeTotal })
    : null;
  return {
    lines,
    monthly,
    prepay,
    yearly: monthly * PREPAY_MONTHS,
    switchGap,
    growthExtras: growthExtras.length,
    includedValue,
    oneTime,
    oneTimeTotal,
    fee,
    schedule,
  };
}

/** One plain-text paragraph for the enquiry form, so the lead arrives with the plan they built. */
export function quoteSummary(c: PlanChoice, locale: Locale = "en"): string {
  const q = quote(c, locale);
  const es = locale === "es";
  const mo = es ? "/mes" : "/mo";
  const parts = q.lines.map((l, i) =>
    i === 0
      ? `${l.label} (${usd(l.amount)}${mo})`
      : l.included
        ? `${l.label} (${es ? "incluido" : "included"})`
        : `${l.label} (${l.amount < 0 ? "-" : "+"}${usd(Math.abs(l.amount))}${mo})`,
  );
  const pay = BUILD_PAY.find((b) => b.id === c.buildPay)!;
  const once = q.oneTime.length
    ? es
      ? ` Extras únicos: ${q.oneTime.map((o) => `${o.label} (${usd(o.amount)})`).join(", ")}.`
      : ` One-time extras: ${q.oneTime.map((o) => `${o.label} (${usd(o.amount)})`).join(", ")}.`
    : "";
  const seg = (g: PaySegment) =>
    es
      ? `${g.from === g.to ? `mes ${g.from}` : `meses ${g.from}–${g.to}`}: ${usdc(g.amount)}`
      : `${g.from === g.to ? `month ${g.from}` : `months ${g.from}–${g.to}`}: ${usdc(g.amount)}`;
  const sched = q.schedule
    ? es
      ? ` Con un pago de creación de ${usd(q.fee)}: ${usdc(q.schedule.dueAtStart)} al empezar${q.schedule.segments.length ? `, ${q.schedule.segments.map(seg).join(", ")}` : ""}. Total del primer año: ${usdc(q.schedule.firstYear)}.`
      : ` With a ${usd(q.fee)} build fee: ${usdc(q.schedule.dueAtStart)} at the start${q.schedule.segments.length ? `, ${q.schedule.segments.map(seg).join(", ")}` : ""}. First-year total: ${usdc(q.schedule.firstYear)}.`
    : "";
  const yearly = q.prepay ? (es ? `, pagado por año (${usd(q.yearly)}/año)` : `, paid yearly (${usd(q.yearly)}/yr)`) : "";
  return es
    ? [
        `Armé este plan: ${parts.join(", ")}.`,
        `Estimado ${usd(q.monthly)}/mes${yearly}.`,
        `Pago de creación: ${pay.label.es} (${pay.note.es.toLowerCase()}).`,
      ].join(" ") + once + sched
    : [
        `I built this plan: ${parts.join(", ")}.`,
        `Estimated ${usd(q.monthly)}/mo${yearly}.`,
        `Build fee: ${pay.label.en} (${pay.note.en.toLowerCase()}).`,
      ].join(" ") + once + sched;
}
