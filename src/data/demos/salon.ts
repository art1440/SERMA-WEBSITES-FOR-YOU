import type { L10n } from "@/i18n/types";
import { demoImage, type DemoImage } from "./index";

/**
 * Maison Lumière (fictional colour studio). Every user-facing string on /work/salon/ lives here,
 * in English and in formal ("usted") Spanish. Prices in USD. Photos are AI-generated (see README).
 */

/** One head of hair photographed in six colours: `bg` floods the page, `ink` is the text on it. */
export type SalonShade = { id: string; name: L10n; bg: string; ink: string; note: L10n; how: L10n; service: string; image: DemoImage };
/** `amount` in USD; `from` prefixes "from"; no amount means priced at the consultation. */
export type SalonService = { name: L10n; detail: L10n; time: L10n; amount?: number; from?: boolean };

const shade = (id: string, en: string, es: string) =>
  demoImage("salon", `shade-${id}`, { en: `A woman seen from behind, long loose waves in ${en}`, es: `Una mujer de espaldas, con ondas largas y sueltas en ${es}` }, 1440, 1800);

export const salon = {
  id: "salon" as const,
  business: "Maison Lumière",
  phone: "(555) 555-0137",
  address: "22 Rue Lane, Suite 3",
  hours: [
    { days: { en: "Tuesday, Wednesday", es: "Martes y miércoles" }, time: { en: "10am – 6pm", es: "10:00 – 18:00" } },
    { days: { en: "Thursday, Friday", es: "Jueves y viernes" }, time: { en: "10am – 8pm", es: "10:00 – 20:00" } },
    { days: { en: "Saturday", es: "Sábado" }, time: { en: "9am – 5pm", es: "9:00 – 17:00" } },
  ],
  nav: {
    menu: { en: "Prices", es: "Precios" },
    studio: { en: "The studio", es: "El salón" },
    visit: { en: "Visit", es: "Visítenos" },
    book: { en: "Book", es: "Reservar" },
    home: { en: "Maison Lumière, top of page", es: "Maison Lumière, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    title: { en: "Try it on first.", es: "Pruébeselo antes." },
    label: { en: "House shades", es: "Tonos de la casa" },
    cta: { en: "Book this shade", es: "Reservar este tono" },
    shades: [
      { id: "honey", name: { en: "Honey", es: "Miel" }, bg: "#dfa75f", ink: "#2b1a08", note: { en: "Warm gold painted through brown.", es: "Oro cálido pintado sobre castaño." }, how: { en: "Balayage, from $220", es: "Balayage, desde $220" }, service: "Balayage", image: shade("honey", "honey blonde", "rubio miel") },
      { id: "copper", name: { en: "Copper", es: "Cobre" }, bg: "#b24a1c", ink: "#fff3e8", note: { en: "Loud, and it knows it.", es: "Intenso, y lo sabe." }, how: { en: "Balayage, from $220", es: "Balayage, desde $220" }, service: "Balayage", image: shade("copper", "bright copper", "cobre intenso") },
      { id: "rose", name: { en: "Rose gold", es: "Oro rosa" }, bg: "#e8aca6", ink: "#3b1519", note: { en: "A gloss over pale blonde. Gone in eight weeks.", es: "Un brillo sobre rubio claro. Dura ocho semanas." }, how: { en: "Gloss, $65", es: "Baño de brillo, $65" }, service: "Gloss", image: shade("rose", "rose gold", "oro rosa") },
      { id: "espresso", name: { en: "Espresso", es: "Espresso" }, bg: "#36201a", ink: "#f8e9dc", note: { en: "One shade, mirror shine, almost no upkeep.", es: "Un solo tono, brillo de espejo, casi sin mantenimiento." }, how: { en: "Gloss, $65", es: "Baño de brillo, $65" }, service: "Gloss", image: shade("espresso", "deep espresso brown", "castaño espresso profundo") },
      { id: "ash", name: { en: "Ash", es: "Ceniza" }, bg: "#b9b9b6", ink: "#1f2022", note: { en: "Cool enough to cancel the brass.", es: "Frío, para borrar el amarillo." }, how: { en: "Balayage, from $220", es: "Balayage, desde $220" }, service: "Balayage", image: shade("ash", "cool ash blonde", "rubio ceniza frío") },
      { id: "plum", name: { en: "Plum", es: "Ciruela" }, bg: "#571f3d", ink: "#fbe6ef", note: { en: "Brown indoors. Purple in the sun.", es: "Castaño en casa. Morado al sol." }, how: { en: "Gloss, $65", es: "Baño de brillo, $65" }, service: "Gloss", image: shade("plum", "dark plum", "ciruela oscuro") },
    ] as SalonShade[],
  },
  services: {
    title: { en: "What it costs", es: "Cuánto cuesta" },
    note: { en: "A wash and a blow-dry are in every price.", es: "Todos los precios incluyen lavado y secado." },
    from: { en: "from", es: "desde" },
    consult: { en: "By consult", es: "Previa consulta" },
    items: [
      { name: { en: "Cut & style", es: "Corte y peinado" }, detail: { en: "Cut dry, finished wet.", es: "Corte en seco, acabado en mojado." }, time: { en: "60 min", es: "60 min" }, amount: 85 },
      { name: { en: "Balayage", es: "Balayage" }, detail: { en: "Painted by hand, so it grows out soft.", es: "Pintado a mano, para que crezca suave." }, time: { en: "3 to 4 hours", es: "3 a 4 horas" }, amount: 220, from: true },
      { name: { en: "Gloss", es: "Baño de brillo" }, detail: { en: "Tone and shine between visits.", es: "Tono y brillo entre visitas." }, time: { en: "45 min", es: "45 min" }, amount: 65 },
      { name: { en: "Colour correction", es: "Corrección de color" }, detail: { en: "Box dye, banding, brass. No lectures.", es: "Tinte casero, franjas, amarillos. Sin regaños." }, time: { en: "Half or full day", es: "Medio día o día completo" } },
      { name: { en: "Bridal", es: "Novias" }, detail: { en: "A trial a month ahead, then the day.", es: "Una prueba un mes antes y luego el gran día." }, time: { en: "Trial and day", es: "Prueba y día" }, amount: 180, from: true },
    ] as SalonService[],
  },
  formula: {
    title: { en: "We write your colour down.", es: "Anotamos su color." },
    body: { en: "Every bowl gets a card with your name on it. Come back in six weeks or in two years and it is the same colour.", es: "Cada mezcla lleva una tarjeta con su nombre. Vuelva en seis semanas o en dos años y será el mismo color." },
    image: demoImage("salon", "painting", { en: "Gloved hands paint lightener onto a section of brown hair over a clear board", es: "Manos con guantes pintan decolorante sobre un mechón castaño apoyado en una paleta transparente" }, 1200, 1500),
  },
  looksLabel: { en: "Two recent cuts", es: "Dos cortes recientes" },
  looks: [
    { image: demoImage("salon", "look-bob", { en: "A woman in her sixties in profile, eyes closed, with a sleek silver bob", es: "Una mujer de unos sesenta años de perfil, con los ojos cerrados y una melena corta plateada" }, 1200, 1500), line: { en: "Silver, left alone. Just a very good cut.", es: "Plateado, sin tocar. Solo un muy buen corte." } },
    { image: demoImage("salon", "look-curls", { en: "A rounded crop of tight auburn curls seen from behind", es: "Un corte redondo de rizos cerrados color caoba, visto de espaldas" }, 1200, 1500), line: { en: "Curls are cut dry, one at a time.", es: "Los rizos se cortan en seco, uno por uno." } },
  ],
  studio: {
    title: { en: "Three chairs. One of them is yours.", es: "Tres sillones. Uno es el suyo." },
    body: { en: "Camille, Inès and Margaux take one client at a time and stay with you to the end.", es: "Camille, Inès y Margaux atienden a una persona a la vez y se quedan con usted hasta el final." },
    image: demoImage("salon", "studio-rue", { en: "A bare plaster room with three red leather chairs, tall mirrors and sun on a herringbone floor", es: "Un salón de yeso desnudo con tres sillones de cuero rojo, espejos altos y sol sobre el parqué" }, 1600, 900),
  },
  reviews: [
    { quote: { en: "Three salons tried to fix my box dye. Inès did it in two visits.", es: "Tres salones intentaron arreglar mi tinte casero. Inès lo logró en dos visitas." }, name: "Hannah W." },
    { quote: { en: "My gloss looks the same every six weeks.", es: "Mi baño de brillo queda igual cada seis semanas." }, name: "Priya S." },
    { quote: { en: "Not one pin moved until midnight.", es: "No se movió ni una horquilla hasta medianoche." }, name: "Sofía M." },
  ],
  reviewsTitle: { en: "What clients say", es: "Lo que dicen las clientas" },
  visit: {
    title: { en: "Fifteen minutes, free.", es: "Quince minutos, gratis." },
    body: { en: "Sit with the person who will do your hair. We test a strand and give you a price before anything is mixed.", es: "Siéntese con quien le hará el color. Probamos un mechón y le damos el precio antes de mezclar nada." },
    cta: { en: "Book a consultation", es: "Reserve una consulta" },
    closed: { en: "Closed Sunday and Monday. Up one flight, above the florist.", es: "Cerrado domingo y lunes. Un piso arriba, sobre la floristería." },
  },
  footer: {
    tagline: { en: "Hair colour, by hand.", es: "Color de cabello, a mano." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo de Serma" },
  },
};
