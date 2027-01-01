import { WORK_PAGE as P } from "@/content/site/pages";
import { DEMOS } from "@/data/demos";
import type { Locale } from "@/i18n/types";
import { CtaBand } from "../CtaBand";
import { WorkCard } from "../home/Work";
import { PageHead } from "./parts";

export function WorkPage({ locale }: { locale: Locale }) {
  return (
    <>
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
