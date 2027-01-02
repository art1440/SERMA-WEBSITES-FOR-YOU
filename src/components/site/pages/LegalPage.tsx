import { Fragment } from "react";
import { siteConfig } from "@/config/site";
import { LEGAL_UI as U } from "@/content/site/pages";
import { PLAN, usd } from "@/data/pricing";
import { legalDocs, type LegalSlug } from "@/i18n/legal";
import { fill, type Locale } from "@/i18n/types";
import { JsonLd } from "../JsonLd";
import { breadcrumbList } from "@/lib/site/jsonld";

/**
 * Sections marked `draft` show a "needs review" notice on Netlify preview and branch deploys (and
 * locally), never on production. Netlify's build CONTEXT reaches the page through next.config.ts.
 */
const SHOW_DRAFTS = process.env.NEXT_PUBLIC_DEPLOY_CONTEXT !== "production";

type Tokens = { entity: string; email: string; law: string; term: string; care: string };

/** Fills the {entity}/{law}/{term}/{care} tokens; the contact {email} becomes a mailto link. */
function LegalText({ text, tokens }: { text: string; tokens: Tokens }) {
  return text.split("{email}").map((part, i) => (
    <Fragment key={i}>
      {i > 0 ? <a href={`mailto:${tokens.email}`}>{tokens.email}</a> : null}
      {fill(part, tokens)}
    </Fragment>
  ));
}

export function LegalPage({ slug, locale }: { slug: LegalSlug; locale: Locale }) {
  const doc = legalDocs[slug][locale];
  const tokens: Tokens = {
    entity: siteConfig.legalEntity,
    email: siteConfig.contactEmail,
    law: siteConfig.governingLaw[locale],
    term: String(PLAN.termMonths),
    care: usd(PLAN.careMonthly),
  };
  const date = new Date(`${doc.updated ?? siteConfig.legalLastUpdated}T00:00:00Z`);
  const updated = new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(date);

  return (
    <article className="wrap legal">
      <JsonLd
        data={breadcrumbList(locale, [
          { name: locale === "es" ? "Inicio" : "Home", path: "/" },
          { name: doc.title, path: `/${slug}` },
        ])}
      />
      <header>
        <h1 className="d2">{doc.title}</h1>
        <p className="small muted">{`${U.updated[locale]}: ${updated}`}</p>
        <p className="lead">
          <LegalText text={doc.intro} tokens={tokens} />
        </p>
        {U.translation[locale] ? <p className="muted">{U.translation[locale]}</p> : null}
      </header>
      <div className="legal-grid">
        <nav aria-labelledby="toc">
          <h2 id="toc" className="h3">
            {U.contents[locale]}
          </h2>
          <ol>
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="legal-body">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2 className="h3">{s.heading}</h2>
              {s.draft && SHOW_DRAFTS ? <p className="legal-draft">{U.review[locale]}</p> : null}
              {s.paragraphs?.map((p, i) => (
                <p key={i}>
                  <LegalText text={p} tokens={tokens} />
                </p>
              ))}
              {s.list ? (
                <ul>
                  {s.list.map((item, i) => (
                    <li key={i}>
                      <LegalText text={item} tokens={tokens} />
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.closing?.map((p, i) => (
                <p key={`c${i}`}>
                  <LegalText text={p} tokens={tokens} />
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
