import Link from "next/link";
import { WHY_PAGE as P } from "@/content/site/pages";
import { HOME } from "@/content/site/home";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { CtaBand } from "../CtaBand";
import { Compare } from "../home/Compare";
import { JsonLd } from "../JsonLd";
import { NAV } from "@/content/site/common";
import { breadcrumbList } from "@/lib/site/jsonld";
import { PageHead } from "./parts";

export function WhyPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.why.label[locale], path: "/why-serma" },
        ])}
      />
      <PageHead title={P.title[locale]} lead={P.lead[locale]} />
      <section className="wrap sec-b">
        <ul className="reasons">
          {P.reasons.map((r) => (
            <li key={r.title.en} data-reveal="">
              <h2 className="d3">{r.title[locale]}</h2>
              <p>{r.body[locale]}</p>
            </li>
          ))}
        </ul>
      </section>
      <Compare locale={locale} link={false} />
      <section className="sec">
        <div className="wrap">
          <h2 className="d2 mb" data-reveal="rise">
            {P.process.title[locale]}
          </h2>
          <ol className="steps steps-4">
            {P.process.steps.map((x, i) => (
              <li key={x.title.en} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
                <span className="steps-n num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="h3">{x.title[locale]}</h3>
                <p className="muted">{x.body[locale]}</p>
              </li>
            ))}
          </ol>
          <p className="row mt">
            <Link className="link" href={to(locale, "/work")}>
              {HOME.work.all[locale]}
            </Link>
            <Link className="link" href={to(locale, "/about")}>
              {HOME.about.link[locale]}
            </Link>
          </p>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
