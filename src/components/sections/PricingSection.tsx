"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, Timer } from "lucide-react";
import { useState, type MouseEvent } from "react";
import { PlanBuilder } from "@/components/preview/PlanBuilder";
import { ReferralBand } from "@/components/preview/ReferralBand";
import { AmbientField } from "@/components/ui/AmbientField";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Odometer } from "@/components/ui/Odometer";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TiltCard } from "@/components/ui/TiltCard";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { useMotionPause } from "@/context/MotionPauseContext";
import { useScene } from "@/context/SceneContext";
import { BUILD_FEE, PROMISES, STRIPE_PAY, TIERS, approxPerDay, priceTokens, spokenPrice, type AddonId, type OnceId, type RetentionId, type Tier } from "@/data/pricing";
import { PriceAnchor } from "./PriceAnchor";
import { fill } from "@/i18n/types";
import { EASE_EDITORIAL, SPRING_SNAPPY } from "@/lib/motion";
import { goToForm } from "@/lib/scroll";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { EnquiryForm } from "./EnquiryForm";
import { PricingFaq } from "./PricingFaq";

/**
 * Entrance order: the featured (middle) card lands first, then its neighbours
 * swing in a beat later, so the row opens outward from the recommendation
 * instead of reading left to right like a table.
 */
const PROMISE_ICON = { shield: ShieldCheck, clock: Timer, map: MapPin } as const;

const CARD_DELAY: Record<Tier["id"], number> = { foundation: 0, local: 0.06, partner: 0.12 };

const listVariants: Variants = {
  hidden: {},
  shown: (delay: number) => ({ transition: { delayChildren: delay, staggerChildren: 0.045 } }),
};
const itemVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE_EDITORIAL } },
};
const tickVariants: Variants = {
  hidden: { pathLength: 0 },
  shown: { pathLength: 1, transition: { duration: 0.45, ease: EASE_EDITORIAL, delay: 0.08 } },
};

/** A check that draws itself in as its row arrives. A limit (Starter) is a quiet dash, not a check. */
function Tick({ soon, excluded }: { soon?: boolean; excluded?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-px grid h-[1.375rem] w-[1.375rem] shrink-0 place-items-center rounded-full ${
        soon || excluded ? "bg-transparent text-ash ring-[1.5px] ring-inset ring-bone/25" : "bg-aqua text-ink shadow-[0_4px_10px_-3px_rgb(var(--aqua)/0.6)]"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
        {excluded ? <motion.path d="M6 12h12" variants={tickVariants} /> : <motion.path d="M4.5 12.5l5 5L19.5 7" variants={tickVariants} />}
      </svg>
    </span>
  );
}

/**
 * The featured card's border: a 2px rim with one bright arc of light that travels around it
 * (a conic gradient spun behind the card, masked to the rim by the card itself sitting on top).
 * One lap every 6s; frozen with the motion pause control and gone for reduced motion.
 */
function RimLight({ still }: { still: boolean }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute -inset-[2px] overflow-hidden rounded-[32px] bg-[rgb(79_144_238/0.55)]">
      {still ? null : (
        <span className="absolute left-1/2 top-1/2 aspect-square min-h-[150%] min-w-[150%] -translate-x-1/2 -translate-y-1/2 animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,rgb(var(--aqua-glow))_320deg,#fff_345deg,transparent_360deg)] motion-reduce:hidden" />
      )}
    </span>
  );
}

