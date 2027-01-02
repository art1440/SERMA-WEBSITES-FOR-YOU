import { Check, Minus } from "lucide-react";
import Link from "next/link";
import { PRICING_PAGE as P } from "@/content/site/pages";
import { SOLUTIONS } from "@/content/site/solutions";
import { BUILD_FEE, TIERS, usd, type Tier } from "@/data/pricing";
import { NAV, UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { breadcrumbList } from "@/lib/site/jsonld";
import { to } from "@/lib/site/routes";
import { Faq } from "../Faq";
import { Finale } from "../Finale";
import { Pilot } from "../home/Plans";
import { JsonLd } from "../JsonLd";
import { PlanBuilder } from "../PlanBuilder";
import { PlanPicker } from "../PlanPicker";
import { PageHead } from "./parts";

const ORDER: Tier["id"][] = ["foundation", "local", "partner"];
const has = (plan: Tier["id"], from: string) => ORDER.indexOf(plan) >= ORDER.indexOf(from as Tier["id"]);

function Matrix({ locale }: { locale: Locale }) {
  const m = P.matrix;
  const rows = [
    ...SOLUTIONS.map((s) => ({ key: s.slug, name: <Link href={to(locale, `/solutions/${s.slug}`)}>{s.name[locale]}</Link>, from: s.plan as string })),
    ...m.extra.map((e) => ({ key: e.name.en, name: e.name[locale], from: e.from })),
  ];
  return (
    <div className="matrix-box" role="region" aria-label={m.title[locale]} tabIndex={0}>
      <table className="matrix">
        <thead>
          <tr>
            <th scope="col">{m.system[locale]}</th>
            {ORDER.map((id) => {
              const t = TIERS.find((x) => x.id === id)!;
              return (
                <th key={id} scope="col">
                  {t.name[locale]}
                  <span className="num">
                    {usd(t.price.amount)}
                    {UI.mo[locale]}
                  </span>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              <th scope="row">{r.name}</th>
              {ORDER.map((id) => (
                <td key={id}>
                  {has(id, r.from) ? <Check aria-hidden="true" size={22} strokeWidth={2} /> : <Minus aria-hidden="true" size={18} strokeWidth={1.5} />}
                  <span className="sr">{has(id, r.from) ? m.yes[locale] : m.no[locale]}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PricingPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.pricing[locale], path: "/pricing" },
        ])}
      />
      <PageHead title={P.title[locale]} lead={P.lead[locale]} />
      <section className="wrap sec-b">
        <h2 className="sr">{P.metaTitle[locale]}</h2>
        <Pilot locale={locale} />
        <PlanPicker locale={locale} />
        <div className="fee">
          <h2 className="h3">{BUILD_FEE.title[locale]}</h2>
          <p className="muted">{BUILD_FEE.body[locale]}</p>
        </div>
      </section>
      <section className="sec sec-panel">
        <div className="wrap">
          <h2 className="d2 mb" data-reveal="rise">
            {P.matrix.title[locale]}
          </h2>
          <Matrix locale={locale} />
        </div>
      </section>
      <PlanBuilder locale={locale} />
      <section className="refer on-cobalt">
        <div className="wrap cta-in">
          <div>
            <h2 className="d2">{P.referral.title[locale]}</h2>
            <p className="lead">{P.referral.body[locale]}</p>
          </div>
          <p className="row">
            <Link href={to(locale, "/contact?offer=referral")} className="btn btn-white btn-lg">
              {P.referral.cta[locale]}
            </Link>
          </p>
        </div>
      </section>
      <section className="sec sec-panel">
        <div className="wrap">
          <Faq items={P.faq} locale={locale} />
        </div>
      </section>
      <Finale locale={locale} />
    </>
  );
}
