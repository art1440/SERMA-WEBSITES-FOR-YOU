import type { L10n, Locale } from "@/i18n/types";

/**
 * The three packages on the Pricing tab, and the single source of truth for every price on the
 * site: the cards, the "Why Serma" table, the enquiry form and the FAQ all read their numbers
 * from here (the FAQ through `priceTokens`).
 *
 * The site shows monthly prices only. Every new site also has a one-time build fee, and that fee
 * is never printed as a number: it depends on the business and how much goes on the site, so it
 * is quoted on the intro call (BUILD_FEE). The build fee and the first month are due when the
 * client approves the finished site. The plan then runs for PLAN.termMonths from the date of that
 * first payment (see /terms), then month to month.
 *
 * Monthly prices are flat: `from` is false, so no card says "from".
 * Every feature is a two-language string.
 */
export type Feature = L10n & { soon?: boolean; excluded?: boolean; lead?: L10n };

export type Price = {
  /** Whole US dollars a month. */
  amount: number;
  /** True when the price is a starting point. Monthly prices are flat, so this stays false. */
  from: boolean;
};

export type Tier = {
  id: "foundation" | "local" | "partner";
  name: L10n;
  tagline: L10n;
  /** The monthly price. */
  price: Price;
  /** The highlighted card: lifted and marked "Most popular". */
  featured?: boolean;
  /** Quiet badge on the bridge plan. The featured plan uses the Best Value flag instead. */
  popular?: boolean;
  /** "Everything in X, plus:" line above the list (Local Growth and Revenue Partner). */
  inherits?: L10n;
  /** Short line under the monthly price. */
  closer?: L10n;
  /** One line under the name: who this package is for. */
  bestFor: L10n;
  /** Small label beside the name (Local Growth: "Most popular"). */
  kicker?: L10n;
  /** Button label, when it differs from "Request Free Preview". */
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
    es: "+ pago único por hacer el sitio, según su negocio",
  },
  title: {
    en: "About the one-time build fee",
    es: "Sobre el pago único por hacer el sitio",
  },
  body: {
    en: "Your build fee depends on pages, services, photos, and extras like booking. We quote it before you commit. You pay only after you see the finished site and say yes.",
    es: "El pago por hacer su sitio depende de las páginas, los servicios, las fotos y extras como citas. Se lo cotizamos antes de que se comprometa. Usted paga solo después de ver el sitio terminado y decir que sí.",
  },
} as const;

/**
 * Live Stripe Payment Links for the three base monthly plans. Checkout starts
 * that plan only: custom build fees and add-ons are invoiced separately.
 */
export const STRIPE_PAY: Record<Tier["id"], string> = {
  foundation: "https://buy.stripe.com/9B6fZgakH4o7gUWddTeAg04",
  local: "https://buy.stripe.com/6oU7sKfF12fZawy0r7eAg05",
  partner: "https://buy.stripe.com/bJedR8csPbQzfQS6PveAg06",
};

