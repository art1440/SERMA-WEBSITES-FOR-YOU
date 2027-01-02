import { WORK_PAGE as P } from "@/content/site/pages";
import { DEMOS } from "@/data/demos";
import type { Locale } from "@/i18n/types";
import { CtaBand } from "../CtaBand";
import { WorkCard } from "../home/Work";
import { JsonLd } from "../JsonLd";
import { NAV } from "@/content/site/common";
import { breadcrumbList } from "@/lib/site/jsonld";
import { PageHead } from "./parts";

export function WorkPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.work[locale], path: "/work" },
        ])}
      />
      <PageHead title={P.title[locale]} lead={P.lead[locale]} />
      <section className="wrap sec-b">
        <ul className="works">
          {DEMOS.map((d) => (
            <li key={d.id}>
              <WorkCard id={d.id} locale={locale} sizes="(min-width: 900px) 44rem, 92vw" />
            </li>
          ))}
        </ul>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
