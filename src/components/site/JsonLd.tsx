import { jsonLdScript } from "@/lib/site/jsonld";

/** One JSON-LD block. `<` is escaped so text can never close the script element. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />;
}
