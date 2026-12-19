"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type Dispatch, type MouseEvent, type SetStateAction } from "react";
import { Odometer } from "@/components/ui/Odometer";
import {
  ADDONS,
  BUILD_PAY,
  EXTRA_SITE,
  MAX_BUILD_FEE,
  MAX_SITES,
  ONCE,
  RETENTION_IDS,
  parseFee,
  PREPAY_MONTHS,
  TERMS,
  STRIPE_PAY,
  TIERS,
  addonIncluded,
  buildPayAllowed,
  quote,
  quoteSummary,
  stripePayNeedsNote,
  usd,
  usdc,
  type AddonId,
  type BuildPayId,
  type OnceId,
  type PlanChoice,
  type RetentionId,
  type TermId,
  type Tier,
} from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { MOTION } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import "./gallery.css";

/*
 * "Build your plan": pick a package, toggle add-ons, add locations, choose how to pay, and watch
 * the monthly total roll. The sales logic lives in the numbers (data/pricing.ts):
 *  - Growth is the default (most people keep the default) and shows the value it already includes.
 *  - On Starter or Business, Growth's extras cost more one by one than Growth does as a package.
 *    Once they do, a strip offers the switch with the exact saving; when Growth is only a little
 *    more, it says "for just $X more".
 *  - "$0 down" is the default way to pay the build fee: the biggest objection, removed up front.
 *
 * Motion: the total rolls (Odometer), summary rows slide in and out with layout, the nudge rises
 * in, and when a plan change flips several add-ons to "Included" they flip left to right, 40ms
 * apart, so the eye reads it as one gesture. Reduced motion: every change is instant.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const PLAN_ORDER: Tier["id"][] = ["foundation", "local", "partner"];
const tierOf = (id: Tier["id"]) => TIERS.find((t) => t.id === id)!;

/** Every word the builder shows, in both languages. Prices and plan names come from data/pricing. */
const COPY = {
  en: {
    eyebrow: "Build your plan",
    title: "Make it exactly yours.",
    lead: "Pick a package, add what your business needs, and watch your price as you go.",
    s1: "Your package",
    s2: "Add what you need",
    s3: "More than one location?",
    s4: "How you want to pay",
    mo: "/mo",
    hintPartner: (price: string) => `All included in your ${price}/mo. No extra add-on fees.`,
    hintLocal: "English and Spanish site, Google review texts, one way to bring customers back, and a monthly results report.",
    hintFoundation: "A site built for phones, a form for new jobs, tap-to-call, Google profile, hosting and monthly updates.",
    needsBigger: "Included on a higher plan",
    retentionTitle: "One way to bring customers back",
    retentionHint: "Local Growth includes one. Pick the one that matches how your customers return.",
    included: "Included",
    sitesHint: "Every extra site costs less, and each one can be on any package.",
    sitesGroup: "Number of sites",
    removeSite: "Remove a site",
    addSite: "Add a site",
    sites: (n: number) => `${n} ${n === 1 ? "site" : "sites"}`,
    site: (n: number) => `Site ${n}`,
    sitePkg: (n: number) => `Package for site ${n}`,
    length: "Plan length",
    save: (v: string) => `Save ${v}/mo`,
    prepay: (n: number) => `Pay the year up front, get ${n} months free`,
    prepayOff: "Available on 12 and 24 month plans",
    prepayOn: (n: number) => `12 months for the price of ${n}`,
    fee: "One-time build fee",
    feeFlex: " ($0 down needs a 12 or 24 month plan)",
    feeGroup: "How to pay the build fee",
    yourPlan: "Your plan",
    barLabel: (v: string) => `Your plan: ${v} a month. See summary.`,
    review: "Review",
    perMonth: "Per month",
    aMonth: (v: string) => `${v} a month`,
    yearly: (y: string, s: string) => `Billed ${y} a year. You save ${s}.`,
    feeLine: "+ build fee, quoted for your business",
    haveTitle: (price: string) => `All included for just ${price}/mo`,
    haveBody: (price: string, value: string) =>
      `You get everything—Google reviews, automatic repeat-customer texts, missed-call text-back, slow-day promos, Maps updates, and call tracking—all inside your ${price}/mo price (over ${value}/mo in value if bought separately).`,
    saveTitle: (n: number, v: string, name: string) => `${name} includes ${n === 1 ? "this" : `all ${n} of these`} for ${v}.`,
    saveBody: (v: string) => `Switch and save ${v} a month.`,
    same: "For the same price,",
    more: (v: string) => `For just ${v} more,`,
    moreBody: (n: number, name: string) =>
      n === 1 ? `${name} includes that extra.` : `${name} includes all ${n} of those extras.`,
    switchTo: (name: string) => `Switch to ${name}`,
    feeInput: "Already have your build-fee quote?",
    feeInputHint: "Type it in to see exactly what you pay each month. No quote yet? Leave it empty.",
    feePh: "e.g. 1,200",
    feeAria: "Your quoted build fee in US dollars",
    schedTitle: (v: string) => `With your ${v} build fee`,
    start: "Due when you start",
    months: (a: number, b: number) => (a === b ? `Month ${a}` : `Months ${a}–${b}`),
    after: "From month 13",
    feeTooBig: (v: string) => `That’s more than ${v}. Please check the number.`,
    firstYear: "First 12 months, all in",
    savedFull: (v: string) => `You save ${v} by paying the build fee in full.`,
    perYr: "/yr",
    onceTitle: "One-time extras",
    onceHint: "Paid once, with your build fee. Real photos and a sharp logo make the whole site look premium.",
    once: "once",
    onceLine: "One-time extras",
    send: "Request Free Preview",
    payNow: "Pay Now",
    payHint: "Already approved your preview? Pay Now →",
    payNote: "Pay Now starts the base monthly plan via Stripe. Custom build fees and add-ons are invoiced separately.",
    safe: "Preview it first, pay only when you love it. No card needed.",
  },
  es: {
    eyebrow: "Arme su plan",
    title: "Hágalo a su medida.",
    lead: "Elija un paquete, agregue lo que su negocio necesita y vea su precio mientras arma.",
    s1: "Su paquete",
    s2: "Agregue lo que necesita",
    s3: "¿Tiene más de un local?",
    s4: "Cómo quiere pagar",
    mo: "/mes",
    hintPartner: (price: string) => `Todo incluido en sus ${price}/mes. Sin cargos extra por adicionales.`,
    hintLocal: "Sitio en inglés y español, mensajes de reseña en Google, una forma de hacer volver a sus clientes e informe mensual de resultados.",
    hintFoundation: "Sitio pensado para el teléfono, formulario para trabajos nuevos, llamada con un toque, perfil de Google, hospedaje y cambios mensuales.",
    needsBigger: "Incluido en un plan superior",
    retentionTitle: "Una forma de hacer volver a sus clientes",
    retentionHint: "Crecimiento Local incluye una. Elija la que coincida con cómo vuelven sus clientes.",
    included: "Incluido",
    sitesHint: "Cada sitio extra cuesta menos, y cada uno puede tener cualquier paquete.",
    sitesGroup: "Número de sitios",
    removeSite: "Quitar un sitio",
    addSite: "Agregar un sitio",
    sites: (n: number) => `${n} ${n === 1 ? "sitio" : "sitios"}`,
    site: (n: number) => `Sitio ${n}`,
    sitePkg: (n: number) => `Paquete del sitio ${n}`,
    length: "Duración del plan",
    save: (v: string) => `Ahorre ${v}/mes`,
    prepay: (n: number) => `Pague el año por adelantado y reciba ${n} meses gratis`,
    prepayOff: "Disponible en planes de 12 y 24 meses",
    prepayOn: (n: number) => `12 meses por el precio de ${n}`,
    fee: "Pago único de creación",
    feeFlex: " ($0 de entrada requiere un plan de 12 o 24 meses)",
    feeGroup: "Cómo pagar la creación",
    yourPlan: "Su plan",
    barLabel: (v: string) => `Su plan: ${v} al mes. Ver resumen.`,
    review: "Ver",
    perMonth: "Al mes",
    aMonth: (v: string) => `${v} al mes`,
    yearly: (y: string, s: string) => `Se cobra ${y} al año. Ahorra ${s}.`,
    feeLine: "+ pago de creación, cotizado para su negocio",
    haveTitle: (price: string) => `Todo incluido por solo ${price}/mes`,
    haveBody: (price: string, value: string) =>
      `Recibe todo: reseñas de Google, mensajes automáticos para que vuelvan sus clientes, respuesta si pierde una llamada, promociones para días flojos, fotos en Maps y conteo de llamadas. Todo va dentro de su precio de ${price}/mes (más de ${value}/mes de valor si se compran por separado).`,
    saveTitle: (n: number, v: string, name: string) => `${name} incluye ${n === 1 ? "esto" : `estos ${n} extras`} por ${v}.`,
    saveBody: (v: string) => `Cámbiese y ahorre ${v} al mes.`,
    same: "Por el mismo precio,",
    more: (v: string) => `Por solo ${v} más,`,
    moreBody: (n: number, name: string) =>
      n === 1 ? `${name} incluye ese extra.` : `${name} incluye esos ${n} extras.`,
    switchTo: (name: string) => `Cambiar a ${name}`,
    feeInput: "¿Ya tiene la cotización de su creación?",
    feeInputHint: "Escríbala para ver exactamente cuánto paga cada mes. ¿Aún no la tiene? Déjelo vacío.",
    feePh: "ej. 1,200",
    feeAria: "Su pago de creación cotizado, en dólares",
    schedTitle: (v: string) => `Con su pago de creación de ${v}`,
    start: "Al empezar",
    months: (a: number, b: number) => (a === b ? `Mes ${a}` : `Meses ${a}–${b}`),
    after: "Desde el mes 13",
    feeTooBig: (v: string) => `Eso es más de ${v}. Revise el número, por favor.`,
    firstYear: "Primeros 12 meses, todo incluido",
    savedFull: (v: string) => `Ahorra ${v} pagando la creación completa.`,
    perYr: "/año",
    onceTitle: "Extras de un solo pago",
    onceHint:
      "Se pagan una vez, junto con la creación. Fotos reales y un logo nítido hacen que todo el sitio se vea premium.",
    once: "una vez",
    onceLine: "Extras de un solo pago",
    send: "Pedir vista previa gratis",
    payNow: "Pagar ahora",
    payHint: "¿Ya aprobó su vista previa? Pagar ahora →",
    payNote: "Pagar ahora inicia el plan mensual base en Stripe. El pago de creación y los extras se facturan por separado.",
    safe: "Véalo primero, pague solo si le encanta. Sin tarjeta.",
  },
} as const;

