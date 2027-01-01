import { asset } from "@/lib/asset";
import type { L10n } from "@/i18n/types";
import type { DemoCard, DemoId, DemoImage } from "./types";

export type { DemoCard, DemoContent, DemoId, DemoImage } from "./types";

/**
 * Gallery-facing records for the demo websites at /work/<niche>/.
 * Every business here is fictional; the domains are pitch ideas, not real sites.
 */

const RECORDS: Record<DemoId, Omit<DemoCard, "id" | "href" | "shots">> = {
  barbershop: {
    business: "Ironside Barber Co.",
    pitchDomain: "ironsidebarber.com",
    tag: { en: "Barbershop", es: "Barbería" },
    accent: "#C9A45C",
  },
  salon: {
    business: "Maison Lumière",
    pitchDomain: "maisonlumiere.com",
    tag: { en: "Hair salon", es: "Salón de belleza" },
    accent: "#7D1F23",
  },
  beauty: {
    business: "Velvet Room",
    pitchDomain: "velvetroomstudio.com",
    tag: { en: "Beauty studio", es: "Estudio de belleza" },
    accent: "#EFCDB4",
  },
  restaurant: {
    business: "Ember & Oak",
    pitchDomain: "emberandoak.com",
    tag: { en: "Restaurant", es: "Restaurante" },
    accent: "#FF6A2B",
  },
  contractor: {
    business: "Trueframe Builders",
    pitchDomain: "trueframebuilders.com",
    tag: { en: "Contractor", es: "Contratista" },
    accent: "#F1571F",
  },
  service: {
    business: "Brightline Home",
    pitchDomain: "brightlinehome.com",
    tag: { en: "Home services", es: "Servicios del hogar" },
    accent: "#FFC34D",
  },
  foodtruck: {
    business: "El Jefe Taco Truck",
    pitchDomain: "eljefetacotruck.com",
    tag: { en: "Food truck", es: "Camión de comida" },
    accent: "#F4628F",
  },
  auto: {
    business: "Northgate Auto Repair",
    pitchDomain: "northgateautorepair.com",
    tag: { en: "Auto shop", es: "Taller mecánico" },
    accent: "#CF1F1A",
  },
};

const ORDER: DemoId[] = ["barbershop", "foodtruck", "auto", "restaurant", "contractor", "service", "salon", "beauty"];

/** The captures in use (npm run capture:work -- --version v<next>). Also names the link-preview pictures. */
export const SHOT_VERSION = "v5";

/** Pixel height of each full shot (all are 1280 wide), read from the files. Re-read after a re-capture. */
const SHOT_HEIGHT: Record<DemoId, Record<"en" | "es", number>> = {
  barbershop: { en: 5551, es: 5748 },
  foodtruck: { en: 6585, es: 6852 },
  auto: { en: 5957, es: 5982 },
  restaurant: { en: 7495, es: 7615 },
  contractor: { en: 5995, es: 6033 },
  service: { en: 4807, es: 4902 },
  salon: { en: 6082, es: 6055 },
  beauty: { en: 5794, es: 5945 },
};

/** Pixel height of each phone shot (all are 780 wide: 390 CSS px at 2×), read from the files. */
const MOBILE_HEIGHT: Record<DemoId, Record<"en" | "es", number>> = {
  barbershop: { en: 12716, es: 13414 },
  foodtruck: { en: 16742, es: 16962 },
  auto: { en: 13046, es: 13300 },
  restaurant: { en: 17304, es: 17864 },
  contractor: { en: 12904, es: 13100 },
  service: { en: 10496, es: 10958 },
  salon: { en: 12366, es: 12696 },
  beauty: { en: 11166, es: 11784 },
};

const shot = (id: DemoId, locale: "en" | "es") => ({
  full: asset(`/media/work/${id}/shot-${locale}-${SHOT_VERSION}.webp`),
  small: asset(`/media/work/${id}/shot-${locale}-${SHOT_VERSION}-640.webp`),
  width: 1280,
  height: SHOT_HEIGHT[id][locale],
  mobile: {
    src: asset(`/media/work/${id}/shot-${locale}-mobile-${SHOT_VERSION}.jpg`),
    width: 780,
    height: MOBILE_HEIGHT[id][locale],
  },
});

export const DEMOS: DemoCard[] = ORDER.map((id) => ({
  id,
  ...RECORDS[id],
  href: `/work/${id}/`,
  shots: { en: shot(id, "en"), es: shot(id, "es") },
}));

/**
 * A full-width hero photo: like demoImage, plus the 2560 px file written by
 * `scripts/import-photo.py ... --hero`. `width` / `height` are the 1600 px file's pixels.
 */
export function heroImage(id: DemoId, name: string, alt: L10n, width: number, height: number): DemoImage {
  return { ...demoImage(id, name, alt, width, height), large: asset(`/media/work/${id}/${name}-v1-2560.webp`) };
}

export function demoImage(id: DemoId, name: string, alt: L10n, width: number, height: number): DemoImage {
  return {
    src: asset(`/media/work/${id}/${name}-v1.webp`),
    small: asset(`/media/work/${id}/${name}-v1-640.webp`),
    alt,
    width,
    height,
  };
}
