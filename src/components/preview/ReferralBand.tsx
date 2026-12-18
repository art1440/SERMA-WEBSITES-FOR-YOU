"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { REFERRAL } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import "./gallery.css";

/*
 * Referral rewards: both sides win, so both sides talk. The referrer gets a free month, the
 * business they send gets money off its build fee. Local owners all know each other; this
 * turns every happy client into a salesperson.
 *
 * Motion: when the card arrives, a dotted line draws from "You" to "A business you know",
 * then the two rewards pop in where they land. Reduced motion: everything is already there.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  en: {
    eyebrow: "Referral rewards",
    title: (m: string) => `Send us a business. Get ${m} free.`,
    body: (off: string) =>
      `Know an owner whose website is holding them back? Send them our way. They get ${off} off their build fee, and when their site goes live, your next month is on us. No limit: refer three, get three free months.`,
    you: "You",
    them: "A business you know",
    gift: (m: string) => `${m} free`,
    off: (v: string) => `${v} off`,
    steps: (off: string) => [
      "Text us their name and number, or tell them to mention you",
      `They get ${off} off their build fee`,
      "Their site goes live, your next month is free",
    ],
    cta: "Text us a referral",
    sms: "Hi SERMA, I'd like to refer a business: ",
    fine: "For active SERMA clients. The free month is credited once the business you refer starts its plan.",
  },
  es: {
    eyebrow: "Recompensas por recomendar",
    title: (m: string) => `Recomiéndenos un negocio. Reciba ${m} gratis.`,
    body: (off: string) =>
      `¿Conoce a un dueño cuyo sitio web lo está frenando? Mándenoslo. Recibe ${off} de descuento en su creación y, cuando su sitio esté en línea, su próximo mes corre por nuestra cuenta. Sin límite: recomiende tres y reciba tres meses gratis.`,
    you: "Usted",
    them: "Un negocio que conoce",
    gift: (m: string) => `${m} gratis`,
    off: (v: string) => `${v} de descuento`,
    steps: (off: string) => [
      "Mándenos su nombre y número, o dígale que lo mencione",
      `Recibe ${off} de descuento en su creación`,
      "Su sitio sale en línea y su próximo mes es gratis",
    ],
    cta: "Mándenos una recomendación",
    sms: "Hola SERMA, quiero recomendar un negocio: ",
    fine: "Para clientes activos de SERMA. El mes gratis se acredita cuando el negocio que recomienda empieza su plan.",
  },
} as const;

export function ReferralBand({ locale = "en" }: { locale?: Locale }) {
  const reduce = useReducedMotionSafe();
  const T = COPY[locale];
  const month = REFERRAL.month[locale];
  const off = `$${REFERRAL.offBuild}`;
  const phone = siteConfig.contactPhone;
  const href = phone ? `sms:${phone.e164}?&body=${encodeURIComponent(T.sms)}` : `mailto:${siteConfig.contactEmail}`;
  const pop = (delay: number) => ({
    variants: { off: { opacity: 0, scale: 0.6, y: 8 }, on: { opacity: 1, scale: 1, y: 0 } },
    transition: reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 22, delay },
  });

  return (
    <motion.section
      className="ref-card"
      aria-labelledby="ref-title"
      initial={reduce ? false : "off"}
      whileInView="on"
      viewport={{ once: true, amount: 0.45 }}
    >
      <div className="ref-copy">
        <p className="fee-eyebrow">{T.eyebrow}</p>
        <h3 id="ref-title" className="h3 ref-title">
          {T.title(month)}
        </h3>
        <p className="fee-body">{T.body(off)}</p>
        <ol className="ref-steps">
          {T.steps(off).map((s, i) => (
            <li key={s}>
              <span className="ref-n">{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <a className="pill sm glow ref-cta" href={href}>
          {T.cta}
        </a>
        <p className="ref-fine">{T.fine}</p>
      </div>

      <div className="ref-visual" aria-hidden="true">
        <svg viewBox="0 0 320 170" className="ref-arc">
          <defs>
            <linearGradient id="ref-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#f0c987" />
              <stop offset="1" stopColor="#9fb8ff" />
            </linearGradient>
          </defs>
          {/* The dots stay dots: a solid stroke draws inside a mask and reveals the dotted line. */}
          <mask id="ref-reveal" maskUnits="userSpaceOnUse">
            <motion.path
              d="M48 128 C 90 20, 230 20, 272 128"
              fill="none"
              stroke="#fff"
              strokeWidth="10"
              strokeLinecap="round"
              variants={{ off: { pathLength: 0 }, on: { pathLength: 1 } }}
              transition={reduce ? { duration: 0 } : { duration: 1.1, ease: EASE, delay: 0.2 }}
            />
          </mask>
          <path
            d="M48 128 C 90 20, 230 20, 272 128"
            fill="none"
            stroke="url(#ref-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="2 9"
            mask="url(#ref-reveal)"
          />
        </svg>
        <div className="ref-node you">
          <span className="ref-dot">★</span>
          <span>{T.you}</span>
        </div>
        <div className="ref-node them">
          <span className="ref-dot">⌂</span>
          <span>{T.them}</span>
        </div>
        <motion.span className="ref-chip gift" {...pop(1.4)}>
          🎁 {T.gift(month)}
        </motion.span>
        <motion.span className="ref-chip off" {...pop(1.1)}>
          {T.off(off)}
        </motion.span>
      </div>
    </motion.section>
  );
}