type Props = {
  plan: Tier["id"];
  onPlan: (id: Tier["id"]) => void;
  /** The visitor sends the plan: the enquiry form gets the package and a written summary. */
  onSend: (tier: Tier, summary: string, e: MouseEvent<HTMLAnchorElement>) => void;
  href: string;
  locale?: Locale;
  /** Optional shared selections, so the extras strip under the price cards can add to this builder. */
  addons?: AddonId[];
  onAddons?: Dispatch<SetStateAction<AddonId[]>>;
  once?: OnceId[];
  onOnce?: Dispatch<SetStateAction<OnceId[]>>;
  retention?: RetentionId;
  onRetention?: (id: RetentionId) => void;
};

function Tick() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="m3.5 8.4 2.9 2.9 6.1-6.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Seg<T extends string>({
  label,
  value,
  options,
  onChange,
  id,
  small,
  pay,
}: {
  label: string;
  value: T;
  options: { id: T; label: string; sub?: string }[];
  onChange: (v: T) => void;
  id: string;
  small?: boolean;
  pay?: boolean;
}) {
  const reduce = useReducedMotionSafe();
  return (
    <div className={`b-seg${small ? " sm" : ""}${pay ? " pay" : ""}`} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>
          {value === o.id ? (
            <motion.span
              layoutId={`${id}-thumb`}
              className="b-seg-thumb"
              transition={reduce ? { duration: 0 } : { type: "spring", ...MOTION.snappy }}
            />
          ) : null}
          <span className="b-seg-label">{o.label}</span>
          {o.sub ? <span className="b-seg-sub">{o.sub}</span> : null}
        </button>
      ))}
    </div>
  );
}

