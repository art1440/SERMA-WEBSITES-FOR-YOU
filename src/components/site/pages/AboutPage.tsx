import { ABOUT_PAGE as P } from "@/content/site/pages";
import type { Locale } from "@/i18n/types";
import { CtaBand } from "../CtaBand";
import { Shutter } from "../home/AboutTeaser";
import { JsonLd } from "../JsonLd";
import { NAV } from "@/content/site/common";
import { siteConfig } from "@/config/site";
import { breadcrumbList } from "@/lib/site/jsonld";
import { PageHead } from "./parts";

export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.about[locale], path: "/about" },
        ])}
      />
      <PageHead
        title={P.title[locale]}
        lead={
          locale === "es"
            ? `Serma atiende negocios locales en ${siteConfig.serviceArea.es}, en español y en inglés.`
            : `Serma serves local businesses in ${siteConfig.serviceArea.en}, in English and Spanish.`
        }
      />
      <Shutter locale={locale} />
      <section className="sec">
        <div className="wrap belief">
          <h2 className="d2" data-reveal="rise">
            {P.belief.title[locale]}
          </h2>
          <div>
            {P.belief.body[locale].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="found on-cobalt">
        <div className="wrap">
          <h2 className="h3">{P.founders.title[locale]}</h2>
          <ul>
            {P.founders.people.map((x) => (
              <li key={x.name} data-reveal="rise">
                <span className="found-name">{x.name}</span>
                <span className="found-role">{x.role[locale]}</span>
              </li>
            ))}
          </ul>
          <p className="lead">{P.founders.body[locale]}</p>
        </div>
      </section>
      <section className="sec sec-panel">
        <div className="wrap">
          <h2 className="d2 mb" data-reveal="rise">
            {P.rules.title[locale]}
          </h2>
          <ul className="reasons">
            {P.rules.items.map((r) => (
              <li key={r.title.en} data-reveal="">
                <h3 className="d3">{r.title[locale]}</h3>
                <p>{r.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sec">
        <div className="wrap goal">
          <h2 className="h3">{P.goal.title[locale]}</h2>
          <p className="d2">{P.goal.body[locale]}</p>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
