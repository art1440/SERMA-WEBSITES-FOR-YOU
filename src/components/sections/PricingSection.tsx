"use client";

import { AnimatePresence, motion, useInView, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Mail, MapPin, Phone, ShieldCheck, Timer } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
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
import { BUILD_SAVING, EVERY_PLAN, PROMISES, TIERS, priceTokens, usd, type Tier } from "@/data/pricing";
import { BuildFeePanel } from "./BuildFeePanel";
import { PriceAnchor } from "./PriceAnchor";
import { fill } from "@/i18n/types";
import { EASE_EDITORIAL, SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion";
import { goToForm } from "@/lib/scroll";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { EnquiryForm } from "./EnquiryForm";
import { PricingFaq } from "./PricingFaq";

const PROMISE_ICON = { shield: ShieldCheck, clock: Timer, map: MapPin } as const;

/**
 * Cards run Growth → Business → Starter (most complete first, in the DOM too, so reading and tab
 * order match what people see). Growth lands first, then the others a beat later.
 */
const ORDER: Tier["id"][] = ["growth", "business", "starter"];
const CARD_DELAY: Record<Tier["id"], number> = { growth: 0, business: 0.06, starter: 0.12 };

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

/** A check mark that draws itself in as its row arrives; `off` is a quiet cross for what a plan doesn't include. */
function Tick({ off }: { off?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-px grid h-[1.375rem] w-[1.375rem] shrink-0 place-items-center rounded-full ${
        off ? "bg-transparent text-ash ring-[1.5px] ring-inset ring-bone/25" : "bg-aqua text-ink shadow-[0_4px_10px_-3px_rgb(var(--aqua)/0.6)]"
      }`}
    >
      <svg viewBox="0 0 24 24" className={off ? "h-3 w-3" : "h-3.5 w-3.5"} fill="none" stroke="currentColor" strokeWidth={off ? 3 : 3.5} strokeLinecap="round" strokeLinejoin="round">
        <motion.path d={off ? "M7 7l10 10M17 7L7 17" : "M4.5 12.5l5 5L19.5 7"} variants={tickVariants} />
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

function PriceCard({ tier, onPick, onHowPriced }: { tier: Tier; onPick: (tier: Tier) => void; onHowPriced: () => void }) {
  const { t, locale } = useLanguage();
  const { reduce } = useScene();
  const { paused } = useMotionPause();
  const p = t.pricing;
  const delay = CARD_DELAY[tier.id];
  const name = tier.name[locale];
  const still = reduce || paused;
  const tokens = priceTokens();
  // The price digits roll up from zero, once, as the card makes its entrance. Same trigger as
  // TiltCard's fade-in, so the jump to zero happens while the card is still transparent and the
  // real price is never seen before it "counts up" to itself.
  const cardRef = useRef<HTMLLIElement>(null);
  const cardSeen = useInView(cardRef, VIEWPORT_ONCE);

  return (
    <li ref={cardRef} className={`relative ${tier.featured ? "lg:-translate-y-5" : ""}`}>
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
          {/* Wraps: "Crecimiento" + "El más completo" is wider than a phone card. */}
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <h3 className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.035em] [font-variation-settings:'wght'_800]">{name}</h3>
            {tier.badge ? (
              <motion.span
                className="whitespace-nowrap rounded-full bg-aqua-glow px-3.5 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.08em] text-ink"
                initial={{ opacity: 0, scale: 0.6, y: 6 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING_SNAPPY, delay: delay + 0.45 }}
              >
                {tier.badge[locale]}
              </motion.span>
            ) : null}
          </div>
          <p className="mt-3 min-h-[3em] text-pretty text-base font-medium leading-relaxed text-bone/80">{tier.tagline[locale]}</p>

          {/* Price: the monthly price big, the one-time build fee right under it, then the term. */}
          <div className="mt-6 border-t border-bone/[0.14] pt-6 [container-type:inline-size]">
            <p className="flex items-baseline gap-x-2 whitespace-nowrap">
              <span className="sr-only">{fill(p.price.spoken, { price: usd(tier.monthly) })}</span>
              <Odometer
                value={tier.monthly}
                still={still}
                play={cardSeen}
                prefix="$"
                className="font-display font-black tracking-[-0.05em] [font-size:clamp(3rem,calc((100cqi_-_5rem)/2.2),4.5rem)] [font-variation-settings:'wght'_900]"
                glyphClass={tier.featured ? "bg-gradient-to-b from-bone-50 to-aqua-glow bg-clip-text text-transparent" : "text-bone-50"}
              />
              <span aria-hidden="true" className="text-[1.125rem] font-bold text-bone/80">
                {p.price.perMonth}
              </span>
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[0.9375rem] font-semibold leading-snug text-aqua-glow">
              <span>{tier.buildFee === null ? p.price.buildQuoted : fill(p.price.buildFee, { price: usd(tier.buildFee) })}</span>
              {tier.id === "business" && BUILD_SAVING > 0 ? (
                <span className="whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.75rem] font-bold text-live ring-1 ring-inset ring-live/45">
                  {fill(p.price.saving, { amount: usd(BUILD_SAVING) })}
                </span>
              ) : null}
            </p>
            {tier.buildFee === null ? (
              <a
                href="#build-fee"
                onClick={(e) => {
                  e.preventDefault();
                  onHowPriced();
                }}
                className="link-quiet group mt-1.5 text-sm font-semibold text-bone/85"
              >
                {p.price.howPriced}
                <ArrowDown aria-hidden="true" size={14} strokeWidth={2.25} className="transition-transform duration-300 ease-editorial group-hover:translate-y-0.5" />
              </a>
            ) : null}
            <p className="mt-1.5 text-sm font-medium text-bone/75">{fill(p.price.term, tokens)}</p>
          </div>

          <MagneticButton
            href="#enquiry-form"
            onClick={(e: MouseEvent<HTMLElement>) => {
              e.preventDefault();
              onPick(tier);
            }}
            className="btn-aqua mt-6 w-full justify-center text-base"
          >
            {fill(p.choose, { plan: name })}
            <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.75} />
          </MagneticButton>

          <p className="mt-7 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-aqua">{p.includes}</p>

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
                <Tick off={f.off} />
                <span className={f.off ? "text-ash" : "text-bone"}>
                  {f.off ? <span className="sr-only">{p.notIncluded}: </span> : null}
                  {f[locale]}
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
 * "Every plan includes": the basics shown once above the cards, so each card only lists what is
 * different. Ticks rise in a short stagger as the strip scrolls into view (static when still).
 */
function EveryPlan({ still }: { still: boolean }) {
  const { t, locale } = useLanguage();
  return (
    <div className="mt-12 rounded-glass-lg p-5 ring-1 ring-inset ring-aqua/25 sm:p-6 md:mt-16">
      <h3 className="eyebrow text-aqua">{t.pricing.everyPlan}</h3>
      <motion.ul
        className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4"
        variants={listVariants}
        custom={0.1}
        initial={still ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "-10%" }}
      >
        {EVERY_PLAN.map((item) => (
          <motion.li key={item.en} variants={itemVariants} className="flex items-start gap-2.5 text-[0.9375rem] font-semibold leading-snug text-bone">
            <span aria-hidden="true" className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-aqua/15 text-aqua ring-1 ring-inset ring-aqua/40">
              <Check size={12} strokeWidth={3.25} />
            </span>
            {item[locale]}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

/**
 * Pricing: three packages, then the enquiry form. Picking a package carries it
 * down to the form (a chip morphs in above the fields and the "What do you
 * need?" box is pre-filled), so there is one way to get in touch, not four.
 */
export function PricingSection() {
  const { t, locale } = useLanguage();
  const { finale, reduce: sceneReduce } = useScene();
  const { paused } = useMotionPause();
  const reduce = useReducedMotionSafe();
  const still = sceneReduce || paused;
  const p = t.pricing;
  const [plan, setPlan] = useState<Tier | null>(null);
  const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(p.emailSubject)}&body=${encodeURIComponent(p.emailBody)}`;
  const phone = siteConfig.contactPhone;

  const pick = (tier: Tier) => {
    setPlan(tier);
    goToForm();
  };
  // Growth's "How we price it": glide to the build-fee panel under the cards.
  const toBuildFee = () => {
    const panel = document.getElementById("build-fee");
    panel?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <section
      id="pricing"
      ref={finale.ref}
      aria-labelledby="pricing-title"
      data-theme="dark"
      className="relative isolate z-10 overflow-hidden py-24 text-bone lg:py-32"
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

        <EveryPlan still={still} />

        <ol className="mt-12 grid grid-cols-1 items-stretch gap-6 md:mt-16 lg:grid-cols-3 lg:gap-5 xl:gap-7">
          {ORDER.map((id) => {
            const tier = TIERS.find((x) => x.id === id)!;
            return <PriceCard key={tier.id} tier={tier} onPick={pick} onHowPriced={toBuildFee} />;
          })}
        </ol>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-center text-sm leading-relaxed text-ash">{p.footnote}</p>
        </Reveal>

        {/* How the Growth build fee is set: the answer to "quoted for your site". */}
        <BuildFeePanel still={still} onQuote={() => pick(TIERS.find((x) => x.id === "growth")!)} />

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

              <EnquiryForm prefill={plan ? fill(p.prefill, { plan: plan.name[locale] }) : undefined} />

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