export function PlanBuilder({ plan, onPlan, onSend, href, locale = "en", ...shared }: Props) {
  const reduce = useReducedMotionSafe();
  const T = COPY[locale];
  const name = (id: Tier["id"]) => tierOf(id).name[locale];
  const [ownAddons, setOwnAddons] = useState<AddonId[]>([]);
  const addons = shared.addons ?? ownAddons;
  const setAddons = shared.onAddons ?? setOwnAddons;
  const [extraSites, setExtraSites] = useState<Tier["id"][]>([]);
  const [term, setTerm] = useState<TermId>("12");
  const [prepay, setPrepay] = useState(false);
  const [buildPay, setBuildPay] = useState<BuildPayId>("spread");
  const [ownOnce, setOwnOnce] = useState<OnceId[]>([]);
  const once = shared.once ?? ownOnce;
  const setOnce = shared.onOnce ?? setOwnOnce;
  const [ownRetention, setOwnRetention] = useState<RetentionId>("rebooking");
  const retention = shared.retention ?? ownRetention;
  const setRetention = shared.onRetention ?? setOwnRetention;

  // The build fee the client was quoted, as typed. Also prefilled from a link: ?fee=1500#build
  const [feeText, setFeeText] = useState("");
  useEffect(() => {
    // Same reading as the field, so a link and typing behave the same (an oversized fee shows the warning).
    const raw = new URLSearchParams(window.location.search).get("fee");
    if (raw && Number.isFinite(parseFee(raw))) setFeeText(String(parseFee(raw)));
  }, []);
  const feeNum = parseFee(feeText);
  const feeTooBig = Number.isFinite(feeNum) && feeNum > MAX_BUILD_FEE;
  const buildFee = Number.isFinite(feeNum) && feeNum > 0 && !feeTooBig ? feeNum : undefined;

  const choice: PlanChoice = { plan, addons, extraSites, term, prepay, buildPay, once, buildFee, retention };
  const q = quote(choice, locale);
  const upgradeName = q.upgradeTo ? name(q.upgradeTo) : "";
  const upgradePrice = q.upgradeTo ? tierOf(q.upgradeTo).price.amount : 0;
  const flip = (i: number) => (reduce ? { duration: 0 } : { duration: 0.35, ease: EASE, delay: i * 0.04 });

  const toggle = (id: AddonId) =>
    setAddons((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  const nudge =
    q.switchGap === null
      ? plan === "partner"
        ? { kind: "have" as const }
        : null
      : q.switchGap > 0
        ? { kind: "save" as const, amount: q.switchGap }
        : q.switchGap >= -50
          ? { kind: "more" as const, amount: -q.switchGap }
          : null;

  return (
    <section className="builder" id="build" aria-labelledby="build-title">
      <div className="center">
        <p className="eyebrow">{T.eyebrow}</p>
        <h2 id="build-title" className="h2" style={{ marginTop: 10 }}>
          {T.title}
        </h2>
        <p className="bridge">{T.lead}</p>
      </div>

      <div className="b-grid">
        <div className="b-steps">
          {/* 1. Package */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">1</span> {T.s1}
            </p>
            <Seg
              id="plan"
              label={T.s1}
              value={plan}
              onChange={onPlan}
              options={PLAN_ORDER.map((id) => ({ id, label: name(id), sub: `${usd(tierOf(id).price.amount)}${T.mo}` }))}
            />
            <p className="b-hint">
              {plan === "partner"
                ? T.hintPartner(usd(tierOf("partner").price.amount))
                : plan === "local"
                  ? T.hintLocal
                  : T.hintFoundation}
            </p>
          </div>

          {/* 2. Add-ons */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">2</span> {T.s2}
            </p>
            {plan === "local" ? (
              <div className="b-retention">
                <p className="b-label">{T.retentionTitle}</p>
                <p className="b-hint" style={{ marginTop: 0 }}>
                  {T.retentionHint}
                </p>
                <Seg
                  id="retention"
                  label={T.retentionTitle}
                  value={retention}
                  onChange={setRetention}
                  options={RETENTION_IDS.map((id) => ({
                    id,
                    label:
                      locale === "es"
                        ? { rebooking: "Mensajes para que vuelvan", loyalty: "Recompensas QR", textback: "Llamadas perdidas" }[id]
                        : { rebooking: "Repeat-customer texts", loyalty: "QR loyalty stands", textback: "Missed-call texts" }[id],
                  }))}
                />
              </div>
            ) : null}
            <div className="b-addons">
              {ADDONS.map((a, i) => {
                const blocked = a.notOn?.includes(plan);
                const included = addonIncluded(plan, a, retention);
                const on = !blocked && (included || addons.includes(a.id));
                return (
                  <button
                    key={a.id}
                    type="button"
                    className={`b-addon${on ? " on" : ""}${included ? " included" : ""}${a.featured ? " featured" : ""}`}
                    aria-pressed={on}
                    disabled={blocked || included}
                    onClick={() => toggle(a.id)}
                  >
                    <span className="b-box" aria-hidden="true">
                      <AnimatePresence initial={false}>
                        {on ? (
                          <motion.span
                            key="tick"
                            initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={reduce ? undefined : { scale: 0.4, opacity: 0 }}
                            transition={reduce ? { duration: 0 } : { type: "spring", ...MOTION.snappy }}
                            style={{ display: "grid" }}
                          >
                            <Tick />
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </span>
                    <span className="b-addon-text">
                      {a.badge ? <em className="b-badge">{a.badge[locale]}</em> : null}
                      <strong>{a.name[locale]}</strong>
                      <span>{blocked ? T.needsBigger : a.note[locale]}</span>
                    </span>
                    <span className="b-addon-price">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {included ? (
                          <motion.span
                            key="inc"
                            className="b-inc"
                            initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            exit={reduce ? undefined : { rotateX: 90, opacity: 0 }}
                            transition={flip(i)}
                          >
                            <s>+{usd(a.monthly)}</s> {T.included}
                          </motion.span>
                        ) : (
                          <motion.span
                            key="price"
                            initial={reduce ? false : { rotateX: -90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            exit={reduce ? undefined : { rotateX: 90, opacity: 0 }}
                            transition={flip(i)}
                          >
                            +{usd(a.monthly)}
                            <small>{T.mo}</small>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2b. One-time extras */}
          <div className="b-step b-once">
            <p className="b-step-title">
              <span className="b-num">+</span> {T.onceTitle}
            </p>
            <p className="b-hint" style={{ marginTop: 0 }}>
              {T.onceHint}
            </p>
            <div className="b-addons">
              {ONCE.map((o) => {
                const on = once.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    className={`b-addon once${on ? " on" : ""}`}
                    aria-pressed={on}
                    onClick={() => setOnce((l) => (l.includes(o.id) ? l.filter((x) => x !== o.id) : [...l, o.id]))}
                  >
                    <span className="b-box" aria-hidden="true">
                      <AnimatePresence initial={false}>
                        {on ? (
                          <motion.span
                            key="tick"
                            initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={reduce ? undefined : { scale: 0.4, opacity: 0 }}
                            transition={reduce ? { duration: 0 } : { type: "spring", ...MOTION.snappy }}
                            style={{ display: "grid" }}
                          >
                            <Tick />
                          </motion.span>
                        ) : null}
                      </AnimatePresence>
                    </span>
                    <span className="b-addon-text">
                      <strong>{o.name[locale]}</strong>
                      <span>{o.note[locale]}</span>
                    </span>
                    <span className="b-addon-price">
                      <span>
                        {usd(o.price)}
                        <small> {T.once}</small>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Locations */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">3</span> {T.s3}
            </p>
            <div className="b-sites-head">
              <p className="b-hint" style={{ margin: 0 }}>
                {T.sitesHint}
              </p>
              <div className="b-stepper" role="group" aria-label={T.sitesGroup}>
                <button
                  type="button"
                  aria-label={T.removeSite}
                  disabled={extraSites.length === 0}
                  onClick={() => setExtraSites((s) => s.slice(0, -1))}
                >
                  −
                </button>
                <output aria-live="polite">{T.sites(1 + extraSites.length)}</output>
                <button
                  type="button"
                  aria-label={T.addSite}
                  disabled={extraSites.length >= MAX_SITES - 1}
                  onClick={() => setExtraSites((s) => [...s, "foundation"])}
                >
                  +
                </button>
              </div>
            </div>
            <ul className="b-sites">
              <AnimatePresence initial={false}>
                {extraSites.map((id, i) => (
                  <motion.li
                    key={i}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: -12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
                    transition={reduce ? { duration: 0 } : { duration: 0.4, ease: EASE }}
                  >
                    <span className="b-site-name">{T.site(i + 2)}</span>
                    <Seg
                      id={`site-${i}`}
                      small
                      label={T.sitePkg(i + 2)}
                      value={id}
                      onChange={(v) => setExtraSites((s) => s.map((x, j) => (j === i ? v : x)))}
                      options={PLAN_ORDER.map((p) => ({
                        id: p,
                        label: name(p),
                        sub: `${usd(i === 0 ? EXTRA_SITE[p].second : EXTRA_SITE[p].more)}`,
                      }))}
                    />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>

          {/* 4. Paying */}
          <div className="b-step">
            <p className="b-step-title">
              <span className="b-num">4</span> {T.s4}
            </p>
            <p className="b-label">{T.length}</p>
            <Seg
              id="term"
              label={T.length}
              value={term}
              onChange={(v) => {
                setTerm(v);
                if (v === "flex") {
                  setPrepay(false);
                  if (!buildPayAllowed(buildPay, v)) setBuildPay("split");
                }
              }}
              options={TERMS.map((t) => ({
                id: t.id,
                label: t.label[locale],
                sub:
                  t.perSite > 0
                    ? `+${usd(t.perSite)}${T.mo}`
                    : t.perSite < 0
                      ? T.save(usd(-t.perSite))
                      : t.note[locale],
              }))}
            />
            <button
              type="button"
              role="switch"
              aria-checked={prepay}
              disabled={term === "flex"}
              className="b-switch"
              onClick={() => setPrepay((v) => !v)}
            >
              <span className="b-switch-track" aria-hidden="true">
                <motion.span
                  className="b-switch-knob"
                  layout={!reduce}
                  transition={{ type: "spring", ...MOTION.snappy }}
                />
              </span>
              <span>
                <strong>{T.prepay(12 - PREPAY_MONTHS)}</strong>
                <span>{term === "flex" ? T.prepayOff : T.prepayOn(PREPAY_MONTHS)}</span>
              </span>
            </button>
            <p className="b-label">
              {T.fee}
              {term === "flex" ? T.feeFlex : ""}
            </p>
            <Seg
              id="build"
              pay
              label={T.feeGroup}
              value={buildPay}
              onChange={setBuildPay}
              options={BUILD_PAY.filter((b) => buildPayAllowed(b.id, term)).map((b) => ({
                id: b.id,
                label: b.label[locale],
                sub: b.note[locale],
              }))}
            />
            <label className="b-label" htmlFor="b-fee-input">
              {T.feeInput}
            </label>
            <div className={`b-fee-field${buildFee ? " on" : ""}`}>
              <span aria-hidden="true">$</span>
              <input
                id="b-fee-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                aria-label={T.feeAria}
                placeholder={T.feePh}
                value={feeText}
                maxLength={9}
                onChange={(e) => setFeeText(e.target.value.replace(/[^0-9.,]/g, ""))}
              />
            </div>
            <p
              className={`b-hint${feeTooBig ? " b-warn" : ""}`}
              style={{ marginTop: 8 }}
              role={feeTooBig ? "alert" : undefined}
            >
              {feeTooBig ? T.feeTooBig(usd(MAX_BUILD_FEE)) : T.feeInputHint}
            </p>
          </div>
        </div>

        {/* Mobile: the running total rides along the bottom while the steps scroll past. */}
        <a href="#build-summary" className="b-bar" aria-label={T.barLabel(usd(q.monthly))}>
          <span>{T.yourPlan}</span>
          <strong className="tabular">
            {usd(q.monthly)}
            <small>{T.mo}</small>
          </strong>
          <span className="b-bar-cta">{T.review}</span>
        </a>

        <aside className="b-summary" id="build-summary" aria-label={T.yourPlan}>
          <p className="b-sum-title">{T.yourPlan}</p>
          <motion.ul className="b-lines" layout={!reduce}>
            <AnimatePresence initial={false}>
              {q.lines.map((l) => (
                <motion.li
                  key={l.key}
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -16 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }}
                  className={l.included ? "inc" : undefined}
                >
                  <span>{l.label}</span>
                  <span className="tabular">
                    {l.included
                      ? T.included
                      : `${l.key === "plan" ? "" : l.amount < 0 ? "−" : "+"}${usd(Math.abs(l.amount))}`}
                  </span>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          <motion.div className="b-total" layout={!reduce}>
            <span className="b-total-label">{T.perMonth}</span>
            <span className="sr-only" aria-live="polite">
              {T.aMonth(usd(q.monthly))}
            </span>
            <span className="b-total-num" aria-hidden="true">
              <Odometer value={q.monthly} still={reduce} prefix="$" />
              <small>{T.mo}</small>
            </span>
          </motion.div>
          <AnimatePresence initial={false}>
            {q.prepay ? (
              <motion.p
                key="yr"
                className="b-yearly"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
              >
                {T.yearly(usd(q.yearly), usd(q.monthly * (12 - PREPAY_MONTHS)))}
              </motion.p>
            ) : null}
          </AnimatePresence>
          {q.schedule ? null : (
            <p className="b-fee">
              <span>{T.feeLine}</span>
              <strong className="b-fee-pay">{BUILD_PAY.find((b) => b.id === buildPay)!.label[locale]}</strong>
            </p>
          )}
          <AnimatePresence initial={false}>
            {q.schedule ? (
              <motion.div
                key="sched"
                className="b-sched"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
                aria-live="polite"
              >
                <p className="b-sched-title">
                  {T.schedTitle(usd(q.fee))} · {BUILD_PAY.find((b) => b.id === buildPay)!.label[locale]}
                </p>
                <ul>
                  <li className="start">
                    <span>{T.start}</span>
                    <strong className="tabular">{usdc(q.schedule.dueAtStart)}</strong>
                  </li>
                  {q.schedule.segments.map((g) => (
                    <li key={g.from}>
                      <span>{T.months(g.from, g.to)}</span>
                      <strong className="tabular">
                        {usdc(g.amount)}
                        <small>{T.mo}</small>
                      </strong>
                    </li>
                  ))}
                  {/* "After that" only when it differs from the last line (the fee is still being paid in it). */}
                  {q.prepay ||
                  !q.schedule.segments.length ||
                  q.schedule.segments[q.schedule.segments.length - 1].amount !== q.monthly ? (
                    <li>
                      <span>{T.after}</span>
                      <strong className="tabular">
                        {q.prepay ? usd(q.yearly) : usd(q.monthly)}
                        <small>{q.prepay ? T.perYr : T.mo}</small>
                      </strong>
                    </li>
                  ) : null}
                  <li className="total">
                    <span>{T.firstYear}</span>
                    <strong className="tabular">{usdc(q.schedule.firstYear)}</strong>
                  </li>
                </ul>
                {q.schedule.saved > 0 ? <p className="b-sched-save">{T.savedFull(usdc(q.schedule.saved))}</p> : null}
              </motion.div>
            ) : null}
          </AnimatePresence>
          <AnimatePresence initial={false}>
            {q.oneTime.length ? (
              <motion.div
                key="once"
                className="b-once-sum"
                initial={reduce ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={reduce ? undefined : { opacity: 0, height: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE }}
              >
                <p>
                  <span>{T.onceLine}</span>
                  <strong className="tabular">{usd(q.oneTimeTotal)}</strong>
                </p>
                <small>{q.oneTime.map((o) => o.label).join(" · ")}</small>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            {nudge ? (
              <motion.div
                key={nudge.kind}
                className={`b-nudge ${nudge.kind}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={reduce ? { duration: 0 } : { duration: 0.45, ease: EASE }}
              >
                {nudge.kind === "have" ? (
                  <p>
                    <strong>{T.haveTitle(usd(tierOf(plan).price.amount))}</strong>{" "}
                    {T.haveBody(usd(tierOf(plan).price.amount), usd(q.includedValue))}
                  </p>
                ) : (
                  <>
                    <p>
                      {nudge.kind === "save" ? (
                        <>
                          <strong>{T.saveTitle(q.growthExtras, usd(upgradePrice), upgradeName)}</strong>{" "}
                          {T.saveBody(usd(nudge.amount))}
                        </>
                      ) : (
                        <>
                          <strong>{nudge.amount === 0 ? T.same : T.more(usd(nudge.amount))}</strong>{" "}
                          {T.moreBody(q.growthExtras, upgradeName)}
                        </>
                      )}
                    </p>
                    <button type="button" className="pill sm glow" onClick={() => q.upgradeTo && onPlan(q.upgradeTo)}>
                      {T.switchTo(upgradeName)}
                    </button>
                  </>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>

          <a
            href={href}
            className="pill glow b-send"
            onClick={(e) => onSend(tierOf(plan), quoteSummary(choice, locale), e)}
          >
            {T.send}
          </a>
          <p className="b-safe">{T.safe}</p>
          <a
            href={STRIPE_PAY[plan]}
            className="b-pay"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${T.payHint} ${name(plan)}`}
          >
            {T.payHint}
          </a>
          {stripePayNeedsNote(choice) ? <p className="b-pay-note">{T.payNote}</p> : null}
        </aside>
      </div>
    </section>
  );
}
