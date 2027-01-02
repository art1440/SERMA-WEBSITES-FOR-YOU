import { Check } from "lucide-react";
import Link from "next/link";
import { NAV, UI } from "@/content/site/common";
import { industry } from "@/content/site/industries";
import { SOLUTION_PAGE as P } from "@/content/site/pages";
import { solution } from "@/content/site/solutions";
import { TIERS, usd } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { breadcrumbList, serviceJsonLd } from "@/lib/site/jsonld";
import { demoHref, to } from "@/lib/site/routes";
import { CtaBand } from "../CtaBand";
import { Faq } from "../Faq";
import { SystemIcon } from "../icons";
import { JsonLd } from "../JsonLd";
import { PhoneFrame, PhoneThread } from "../Phone";
import { planNote, TradeCards } from "./parts";

export function SolutionPage({ slug, locale }: { slug: string; locale: Locale }) {
  const s = solution(slug);
  const tier = TIERS.find((t) => t.id === s.plan)!;
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.solutions.label[locale], path: "/solutions" },
          { name: s.name[locale], path: `/solutions/${s.slug}` },
        ])}
      />
      <JsonLd
        data={serviceJsonLd(locale, {
          name: s.name[locale],
          description: s.answer[locale],
          path: `/solutions/${s.slug}`,
          plan: s.plan,
        })}
      />
      <section className="sol">
        <div className="wrap sol-in">
          <div className="sol-text">
            <p className="sol-name">
              <SystemIcon slug={s.slug} size={24} />
              {s.name[locale]}
            </p>
            <h1 className="d1">{s.title[locale]}</h1>
            <p className="lead">{s.answer[locale]}</p>
            <p className="sol-plan">
              {`${planNote(s, locale)}, ${P.from[locale]} `}
              <strong className="num">
                {usd(tier.price.amount)}
                {UI.mo[locale]}
              </strong>
            </p>
            <p className="row">
              <Link href={to(locale, `/contact?plan=${s.plan}`)} className="btn btn-solid btn-lg">
                {UI.preview[locale]}
              </Link>
              <a href={asset(demoHref(locale))} className="link">
                {UI.demo[locale]}
              </a>
            </p>
          </div>
          <div className="sol-stage on-cobalt">
            <PhoneFrame time={s.scene.time} label={`${UI.example[locale]}: ${UI.textMessage[locale]}, ${s.scene.business}`}>
              <PhoneThread scene={s.scene} locale={locale} />
            </PhoneFrame>
            <p className="sol-cap small">{P.exampleNote[locale]}</p>
          </div>
        </div>
      </section>

      <section className="sec sec-panel">
        <div className="wrap">
          <h2 className="d2 mb" data-reveal="rise">
            {P.how[locale]}
          </h2>
          <ol className="steps">
            {s.steps.map((x, i) => (
              <li key={x.title.en} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
                <span className="steps-n num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="h3">{x.title[locale]}</h3>
                <p className="muted">{x.body[locale]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap duty">
          <div>
            <h2 className="d3">{P.we[locale]}</h2>
            <ul className="ticks">
              {s.we.map((w) => (
                <li key={w.en}>
                  <Check aria-hidden="true" size={22} strokeWidth={1.75} />
                  {w[locale]}
                </li>
              ))}
            </ul>
          </div>
          <div className="duty-you on-cobalt">
            <h2 className="h3">{P.you[locale]}</h2>
            <p className="d3">{s.you[locale]}</p>
          </div>
        </div>
      </section>

      <section className="sec-b">
        <div className="wrap">
          <h2 className="d3 mb">{P.fits[locale]}</h2>
          <TradeCards items={s.industries.slice(0, 3).map(industry)} locale={locale} />
        </div>
      </section>

      <section className="sec sec-panel">
        <div className="wrap">
          <Faq items={s.faq} locale={locale} />
          <div className="next">
            <h2 className="h3">{P.next[locale]}</h2>
            <ul>
              {s.next.map((n) => {
                const x = solution(n);
                return (
                  <li key={n}>
                    <Link href={to(locale, `/solutions/${n}`)}>
                      <SystemIcon slug={n} size={24} />
                      <strong>{x.name[locale]}</strong>
                      <span>{x.line[locale]}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} query={`?plan=${s.plan}`} />
    </>
  );
}
