import type { Metadata } from "next";
import { LegacyHome } from "@/components/legacy/LegacyHome";
import { BASE_PATH } from "@/lib/asset";
import { dictionaries } from "@/i18n/dictionary";

const TITLE = dictionaries.es.meta.title;
const DESCRIPTION =
  "Sitios web para barberías, salones, restaurantes y contratistas que convierten búsquedas en llamadas. Lo escribimos y lo construimos por usted, y solo paga después de verlo y decir que sí. Pida su vista previa gratis.";

export const metadata: Metadata = {
  // `absolute` skips the "%s — SermaWebDesign" template: the dictionary title already carries the brand.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: `${BASE_PATH}/es/`,
    languages: {
      en: `${BASE_PATH}/`,
      es: `${BASE_PATH}/es/`,
      "x-default": `${BASE_PATH}/`,
    },
  },
  openGraph: {
    type: "website",
    siteName: "SermaWebDesign",
    title: "Sitios web premium que hacen que su negocio de verdad destaque",
    description:
      "Su próximo cliente lo está buscando ahora mismo. Hacemos el sitio web que lo lleva a llamarle a usted, y no paga hasta verlo y decir que sí.",
    url: `${BASE_PATH}/es/`,
    locale: "es_US",
    alternateLocale: ["en_US"],
    // Same picture as the English page. One file, at /opengraph-image, so the share URL stays stable.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — Premium websites that really make your business stand out." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitios web premium que hacen que su negocio de verdad destaque",
    description: "Su próximo cliente lo está buscando. Hacemos el sitio web que lo lleva a llamarle. Paga solo si le encanta.",
  },
};

/** The previous home page, rendered in Spanish. The gallery redesign at / is English-only for now. */
export default function SpanishHomePage() {
  return <LegacyHome />;
}