export const TIERS: Tier[] = [
  {
    id: "foundation",
    name: { en: "Foundation", es: "Fundación" },
    tagline: {
      en: "A custom site built for phones that turns searches into calls and quote requests.",
      es: "Un sitio a medida, pensado para el teléfono, que convierte búsquedas en llamadas y cotizaciones.",
    },
    bestFor: {
      en: "Best for: a pro website that gets you found.",
      es: "Ideal para: un sitio profesional para que lo encuentren.",
    },
    price: { amount: 149, from: false },
    closer: {
      en: "Pays for itself with 2–3 new clients.",
      es: "Se paga solo con 2 o 3 clientes nuevos.",
    },
    features: [
      {
        lead: { en: "Phone-ready site", es: "Sitio para el teléfono" },
        en: "Custom pages that load fast and look sharp on mobile.",
        es: "Páginas a medida, rápidas y claras en el celular.",
      },
      {
        lead: { en: "Quote requests", es: "Pedidos de cotización" },
        en: "New jobs land on your phone and email.",
        es: "Los trabajos nuevos llegan a su teléfono y correo.",
      },
      {
        lead: { en: "Tap to call", es: "Llamada con un toque" },
        en: "One tap for calls, maps, and socials.",
        es: "Un toque para llamar, ver el mapa y las redes.",
      },
      {
        lead: { en: "Google profile", es: "Perfil de Google" },
        en: "Setup so nearby searches can find you.",
        es: "Lo dejamos listo para que lo encuentren cuando busquen cerca.",
      },
      {
        lead: { en: "Hosting and updates", es: "Hospedaje y cambios" },
        en: "Security, hosting, and monthly edits included.",
        es: "Seguridad, hospedaje y cambios mensuales incluidos.",
      },
    ],
  },
  {
    id: "local",
    name: { en: "Local Growth", es: "Crecimiento Local" },
    tagline: {
      en: "The site plus the follow-up that brings customers back and fills the calendar.",
      es: "El sitio, más el seguimiento que hace volver a sus clientes y llena la agenda.",
    },
    bestFor: {
      en: "Best for: more Google calls and repeat visits.",
      es: "Ideal para: más llamadas y clientes que vuelven.",
    },
    kicker: { en: "Popular", es: "Popular" },
    cta: { en: "Request Free Preview", es: "Pida su vista previa gratis" },
    price: { amount: 249, from: false },
    popular: true,
    inherits: { en: "Everything in Foundation, plus:", es: "Todo lo de Fundación, y además:" },
    closer: {
      en: "Pays for itself with a few repeat visits.",
      es: "Se paga solo con unas cuantas visitas que se repiten.",
    },
    features: [
      {
        lead: { en: "English and Spanish", es: "Inglés y español" },
        en: "The whole site in both languages.",
        es: "El sitio completo en los dos idiomas.",
      },
      {
        lead: { en: "Google review texts", es: "Mensajes de reseña" },
        en: "Happy customers get a review request after a visit.",
        es: "Los clientes contentos reciben un mensaje pidiendo reseña después de la visita.",
      },
      {
        lead: { en: "One repeat-client system", es: "Un sistema para que vuelvan" },
        en: "Pick rebooking texts, QR rewards, or missed-call text-back.",
        es: "Elija mensajes para que vuelvan, recompensas QR o respuesta a llamadas perdidas.",
      },
      {
        lead: { en: "Monthly report", es: "Informe mensual" },
        en: "Calls and results, in plain numbers.",
        es: "Llamadas y resultados, en números claros.",
      },
    ],
  },
  {
    id: "partner",
    name: { en: "Revenue Partner", es: "Socio de Ingresos" },
    tagline: {
      en: "Every follow-up working together, so past customers come back and new ones book faster.",
      es: "Todo el seguimiento junto, para que vuelvan los clientes de antes y los nuevos reserven más rápido.",
    },
    bestFor: {
      en: "Best for: automated growth and rebooking.",
      es: "Ideal para: crecimiento en automático y más citas.",
    },
    kicker: { en: "Best value", es: "Mejor valor" },
    price: { amount: 399, from: false },
    featured: true,
    inherits: { en: "Everything in Local Growth, plus:", es: "Todo lo de Crecimiento Local, y además:" },
    closer: {
      en: "1 saved contractor job, 6 repeat haircuts, or 15 repeat food orders pays for the whole month.",
      es: "Con 1 trabajo de contratista, 6 cortes que se repiten o 15 pedidos de comida, ya pagó el mes.",
    },
    features: [
      {
        en: "Automatic missed-call text-back so leads never call a competitor",
        es: "Si pierde una llamada, el cliente recibe un mensaje automático para que no le llame a la competencia",
      },
      {
        en: "All return systems running together: rebooking texts, Google reviews & slow-day promos",
        es: "Todo junto: mensajes para que vuelvan, reseñas en Google y promociones para días flojos",
      },
      {
        en: "Same-day priority updates — text us a photo, price, or promo anytime",
        es: "Cambios prioritarios el mismo día: mándenos una foto, un precio o una promo cuando quiera",
      },
      {
        lead: { en: "QR rewards", es: "Recompensas QR" },
        en: "Counter stands and a repeat-customer rewards card.",
        es: "Letreros para el mostrador y una tarjeta de recompensas.",
      },
      {
        lead: { en: "Maps visibility", es: "Visibilidad en Maps" },
        en: "Help showing up on Google and Apple Maps.",
        es: "Ayuda para aparecer en Google Maps y Apple Maps.",
      },
      {
        lead: { en: "Weekly photos", es: "Fotos semanales" },
        en: "Fresh photos keep the listing current.",
        es: "Fotos nuevas para que el perfil se vea al día.",
      },
      {
        lead: { en: "Call tracking", es: "Seguimiento de llamadas" },
        en: "See the calls your site and Maps bring in.",
        es: "Vea las llamadas que le traen su sitio y Maps.",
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

/** The lowest monthly price on the site. */
export const FROM_MONTHLY = Math.min(...TIERS.map((t) => t.price.amount));

/** Rounded daily cost of a monthly price, using a 30-day month. $399 → 13, $149 → 5. */
export function approxPerDay(amount: number, days = 30): number {
  return Math.max(1, Math.round(amount / days));
}

const tier = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/**
 * Price tokens for copy kept outside this file (FAQ answers, dictionary lines), so a price is
 * only ever typed once. Use them with `fill()`: "Foundation is {foundation}/mo".
 */
export function priceTokens(): Record<string, string> {
  return {
    foundation: usd(tier("foundation").price.amount),
    local: usd(tier("local").price.amount),
    partner: usd(tier("partner").price.amount),
    fromMonthly: usd(FROM_MONTHLY),
    care: usd(PLAN.careMonthly),
    term: String(PLAN.termMonths),
  };
}

/** One package's price as words, for screen readers: "Local Growth: $249 a month, plus a one-time build fee". */
export function spokenPrice(t: Tier, locale: Locale): string {
  const w = {
    en: { from: "from ", month: " a month, plus a one-time build fee" },
    es: { from: "desde ", month: " al mes, más un pago único por hacer el sitio" },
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
    title: { en: "Preview it first, pay only when you love it", es: "Véalo primero, pague solo si le encanta" },
    detail: {
      en: "See your finished site first. Don't love it? Walk away and owe nothing.",
      es: "Primero ve su sitio terminado. ¿No le encanta? Se va sin deber nada.",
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
    title: { en: "Google profile set up with every plan", es: "Perfil de Google listo con cada plan" },
    detail: {
      en: "We set up or polish your Google Business Profile so you stand out in Maps.",
      es: "Creamos o mejoramos su perfil de Google para que destaque en Maps.",
    },
  },
];

/* ------------------------------------------------------------------ Plan builder */

/**
 * Add-ons for the "Build your plan" panel under the packages. Local Growth and Revenue Partner
 * already include some of these; the builder shows them as Included. Local Growth includes one
 * retention system of the owner's choice. Prices are whole US dollars a month.
 */
export type AddonId =
  | "rebooking"
  | "reviews"
  | "loyalty"
  | "textback"
  | "blast"
  | "photos"
  | "maps"
  | "tracking"
  | "spanish";

export type RetentionId = "rebooking" | "loyalty" | "textback";

export const RETENTION_IDS: RetentionId[] = ["rebooking", "loyalty", "textback"];

export type Addon = {
  id: AddonId;
  name: L10n;
  note: L10n;
  monthly: number;
  /** Plans that already include this add-on. Local Growth's one retention pick is handled separately. */
  includedOn?: Tier["id"][];
  /** Plans that can't take it. */
  notOn?: Tier["id"][];
  /** A short ribbon on the tile. */
  badge?: L10n;
  /** Gets a full-width, highlighted tile in the builder. */
  featured?: boolean;
  /** True for the three retention systems Local Growth lets the owner choose from. */
  retention?: boolean;
};

export const ADDONS: Addon[] = [
  {
    id: "rebooking",
    monthly: 75,
    retention: true,
    includedOn: ["partner"],
    badge: { en: "Repeat visits", es: "Visitas repetidas" },
    name: { en: "Automatic repeat-customer texts", es: "Mensajes automáticos para que vuelvan sus clientes" },
    note: {
      en: "Every two weeks, a text reminds barbershop and service clients to book again.",
      es: "Cada dos semanas, un mensaje les recuerda a sus clientes de barbería y servicios que vuelvan a reservar.",
    },
  },
  {
    id: "reviews",
    monthly: 75,
    includedOn: ["local", "partner"],
    badge: { en: "More 5-star reviews", es: "Más reseñas de 5 estrellas" },
    name: { en: "Automatic Google review texts", es: "Mensajes automáticos de reseña en Google" },
    note: {
      en: "Happy customers get an automatic text to leave a Google review after a visit.",
      es: "Después de una visita, el cliente contento recibe un mensaje automático para dejar una reseña en Google.",
    },
  },
  {
    id: "loyalty",
    monthly: 85,
    retention: true,
    includedOn: ["partner"],
    badge: { en: "Repeat customers", es: "Clientes que vuelven" },
    name: { en: "QR Loyalty Rewards & Physical Stands", es: "Recompensas QR y letreros para el mostrador" },
    note: {
      en: "Branded countertop/mirror QR stands and repeat-customer rewards card for restaurants, food trucks, and barbershops.",
      es: "Letreros QR con su marca para el mostrador o el espejo, y tarjeta de recompensas para restaurantes, food trucks y barberías.",
    },
  },
  {
    id: "textback",
    monthly: 75,
    retention: true,
    includedOn: ["partner"],
    badge: { en: "Stop losing calls", es: "No pierda más llamadas" },
    name: { en: "Missed-Call Text-Back", es: "Respuesta a llamadas perdidas" },
    note: {
      en: "Replies in seconds when you miss a call, so the customer doesn't call the next shop.",
      es: "Si pierde una llamada, el cliente recibe un mensaje en segundos para que no le llame al de al lado.",
    },
  },
  {
    id: "blast",
    monthly: 60,
    includedOn: ["partner"],
    badge: { en: "Fill slow days", es: "Llene los días flojos" },
    name: { en: "Slow-day promo texts", es: "Mensajes para días flojos" },
    note: {
      en: "Same-day text offers to past customers to fill empty chairs or slow weekday tables.",
      es: "Ofertas por mensaje a clientes anteriores para llenar sillas vacías o mesas flojas entre semana, el mismo día.",
    },
  },
  {
    id: "photos",
    monthly: 60,
    includedOn: ["partner"],
    name: { en: "Weekly job photos on Google Maps", es: "Fotos de su trabajo cada semana en Google Maps" },
    note: {
      en: "You text 2 job photos and we publish them each week on Google Maps and your website gallery.",
      es: "Usted manda 2 fotos del trabajo y las publicamos cada semana en Google Maps y en su galería.",
    },
  },
  {
    id: "maps",
    monthly: 95,
    includedOn: ["partner"],
    badge: { en: "Get found first", es: "Que lo encuentren primero" },
    name: { en: "Show up higher on Google & Apple Maps", es: "Aparecer más arriba en Google Maps y Apple Maps" },
    note: {
      en: "We list your business on Google Maps, Apple Maps, Bing, Yelp and 40+ other sites so nearby customers find you first.",
      es: "Listamos su negocio en Google Maps, Apple Maps, Bing, Yelp y más de 40 sitios para que los vecinos lo encuentren primero.",
    },
  },
  {
    id: "tracking",
    monthly: 50,
    includedOn: ["partner"],
    name: { en: "See which calls came from your site", es: "Vea qué llamadas vinieron de su sitio" },
    note: {
      en: "A separate phone number that counts every call the site and Google Maps bring in each month.",
      es: "Un número aparte que cuenta cada llamada que el sitio y Google Maps le traen cada mes.",
    },
  },
  {
    id: "spanish",
    monthly: 50,
    includedOn: ["local", "partner"],
    name: { en: "English & Spanish customer inquiries", es: "Consultas de clientes en inglés y español" },
    note: {
      en: "Takes messages in English and Spanish and texts a clear summary to your phone.",
      es: "Recibe mensajes en inglés y en español y le manda un resumen claro a su teléfono.",
    },
  },
];

/** True when this add-on is already covered by the chosen plan (and Local Growth's retention pick). */
export function addonIncluded(plan: Tier["id"], addon: Addon, retention: RetentionId = "rebooking"): boolean {
  if (addon.notOn?.includes(plan)) return false;
  if (addon.includedOn?.includes(plan)) return true;
  return plan === "local" && !!addon.retention && addon.id === retention;
}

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
      en: "A photographer at your business. Real photos of your work win more customers.",
      es: "Un fotógrafo en su negocio. Fotos reales de su trabajo atraen más clientes.",
    },
  },
];

/** Every extra site costs less: the 2nd, then the 3rd and beyond. Each site can be on any plan. */
export const EXTRA_SITE: Record<Tier["id"], { second: number; more: number }> = {
  foundation: { second: 129, more: 109 },
  local: { second: 209, more: 179 },
  partner: { second: 339, more: 299 },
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
/** Spreading the build fee over the first year needs a 12 or 24 month plan. */
export const buildPayAllowed = (id: BuildPayId, term: TermId) => !(id === "spread" && term === "flex");
export const BUILD_PAY: { id: BuildPayId; label: L10n; note: L10n }[] = [
  { id: "spread", label: { en: "Spread over 12 months", es: "En 12 pagos mensuales" }, note: { en: "Split evenly across your first year", es: "Repartido en partes iguales el primer año" } },
  { id: "split", label: { en: "3 payments", es: "3 pagos" }, note: { en: "Split into three monthly payments", es: "Dividido en tres pagos mensuales" } },
  { id: "full", label: { en: "Pay in full", es: "Pago completo" }, note: { en: "Save 10% on the build fee", es: "Ahorre 10% en el trabajo del sitio" } },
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
  /** Local Growth includes one retention system. Ignored on other plans. */
  retention?: RetentionId;
};

const retentionOf = (c: PlanChoice): RetentionId => c.retention ?? "rebooking";

/**
 * Stripe Payment Links charge only the selected base monthly plan. Show a note
 * when the visitor has also picked add-ons, extra sites, a non-12-month term,
 * yearly prepay, one-time extras, or a build-fee option.
 */
export function stripePayNeedsNote(c: PlanChoice): boolean {
  const retention = retentionOf(c);
  const paidAddons = c.addons.some((id) => {
    const addon = ADDONS.find((a) => a.id === id);
    if (!addon || addon.notOn?.includes(c.plan)) return false;
    return !addonIncluded(c.plan, addon, retention);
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

const nextPlan = (id: Tier["id"]): Tier["id"] | null => (id === "foundation" ? "local" : id === "local" ? "partner" : null);

/** Prices a plan choice. Pure, so the panel and the enquiry summary always agree. */
export function quote(c: PlanChoice, locale: Locale = "en") {
  const main = tier(c.plan);
  const retention = retentionOf(c);
  const planLabel = locale === "es" ? `Plan ${main.name.es}` : `${main.name.en} plan`;
  const lines: QuoteLine[] = [{ key: "plan", label: planLabel, amount: main.price.amount }];
  // Included extras are listed even if the visitor did not tap them, so the plan's value is visible.
  const usable = ADDONS.filter(
    (a) => (c.addons.includes(a.id) || addonIncluded(c.plan, a, retention)) && !a.notOn?.includes(c.plan),
  );
  for (const a of usable) {
    const included = addonIncluded(c.plan, a, retention);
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
  const upgrade = nextPlan(c.plan);
  const upgradeExtras = upgrade
    ? usable.filter((a) => addonIncluded(upgrade, a, retention) && !addonIncluded(c.plan, a, retention))
    : [];
  const extrasCost = upgradeExtras.reduce((s, a) => s + a.monthly, 0);
  const upgradePrice = upgrade ? tier(upgrade).price.amount : 0;
  const switchGap = !upgrade || upgradeExtras.length === 0 ? null : main.price.amount + extrasCost - upgradePrice;
  const includedValue = ADDONS.filter((a) => addonIncluded(c.plan, a, retention)).reduce((s, a) => s + a.monthly, 0);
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
    growthExtras: upgradeExtras.length,
    includedValue,
    upgradeTo: upgrade,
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
      ? ` Con un pago de ${usd(q.fee)} por hacer el sitio: ${usdc(q.schedule.dueAtStart)} al empezar${q.schedule.segments.length ? `, ${q.schedule.segments.map(seg).join(", ")}` : ""}. Total del primer año: ${usdc(q.schedule.firstYear)}.`
      : ` With a ${usd(q.fee)} build fee: ${usdc(q.schedule.dueAtStart)} at the start${q.schedule.segments.length ? `, ${q.schedule.segments.map(seg).join(", ")}` : ""}. First-year total: ${usdc(q.schedule.firstYear)}.`
    : "";
  const yearly = q.prepay ? (es ? `, pagado por año (${usd(q.yearly)}/año)` : `, paid yearly (${usd(q.yearly)}/yr)`) : "";
  return es
    ? [
        `Armé este plan: ${parts.join(", ")}.`,
        `Estimado ${usd(q.monthly)}/mes${yearly}.`,
        `Pago por hacer el sitio: ${pay.label.es} (${pay.note.es.toLowerCase()}).`,
      ].join(" ") + once + sched
    : [
        `I built this plan: ${parts.join(", ")}.`,
        `Estimated ${usd(q.monthly)}/mo${yearly}.`,
        `Build fee: ${pay.label.en} (${pay.note.en.toLowerCase()}).`,
      ].join(" ") + once + sched;
}
