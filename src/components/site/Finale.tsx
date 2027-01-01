import { HOME } from "@/content/site/home";
import { PICTURES } from "@/content/site/pictures";
import type { Locale } from "@/i18n/types";
import { EnquiryForm } from "./EnquiryForm";
import { Picture } from "./Picture";

/** Closing section: the corner shop at dusk, and the form that starts everything. */
export function Finale({ locale }: { locale: Locale }) {
  const c = HOME.finale;
  return (
    <section className="finale on-ink" id="enquire" aria-labelledby="finale-title">
      <Picture pic={PICTURES.dusk} locale={locale} sizes="100vw" className="finale-bg" decorative />
      <div className="wrap finale-grid">
        <div className="finale-text">
          <h2 id="finale-title" className="d2" data-reveal="rise">
            {c.title[locale]}
          </h2>
          <p className="lead">{c.lead[locale]}</p>
        </div>
        <div className="finale-form">
          <EnquiryForm locale={locale} />
        </div>
      </div>
    </section>
  );
}
