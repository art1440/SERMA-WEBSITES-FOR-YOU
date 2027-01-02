import Link from "next/link";
import { SOLUTIONS_PAGE as P } from "@/content/site/pages";
import { SOLUTIONS } from "@/content/site/solutions";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { CtaBand } from "../CtaBand";
import { SystemIcon } from "../icons";
import { JsonLd } from "../JsonLd";
import { NAV } from "@/content/site/common";
import { breadcrumbList } from "@/lib/site/jsonld";
import { PageHead, planNote } from "./parts";

export function SolutionsPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: NAV.solutions.label[locale], path: "/solutions" },
        ])}
      />
      <PageHead title={P.title[locale]} lead={P.lead[locale]} />
      <section className="wrap sys-sec">
        <ol className="sys">
          {SOLUTIONS.map((s, i) => (
            <li key={s.slug} data-reveal="" style={{ "--i": i % 3 } as React.CSSProperties}>
              <Link href={to(locale, `/solutions/${s.slug}`)}>
                <SystemIcon slug={s.slug} size={30} />
                <h2 className="d3">{s.name[locale]}</h2>
                <p>{s.lead[locale]}</p>
                <span className="sys-plan">{planNote(s, locale)}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
