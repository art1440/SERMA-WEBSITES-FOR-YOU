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
export type Feature = L10n & { soon?: boolean; excluded?: boolean };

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
  foundation: "https://buy.stripe.com/9B6fZgakH4o7gUWddTeAg04",
  local: "https://buy.stripe.com/6oU7sKfF12fZawy0r7eAg05",
  partner: "https://buy.stripe.com/bJedR8csPbQzfQS6PveAg06",
};

export const TIERS: Tier[] = [
  {
    id: "foundation",
    name: { en: "Foundation", es: "Fundación" },
    tagline: {
      en: "A custom mobile-first site that turns searches into calls and quote requests.",
      es: "Un sitio a medida, pensado primero para el teléfono, que convierte búsquedas en llamadas y cotizaciones.",
    },
    bestFor: {
      en: "Best for getting found, called, and booked with a professional presence.",
      es: "Ideal para que lo encuentren, le llamen y le pidan trabajo, con una presencia profesional.",
    },
    price: { amount: 149, from: false },
    closer: {
      en: "One extra booked job, or a handful of repeat visits, pays for the month.",
      es: "Un trabajo extra, o unas cuantas visitas repetidas, paga el mes.",
    },
    features: [
      { en: "Custom mobile-first website", es: "Sitio web a medida, pensado primero para el teléfono" },
      {
        en: "Lead and quote capture form routed straight to the owner’s phone and email",
        es: "Formulario de prospectos y cotizaciones que llega directo al teléfono y correo del dueño",
      },
      { en: "Click-to-call and social / map links", es: "Llamada con un toque y enlaces a redes y mapa" },
      { en: "Google Business Profile setup", es: "Configuración de su Perfil de Empresa en Google" },
      { en: "Managed hosting, SSL and monthly updates", es: "Hospedaje administrado, SSL y actualizaciones mensuales" },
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
      en: "Best for more clients, repeat visits, and a fuller week.",
      es: "Ideal para más clientes, visitas repetidas y una semana más llena.",
    },
    kicker: { en: "Recommended", es: "Recomendado" },
    cta: { en: "Request Free Preview", es: "Pedir vista previa gratis" },
    price: { amount: 249, from: false },
    featured: true,
    inherits: { en: "Everything in Foundation, plus:", es: "Todo lo de Fundación, y además:" },
    closer: {
      en: "Six repeat haircuts, or 15 repeat food orders, pays for the month.",
      es: "Seis cortes repetidos, o 15 pedidos de comida repetidos, pagan el mes.",
    },
    features: [
      { en: "Bilingual English + Spanish site", es: "Sitio bilingüe en inglés y español" },
      { en: "5-Star Google Maps Review Engine", es: "Motor de reseñas de 5 estrellas en Google Maps" },
      {
        en: "Choice of 1: Biweekly Rebooking Texts, QR Loyalty Rewards & Physical Stands, or Missed-Call Text-Back",
        es: "Elija 1: mensajes de reagenda cada dos semanas, recompensas QR y soportes físicos, o respuesta a llamadas perdidas",
      },
      { en: "Monthly performance and results report", es: "Informe mensual de desempeño y resultados" },
    ],
  },
  {
    id: "partner",
    name: { en: "Revenue Partner", es: "Socio de Ingresos" },
    tagline: {
      en: "Every growth system working together, so past customers come back and new ones book faster.",
      es: "Todos los sistemas de crecimiento juntos, para que vuelvan los clientes de antes y los nuevos reserven más rápido.",
    },
    bestFor: {
      en: "Best for owners who want Serma running the full client-growth engine.",
      es: "Ideal para dueños que quieren que Serma opere el motor completo de crecimiento.",
    },
    kicker: { en: "Full partnership", es: "Alianza completa" },
    price: { amount: 399, from: false },
    inherits: { en: "Everything in Local Growth, plus:", es: "Todo lo de Crecimiento Local, y además:" },
    closer: {
      en: "One contractor job pays for the month, with room to spare.",
      es: "Un trabajo de contratista paga el mes, y todavía sobra.",
    },
    features: [
      {
        en: "All 3 customer growth systems active together: Google review engine, missed-call text-back, and biweekly rebooking / QR loyalty rewards",
        es: "Los 3 sistemas de crecimiento activos a la vez: motor de reseñas de Google, respuesta a llamadas perdidas y reagenda cada dos semanas / recompensas con código QR",
      },
      { en: "Slow-Day Cash Blasts to fill empty chairs and weekday tables", es: "Mensajes para días flojos que llenan sillas vacías y mesas entre semana" },
      {
        en: "Top-Search & Maps Visibility Pack plus weekly photo updates",
        es: "Paquete de visibilidad en búsquedas y Maps, más fotos semanales",
      },
      {
        en: "Priority edits and a Call-Tracking Proof Line so you can see the calls coming in",
        es: "Cambios prioritarios y una línea de conteo de llamadas para ver las llamadas que llegan",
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
    title: { en: "Preview it first, pay only when you love it", es: "Véalo primero, pague solo si le encanta" },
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
    title: { en: "Google profile set up with every plan", es: "Perfil de Google listo con cada plan" },
    detail: {
      en: "With every package we set up or polish your Google Business Profile so you stand out in Maps.",
      es: "Con cada paquete creamos o mejoramos su Perfil de Google Business para que destaque en Maps.",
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
    name: { en: "Biweekly Rebooking Texts", es: "Mensajes de reagenda cada dos semanas" },
    note: {
      en: "Automatic 2-week appointment reminders that bring barbershop and service clients back like clockwork.",
      es: "Recordatorios automáticos de cita a las 2 semanas que hacen volver a sus clientes de barbería y servicios, como un reloj.",
    },
  },
  {
    id: "reviews",
    monthly: 75,
    includedOn: ["local", "partner"],
    badge: { en: "More 5-star reviews", es: "Más reseñas de 5 estrellas" },
    name: { en: "5-Star Google Maps Review Engine", es: "Motor de reseñas de 5 estrellas en Google Maps" },
    note: {
      en: "Automatic post-visit text/link that builds steady 5-star reviews and pushes the business up Google Maps.",
      es: "Mensaje o enlace automático después de la visita que suma reseñas de 5 estrellas y ayuda a subir en Google Maps.",
    },
  },
  {
    id: "loyalty",
    monthly: 85,
    retention: true,
    includedOn: ["partner"],
    badge: { en: "Repeat customers", es: "Clientes que vuelven" },
    name: { en: "QR Loyalty Rewards & Physical Stands", es: "Recompensas QR y soportes físicos" },
    note: {
      en: "Branded countertop/mirror QR stands and repeat-customer rewards card for restaurants, food trucks, and barbershops.",
      es: "Soportes QR de marca para mostrador o espejo y tarjeta de recompensas para restaurantes, food trucks y barberías.",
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
      en: "Replies within seconds when a contractor or shop misses a call on the job so the customer doesn't call the next listing.",
      es: "Responde en segundos cuando un contratista o local pierde una llamada en el trabajo, para que el cliente no llame al siguiente.",
    },
  },
  {
    id: "blast",
    monthly: 60,
    includedOn: ["partner"],
    badge: { en: "Fill slow days", es: "Llene los días flojos" },
    name: { en: "Slow-Day Cash Blasts", es: "Mensajes para días flojos" },
    note: {
      en: "On-demand SMS offers to past customers to fill empty chairs or slow weekday tables the same day.",
      es: "Ofertas por mensaje a clientes anteriores para llenar sillas vacías o mesas flojas entre semana, el mismo día.",
    },
  },
  {
    id: "photos",
    monthly: 60,
    includedOn: ["partner"],
    name: { en: "Text-a-Photo Google Maps Updates", es: "Fotos por mensaje para Google Maps" },
    note: {
      en: "Owner texts 2 job photos and Serma publishes them weekly to Google Maps and the website gallery to keep rankings climbing.",
      es: "El dueño manda 2 fotos del trabajo y Serma las publica cada semana en Google Maps y en la galería del sitio para seguir subiendo.",
    },
  },
  {
    id: "maps",
    monthly: 95,
    includedOn: ["partner"],
    badge: { en: "Get found first", es: "Que lo encuentren primero" },
    name: { en: "Top-Search & Maps Visibility Pack", es: "Paquete de visibilidad en búsquedas y Maps" },
    note: {
      en: "Structured local data + 40+ trusted directory listings (Google Maps, Apple Maps, Bing, Yelp) so locals find them first everywhere they search.",
      es: "Datos locales estructurados y más de 40 directorios de confianza (Google Maps, Apple Maps, Bing, Yelp) para que los vecinos lo encuentren primero donde busquen.",
    },
  },
  {
    id: "tracking",
    monthly: 50,
    includedOn: ["partner"],
    name: { en: "Call-Tracking Proof Line", es: "Línea de prueba con conteo de llamadas" },
    note: {
      en: "Dedicated tracking number that counts every phone call the site and Google Maps bring in each month.",
      es: "Número dedicado que cuenta cada llamada que el sitio y Google Maps le traen cada mes.",
    },
  },
  {
    id: "spanish",
    monthly: 50,
    includedOn: ["local", "partner"],
    name: { en: "Bilingual EN/ES Lead Capture", es: "Captura de prospectos bilingüe inglés/español" },
    note: {
      en: "Captures English and Spanish inquiries and texts a clean summary to the owner's phone.",
      es: "Recibe consultas en inglés y en español y manda un resumen claro al teléfono del dueño.",
    },
  },
];

/** True when this add-on is already covered by the chosen plan (and Local Growth's retention pick). */
export function addonIncluded(plan: Tier["id"], addon: Addon, retention: RetentionId = "rebooking"): boolean {
  if (addon.notOn?.includes(plan)) return false;
  if (addon.includedOn?.includes(plan)) return true;
  return plan === "local" && !!addon.retention && addon.id === retention;
}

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
