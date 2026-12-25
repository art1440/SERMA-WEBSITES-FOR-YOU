import type { Metadata } from "next";
import { GalleryPreview } from "@/components/preview/GalleryPreview";
import { BASE_PATH } from "@/lib/asset";
import { dictionaries } from "@/i18n/dictionary";

const TITLE = dictionaries.es.meta.title;
const DESCRIPTION =
  "Sitios web, citas automáticas, reseñas en Google y seguimiento de clientes para traerle más llamadas y clientes frecuentes — todo funcionando en automático.";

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
    title: "Usted maneja su negocio. Nosotros manejamos sus sistemas.",
    description:
      "Sitios web, citas automáticas, reseñas en Google y seguimiento de clientes para traerle más llamadas y clientes frecuentes — todo funcionando en automático.",
    url: `${BASE_PATH}/es/`,
    locale: "es_US",
    alternateLocale: ["en_US"],
    // Same picture as the English page. One file, at /opengraph-image, so the share URL stays stable.
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SERMA — Usted maneja su negocio. Nosotros manejamos sus sistemas." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Usted maneja su negocio. Nosotros manejamos sus sistemas.",
    description: "Sitios web, citas automáticas, reseñas en Google y seguimiento de clientes — todo funcionando en automático.",
  },
};

/** Spanish home: the same gallery as `/`, with Spanish copy from the first HTML. */
export default function SpanishHomePage() {
  return <GalleryPreview />;
}
