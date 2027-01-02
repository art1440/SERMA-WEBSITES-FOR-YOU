import type { Faq as Item } from "@/content/site/types";
import { UI } from "@/content/site/common";
import type { Locale } from "@/i18n/types";
import { faqPage } from "@/lib/site/jsonld";
import { JsonLd } from "./JsonLd";

/** Question list. Native <details>, so it works without scripts and the browser can search inside it. */
export function Faq({ items, locale, title }: { items: Item[]; locale: Locale; title?: string }) {
  return (
    <div className="faq-split">
      <JsonLd data={faqPage(locale, items)} />
      <h2 className="d2">{title ?? UI.questions[locale]}</h2>
      <div className="faq">
        {items.map((f) => (
          <details key={f.q.en}>
            <summary>
              <span>{f.q[locale]}</span>
              <span aria-hidden="true" />
            </summary>
            <p>{f.a[locale]}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