function PriceCard({ tier, onPick }: { tier: Tier; onPick: (tier: Tier) => void }) {
  const { t, locale } = useLanguage();
  const { reduce } = useScene();
  const { paused } = useMotionPause();
  const p = t.pricing;
  const price = tier.price;
  const delay = CARD_DELAY[tier.id];
  const name = tier.name[locale];
  const still = reduce || paused;
  const tokens = priceTokens();

  return (
    <li className={`relative ${tier.featured ? "lg:-translate-y-5" : ""}`}>
      {/* Hover lift (fine pointers only): transform on this wrapper; the deeper shadow fades in via opacity. */}
      <div
        className={`group/card relative h-full ${
          reduce ? "" : "transition-transform duration-base ease-editorial [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1.5"
        }`}
      >
        {reduce ? null : (
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-glass-lg opacity-0 shadow-[0_30px_60px_-24px] shadow-ink/80 transition-opacity duration-base ease-editorial [@media(hover:hover)_and_(pointer:fine)]:group-hover/card:opacity-100`}
          />
        )}
        {tier.featured ? (
          /* Slow aqua rim light: opacity-only breathing, held still when paused or reduced. */
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-glass-lg shadow-[0_0_64px_-10px] shadow-aqua/30"
            initial={false}
            animate={still ? { opacity: 0.8 } : { opacity: [0.55, 1, 0.55] }}
            transition={still ? { duration: 0 } : { duration: 8, ease: "easeInOut", repeat: Infinity }}
          />
        ) : null}
      <TiltCard max={5} delay={delay} glare="rounded-glass-lg" className="h-full">
        {tier.featured ? <RimLight still={still} /> : null}
        <div
          className={`relative flex h-full flex-col rounded-glass-lg p-6 text-bone sm:p-7 ${
            tier.featured
              ? "surface-navy shadow-[0_0_0_8px_rgb(79_144_238/0.12),0_40px_80px_-30px_rgb(30_99_216/0.7)]"
              : "glass-dark glass-solid ring-1 ring-inset ring-bone/10 [-webkit-backdrop-filter:none] [backdrop-filter:none]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <h3 className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.035em] [font-variation-settings:'wght'_800]">{name}</h3>
            {tier.featured ? (
              <span className="shrink-0 rounded-full bg-aqua-glow px-3 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.06em] text-ink sm:px-3.5 sm:tracking-[0.08em]">
                {p.popular}
              </span>
            ) : null}
          </div>
          <p className="mt-3 min-h-[3em] text-pretty text-base font-medium leading-relaxed text-bone/80">{tier.tagline[locale]}</p>

          {/* Price: the monthly amount rolls in (Odometer); the build fee is a line, never a number. */}
          <div className="mt-6 border-t border-bone/[0.14] pt-5 [container-type:inline-size]">
            <p className="sr-only">{spokenPrice(tier, locale)}</p>
            <div aria-hidden="true">
              <p className="h-5 text-[0.9375rem] font-semibold leading-5 text-ash" style={{ opacity: price.from ? 1 : 0 }}>
                {p.price.from}
              </p>
              <p className="mt-1 flex items-baseline gap-x-2 whitespace-nowrap">
                <Odometer
                  value={price.amount}
                  still={still}
                  prefix="$"
                  className="font-display font-black tracking-[-0.05em] [font-size:clamp(2.5rem,calc((100cqi_-_8rem)/2.6),4.5rem)] [font-variation-settings:'wght'_900]"
                  glyphClass={tier.featured ? "bg-gradient-to-b from-bone-50 to-aqua-glow bg-clip-text text-transparent" : "text-bone-50"}
                />
                <span className="text-[1.125rem] font-bold text-bone/80">{p.price.perMonth}</span>
              </p>
              {tier.featured ? (
                <p className="mt-2 text-sm font-bold text-aqua-glow">
                  {locale === "es" ? `~$${approxPerDay(price.amount)} al día` : `~$${approxPerDay(price.amount)}/day`}
                </p>
              ) : null}
            </div>
            <p className="mt-3 text-sm leading-snug">
              <span className="block font-semibold text-aqua-glow">{BUILD_FEE.line[locale]}</span>
              <span className="mt-1 block font-medium text-bone/75">{fill(p.price.monthlyTerm, tokens)}</span>
              <span className="mt-2 block min-h-[2.75em] text-pretty text-sm font-semibold leading-snug text-bone-50">
                {tier.closer ? tier.closer[locale] : ""}
              </span>
            </p>
          </div>

          <div className="mt-6 grid gap-2.5">
            <MagneticButton
              href="#enquiry-form"
              onClick={(e: MouseEvent<HTMLElement>) => {
                e.preventDefault();
                onPick(tier);
              }}
              className="btn-aqua w-full justify-center !whitespace-normal px-4 text-center text-base leading-snug"
            >
              {tier.cta ? tier.cta[locale] : fill(p.choose, { plan: name })}
              <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.75} />
            </MagneticButton>
            <a
              href={STRIPE_PAY[tier.id]}
              className="btn-line-dark w-full justify-center !whitespace-normal px-4 text-center text-base leading-snug"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${locale === "es" ? "¿Ya aprobó su vista previa? Pagar ahora →" : "Already approved your preview? Pay Now →"} ${name}`}
            >
              {locale === "es" ? "¿Ya aprobó su vista previa? Pagar ahora →" : "Already approved your preview? Pay Now →"}
            </a>
          </div>

          <p className="mt-7 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-aqua">{tier.inherits ? tier.inherits[locale] : p.includes}</p>

          <motion.ul
            className="mt-4 grid gap-3"
            variants={listVariants}
            custom={delay + 0.35}
            initial="hidden"
            whileInView="shown"
            viewport={{ once: true, margin: "-10%" }}
          >
            {tier.features.map((f) => (
              <motion.li key={f.en} variants={itemVariants} className="flex items-start gap-3 text-[0.9375rem] font-medium leading-snug">
                <Tick soon={f.soon} excluded={f.excluded} />
                <span className={f.soon || f.excluded ? "text-ash" : "text-bone"}>
                  {f.lead ? (
                    <>
                      <strong>{f.lead[locale]}:</strong> {f[locale]}
                    </>
                  ) : (
                    f[locale]
                  )}
                  {f.soon ? (
                    <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-bone/20 px-2 py-px align-[1px] text-[0.6875rem] font-medium text-ash">
                      {p.soon}
                    </span>
                  ) : null}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </TiltCard>
      </div>
    </li>
  );
}

/**
 * Pricing: three packages, then the enquiry form. Picking a package carries it
 * down to the form (a chip morphs in above the fields and the "What do you
 * need?" box is pre-filled), so there is one way to get in touch, not four.
 */
export function PricingSection() {
  const { t, locale } = useLanguage();
  const { finale } = useScene();
  const reduce = useReducedMotionSafe();
  const p = t.pricing;
  const [plan, setPlan] = useState<Tier | null>(null);
  /**
   * A plan built in the plan builder: its written summary goes into the form instead of the
   * one-liner. Kept with its language, so a language switch falls back to the one-liner.
   */
  const [built, setBuilt] = useState<{ text: string; locale: typeof locale } | undefined>();
  const [builderPlan, setBuilderPlan] = useState<Tier["id"]>("local");
  const [addons, setAddons] = useState<AddonId[]>([]);
  const [once, setOnce] = useState<OnceId[]>([]);
  const [retention, setRetention] = useState<RetentionId>("rebooking");
  const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(p.emailSubject)}&body=${encodeURIComponent(p.emailBody)}`;
  const phone = siteConfig.contactPhone;

  const pick = (tier: Tier) => {
    setPlan(tier);
    setBuilt(undefined);
    setBuilderPlan(tier.id);
    goToForm();
  };

  return (
    <section
      id="pricing"
      ref={finale.ref}
      aria-labelledby="pricing-title"
      data-theme="dark"
      className="relative isolate z-10 overflow-clip py-24 text-bone lg:py-32"
    >
      <AmbientField variant={0} />

      <div className="frame relative">
        <SectionHeader index={p.index} eyebrow={p.eyebrow} title={p.title} body={p.body} headingId="pricing-title" />

        {PROMISES.length ? (
          <ul className="mt-10 grid gap-3 sm:gap-4 md:mt-12 lg:grid-cols-3">
            {PROMISES.map((item, i) => {
              const Icon = PROMISE_ICON[item.icon];
              return (
                <motion.li
                  key={item.icon}
                  className="h-full"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.7, ease: EASE_EDITORIAL, delay: 0.05 + i * 0.08 }}
                >
                  <div className="flex h-full items-start gap-3.5 rounded-glass-lg bg-[linear-gradient(120deg,rgb(var(--aqua)/0.2),rgb(var(--aqua-glow)/0.06)_65%,transparent)] p-5 ring-1 ring-inset ring-aqua/30 max-sm:px-4 max-sm:py-4 sm:p-6">
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl sm:h-12 sm:w-12 sm:rounded-2xl bg-aqua text-ink shadow-[0_10px_24px_-10px_rgb(var(--aqua)/0.9)]">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.25} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[1.25rem] font-black leading-tight tracking-[-0.025em] text-bone-50 [font-variation-settings:'wght'_900] sm:text-[1.375rem]">
                        {item.title[locale]}
                      </p>
                      <p className="mt-1 text-pretty text-[0.875rem] font-medium leading-snug text-bone/80 sm:mt-1.5 sm:text-[0.9375rem] sm:leading-relaxed">{item.detail[locale]}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        ) : null}

        <PriceAnchor />

        <div data-pricing-board>
        <ol className="mt-8 grid items-stretch gap-6 md:mt-10 lg:grid-cols-3 lg:gap-5 xl:gap-7">
          {TIERS.map((tier) => (
            <PriceCard key={tier.id} tier={tier} onPick={pick} />
          ))}
        </ol>
        </div>

        {/* Build your plan: the same builder as the English page, in a navy panel of its own. */}
        <div className="gx b-host mt-16 lg:mt-24">
          <div className="pricing-x dark b-panel">
            <PlanBuilder
              locale={locale}
              plan={builderPlan}
              onPlan={setBuilderPlan}
              addons={addons}
              onAddons={setAddons}
              once={once}
              onOnce={setOnce}
              retention={retention}
              onRetention={setRetention}
              href="#enquiry-form"
              onSend={(tier, summary, e) => {
                e.preventDefault();
                setPlan(tier);
                setBuilt({ text: summary, locale });
                goToForm();
              }}
            />
          </div>
        </div>

        {/* Under the packages: why the build fee is quoted, not printed. */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-10 max-w-3xl rounded-glass-lg bg-[linear-gradient(120deg,rgb(var(--aqua)/0.16),rgb(var(--aqua-glow)/0.05)_65%,transparent)] p-5 ring-1 ring-inset ring-aqua/30 sm:p-7">
            <p className="font-display text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-bone-50 sm:text-[1.375rem]">{BUILD_FEE.title[locale]}</p>
            <p className="mt-2 text-pretty text-[0.9375rem] leading-relaxed text-bone/80">{BUILD_FEE.body[locale]}</p>
          </div>
        </Reveal>

        {/* Referral rewards: the same card as the English page, on its navy panel. */}
        <div className="gx b-host mt-10">
          <div className="pricing-x dark b-panel ref-panel">
            <ReferralBand locale={locale} />
          </div>
        </div>

        {/* Start: what happens next + the form. */}
        <div className="mt-20 grid grid-cols-12 gap-x-4 gap-y-10 lg:mt-28 lg:gap-x-10">
          <Reveal className="col-span-12 lg:col-span-5">
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.08] tracking-[-0.03em] text-balance">{p.nextTitle}</h3>
            <ol className="mt-6 grid gap-2.5">
              {p.next.map((step, i) => (
                <li key={step} className="glass-dark glass-flat flex min-h-[64px] items-center gap-4 rounded-glass-sm px-4 py-3 ring-1 ring-inset ring-bone/10">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-aqua text-[0.8125rem] font-bold tabular text-ink shadow-[0_6px_14px_-6px_rgb(var(--aqua)/0.7)]">
                    0{i + 1}
                  </span>
                  <span className="text-pretty text-base font-semibold leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-7" delay={0.1}>
            <div className="glass-dark glass-solid relative rounded-glass-lg p-5 text-bone [-webkit-backdrop-filter:none] [backdrop-filter:none] sm:p-8 xl:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow text-ash">{p.formLabel}</p>
                {/* The picked plan rides down from its card: pops in, and swaps in place on a re-pick. */}
                <AnimatePresence mode="popLayout" initial={false}>
                  {plan ? (
                    <motion.span
                      key={plan.id}
                      layout
                      className="inline-flex items-center gap-2 rounded-full bg-aqua px-3 py-1 text-[0.8125rem] font-medium text-ink"
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.9 }}
                      transition={SPRING_SNAPPY}
                    >
                      {fill(p.selected, { plan: plan.name[locale] })}
                    </motion.span>
                  ) : null}
                </AnimatePresence>
              </div>

              <EnquiryForm prefill={plan ? (built?.locale === locale ? built.text : fill(p.prefill, { plan: plan.name[locale] })) : undefined} />

              <div className="mt-7 flex flex-col gap-2.5 border-t border-bone/[0.14] pt-6 text-[0.9375rem]">
                <a href={mailto} className="link-quiet break-all">
                  <Mail aria-hidden="true" size={15} strokeWidth={1.75} className="shrink-0" />
                  {siteConfig.contactEmail}
                </a>
                {phone ? (
                  <a href={`tel:${phone.e164}`} className="link-quiet">
                    <Phone aria-hidden="true" size={15} strokeWidth={1.75} className="shrink-0" />
                    {fill(p.phoneCta, { phone: phone.display })}
                  </a>
                ) : null}
              </div>

              <p className="mt-8 flex items-start gap-3 border-t border-bone/[0.14] pt-6 text-sm leading-relaxed text-ash">
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-aqua/[0.078] text-aqua ring-1 ring-inset ring-bone/[0.14]">
                  <ShieldCheck size={16} strokeWidth={1.75} />
                </span>
                <span className="pt-1">{p.noFormNote}</span>
              </p>
            </div>
          </Reveal>
        </div>

        <PricingFaq />
      </div>
    </section>
  );
}
