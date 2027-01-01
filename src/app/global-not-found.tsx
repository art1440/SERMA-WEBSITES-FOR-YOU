import Link from "next/link";
import type { Metadata } from "next";
import { SiteDocument } from "@/components/site/SiteDocument";
import { NAV, UI } from "@/content/site/common";
import { NOT_FOUND as P } from "@/content/site/pages";
import { to } from "@/lib/site/routes";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/pages.css";

export { siteViewport as viewport } from "@/lib/site/meta";
export const metadata: Metadata = { title: `${P.title.en} | Serma`, robots: { index: false } };

/** One file answers every unknown address, so it speaks both languages. */
export default function NotFound() {
  return (
    <SiteDocument locale="en">
      <section className="wrap nf">
        {(["en", "es"] as const).map((l) => {
          const T = l === "en" ? "h1" : "h2";
          return (
            <div key={l} lang={l}>
              <T className="d2">{P.title[l]}</T>
              <p className="lead">{P.body[l]}</p>
              <ul>
                <li><Link className="link" href={to(l, "/solutions")}>{NAV.solutions.label[l]}</Link></li>
                <li><Link className="link" href={to(l, "/pricing")}>{NAV.pricing[l]}</Link></li>
                <li><Link className="link" href={to(l, "/work")}>{NAV.work[l]}</Link></li>
                <li><Link className="link" href={to(l, "/contact")}>{UI.preview[l]}</Link></li>
              </ul>
            </div>
          );
        })}
      </section>
    </SiteDocument>
  );
}
