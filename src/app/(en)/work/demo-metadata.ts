import type { Metadata } from "next";
import { DEMOS, SHOT_VERSION, type DemoId } from "@/data/demos";
import { BASE_PATH } from "@/lib/asset";

/**
 * Demo pages are fictional: never indexed, never followed, canonical to themselves.
 * Each one carries its own link-preview card (public/media/work/<id>/share-<v>.jpg, made by
 * scripts/capture-work.mjs), so a demo link sent by text or WhatsApp shows the site itself.
 * openGraph replaces the root's block as a whole, so everything the preview needs is set here.
 */
export function demoMetadata(id: DemoId): Metadata {
  const demo = DEMOS.find((d) => d.id === id);
  const business = demo?.business ?? id;
  const title = `${business} (demo)`;
  const description = `Tap to explore a live ${demo?.tag.en.toLowerCase() ?? "demo"} website built by SERMA. Want one like it for your business? The preview is free.`;
  const image = {
    url: `${BASE_PATH}/media/work/${id}/share-${SHOT_VERSION}.jpg`,
    width: 1200,
    height: 630,
    alt: `${business}: the opening screen of an example website by SERMA`,
  };
  return {
    title,
    description,
    robots: { index: false, follow: false },
    alternates: { canonical: `${BASE_PATH}/work/${id}/` },
    openGraph: {
      type: "website",
      siteName: "SermaWebDesign",
      title: `${business}, a live demo`,
      description,
      url: `${BASE_PATH}/work/${id}/`,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: `${business}, a live demo`, description, images: [image.url] },
  };
}
