import type { Metadata } from "next";
import { GalleryPreview } from "@/components/preview/GalleryPreview";
import { BASE_PATH } from "@/lib/asset";
import { dictionaries } from "@/i18n/dictionary";

const TITLE = dictionaries.es.meta.title;
const DESCRIPTION =
  "Sitios web y seguimiento para barberías, restaurantes, food trucks, contratistas y otros negocios locales que quieren más clientes, visitas repetidas e ingresos. Véalo primero, y pague solo si le encanta.";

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
    title: "Más clientes, visitas repetidas e ingresos reales",
    description:
      "Su próximo cliente lo está buscando ahora mismo. Hacemos el sitio y el seguimiento que lo lleva a llamarle a usted, y no paga hasta verlo y decir que sí.",
    url: `${BASE_PATH}/es/`,
    locale: "es_US",
    alternateLocale: ["en_US"],
    // Same picture as the English page. One file, at /opengraph-image, so the share URL stays stable.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — Más clientes, visitas repetidas e ingresos reales." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Más clientes, visitas repetidas e ingresos reales",
    description: "Su próximo cliente lo está buscando. Hacemos el sitio y el seguimiento que lo lleva a llamarle. Paga solo si le encanta.",
  },
};

/** Spanish home: the same gallery as `/`, with Spanish copy from the first HTML. */
export default function SpanishHomePage() {
  return <GalleryPreview />;
}
