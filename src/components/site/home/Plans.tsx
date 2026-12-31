import { Check } from "lucide-react";
import Link from "next/link";
import { UI } from "@/content/site/common";
import { HOME } from "@/content/site/home";
import { PRICING_PAGE as P } from "@/content/site/pages";
import { SOLUTIONS } from "@/content/site/solutions";
import { BUILD_FEE, STRIPE_PAY, TIERS, approxPerDay, usd, type Tier } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";

const ORDER: Tier["id"][] = ["foundation", "local", "partner"];

/** Systems a plan adds on top of the one before it, from the same list the menus use. */
const added = (id: Tier["id"]) => SOLUTIONS.filter((s) => s.plan === id);

/** The three plans as one ruled table. Prices come from data/pricing. */
export function PlanTable({ locale, pay, goal }: { locale: Locale; pay?: boolean; goal?: Tier["id"] }) {
  return (
    <div className="plans">
      {ORDER.map((id, n) => {
        const t = TIERS.find((x) => x.id === id)!;
        const extra = P.matrix.extra.filter((e) => e.from === id);
        const before = n ? TIERS.find((x) => x.id === ORDER[n - 1])! : null;
        return (
          <article key={id} className={`plan${goal === id ? " is-goal" : ""}`}>
            <h3 className="h3">{t.name[locale]}</h3>
            <p className="plan-price num">
              {usd(t.price.amount)}
              <span>{UI.mo[locale]}</span>
            </p>
            <p className="small muted">{P.perDay[locale](approxPerDay(t.price.amount))}</p>
            <p className="plan-for">{t.bestFor[locale]}</p>
            <ul>
              {before ? (
                <li className="plan-prev">
                  {locale === "es" ? `Todo lo de ${before.name.es}, y además` : `Everything in ${before.name.en}, plus`}
                </li>
              ) : null}
              {added(id).map((s) => (
                <li key={s.slug}>
                  <Check aria-hidden="true" size={18} strokeWidth={2} />
                  <Link href={to(locale, `/solutions/${s.slug}`)}>{s.name[locale]}</Link>
                </li>
              ))}
              {extra.map((e) => (
                <li key={e.name.en}>
                  <Check aria-hidden="true" size={18} strokeWidth={2} />
                  <span>{e.name[locale]}</span>
                </li>
              ))}
            </ul>
            <div className="plan-act">
              <Link href={to(locale, `/contact?plan=${id}`)} className={`btn ${id === "partner" ? "btn-solid" : "btn-line"}`}>
                {UI.preview[locale]}
              </Link>
              {pay ? (
                <a href={STRIPE_PAY[id]} target="_blank" rel="noopener noreferrer" className="plan-pay">
                  {P.pay[locale]}
                </a>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

/** The $149 first month: the one offer on the site, stated once and in full. */
export function Pilot({ locale }: { locale: Locale }) {
  const c = P.pilot;
  return (
    <div className="pilot on-cobalt" id="pilot">
      <div>
        <h3 className="d3">{c.title[locale]}</h3>
        <p>{c.body[locale]}</p>
      </div>
      <ul>
        {c.checks.map((x) => (
          <li key={x.en}>
            <Check aria-hidden="true" size={18} strokeWidth={2} />
            {x[locale]}
          </li>
        ))}
      </ul>
      <Link href={to(locale, "/contact?offer=pilot")} className="btn btn-white">
        {c.cta[locale]}
      </Link>
    </div>
  );
}

export function Plans({ locale }: { locale: Locale }) {
  return (
    <section className="sec plans-sec" id="pricing" aria-labelledby="plans-title">
      <div className="wrap">
        <div className="sec-head split">
          <h2 id="plans-title" className="d2" data-reveal="rise">
            {HOME.plans.title[locale]}
          </h2>
          <p className="muted">
            {BUILD_FEE.body[locale]}
          </p>
        </div>
        <Pilot locale={locale} />
        <PlanTable locale={locale} />
        <p className="plans-more">
          <Link className="link" href={to(locale, "/pricing#build")}>
            {HOME.plans.build[locale]}
          </Link>
        </p>
      </div>
    </section>
  );
}
