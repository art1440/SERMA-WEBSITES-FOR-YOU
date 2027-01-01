import Link from "next/link";
import type { ReactNode } from "react";
import { UI } from "@/content/site/common";
import type { Industry, Solution } from "@/content/site/types";
import { TIERS } from "@/data/pricing";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { Picture } from "../Picture";

/** Opening of an inner page: the headline does the work, one sentence backs it up. */
export function PageHead({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <header className="ph">
      <div className="wrap ph-in">
        <h1 className="d1">
          <span className="hero-line">
            <span>{title}</span>
          </span>
        </h1>
        {lead || children ? (
          <div className="ph-side">
            {lead ? <p className="lead">{lead}</p> : null}
            {children}
          </div>
        ) : null}
      </div>
    </header>
  );
}

/** "Included in every plan" / "Included in Local Growth and up". */
export function planNote(s: Solution, locale: Locale): string {
  if (s.plan === "foundation") return `${UI.includedIn[locale]} ${UI.everyPlan[locale]}`;
  const name = TIERS.find((t) => t.id === s.plan)!.name[locale];
  return s.plan === "partner" ? `${UI.includedIn[locale]} ${name}` : `${UI.includedIn[locale]} ${name} ${UI.andUp[locale]}`;
}

/** Photo links to the trades. */
export function TradeCards({ items, locale }: { items: Industry[]; locale: Locale }) {
  return (
    <ul className={`trades trades-${items.length}`}>
      {items.map((n, i) => (
        <li key={n.slug}>
          <Link href={to(locale, `/who-we-serve/${n.slug}`)}>
            <span className="trade-pic" data-reveal="wipe" style={{ "--i": i } as React.CSSProperties}>
              <Picture pic={n.picture} locale={locale} sizes="(min-width: 900px) 50vw, 92vw" />
            </span>
            <strong>{n.name[locale]}</strong>
            <span>{n.line[locale]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

