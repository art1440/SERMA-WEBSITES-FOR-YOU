import Link from "next/link";
import { HOME } from "@/content/site/home";
import { PICTURES } from "@/content/site/pictures";
import type { Locale } from "@/i18n/types";
import { to } from "@/lib/site/routes";
import { Logo } from "../Logo";
import { Picture } from "../Picture";

/** Opening time: the shop's own steel shutter rolls up over the street as you scroll. */
export function Shutter({ locale }: { locale: Locale }) {
  return (
    <div className="shut">
      <Picture pic={PICTURES.street} locale={locale} sizes="100vw" className="shut-pic" />
      <div className="shut-door" aria-hidden="true">
        <Logo />
      </div>
    </div>
  );
}

export function AboutTeaser({ locale }: { locale: Locale }) {
  const c = HOME.about;
  return (
    <section className="about-t on-ink" aria-labelledby="about-title">
      <Shutter locale={locale} />
      <div className="wrap about-t-text">
        <h2 id="about-title" className="d2">
          {c.title[locale]}
        </h2>
        <div>
          <p className="lead">{c.body[locale]}</p>
          <Link className="btn btn-line" href={to(locale, "/about")}>
            {c.link[locale]}
          </Link>
        </div>
      </div>
    </section>
  );
}
