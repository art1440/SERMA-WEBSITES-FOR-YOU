import { HOME } from "@/content/site/home";
import type { Locale } from "@/i18n/types";

/** The case in four sentences. Each word lights up as it reaches reading height (see home.css). */
export function Statement({ locale }: { locale: Locale }) {
  const words = HOME.statement[locale].split(" ");
  // The last sentence is Serma's answer, so it lands in cobalt.
  const last = words.lastIndexOf("Serma");
  return (
    <section className="say sec">
      <div className="wrap">
        <p className="say-text" style={{ "--n": words.length } as React.CSSProperties}>
          {words.map((w, i) => (
            <span key={i} className={i >= last ? "say-w is-us" : "say-w"} style={{ "--i": i } as React.CSSProperties}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
