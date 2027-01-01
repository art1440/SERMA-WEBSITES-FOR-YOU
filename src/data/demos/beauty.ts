import type { L10n } from "@/i18n/types";
import { demoImage, heroImage } from "./index";

/**
 * Velvet Room (fictional lash, brow and skin studio). Every user-facing string on /work/beauty/
 * lives here, in English and in formal ("usted") Spanish. Prices in USD. Photos are AI-generated
 * (see README).
 */

const eye = (id: string, en: string, es: string) => demoImage("beauty", `eye-${id}`, { en, es }, 1600, 1062);

export type BeautyTreatment = { name: L10n; minutes: number; amount: number; detail: L10n; after: L10n };

export const beauty = {
  id: "beauty" as const,
  business: "Velvet Room",
  phone: "(555) 555-0158",
  address: "9 Willow Court",
  hours: [
    { days: { en: "Tuesday – Thursday", es: "Martes a jueves" }, time: { en: "10am – 7pm", es: "10:00 – 19:00" } },
    { days: { en: "Friday", es: "Viernes" }, time: { en: "10am – 6pm", es: "10:00 – 18:00" } },
    { days: { en: "Saturday", es: "Sábado" }, time: { en: "9am – 4pm", es: "9:00 – 16:00" } },
  ],
  nav: {
    lashes: { en: "Lashes", es: "Pestañas" },
    brows: { en: "Brows", es: "Cejas" },
    prices: { en: "Treatments", es: "Tratamientos" },
    visit: { en: "Visit", es: "Visítenos" },
    book: { en: "Book", es: "Reservar" },
    home: { en: "Velvet Room, top of page", es: "Velvet Room, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    title: { en: "Step behind the curtain.", es: "Pase detrás de la cortina." },
    intro: { en: "Lashes, brows and skin. One person, one room, no phone.", es: "Pestañas, cejas y piel. Una persona, un salón, sin teléfono." },
    cta: { en: "Book an hour", es: "Reserve una hora" },
    curtain: heroImage("beauty", "curtain", { en: "", es: "" }, 1600, 900),
    room: demoImage("beauty", "quiet-room", { en: "A treatment room hung with green velvet, a made-up bed under a small brass lamp", es: "Un salón con cortinas de terciopelo verde y una camilla vestida bajo una lámpara de latón" }, 1600, 900),
  },
  lashes: {
    title: { en: "How much lash?", es: "¿Cuánta pestaña?" },
    label: { en: "Lash set", es: "Juego de pestañas" },
    cta: { en: "Book this set", es: "Reservar este juego" },
    levels: [
      { id: "bare", name: { en: "Yours", es: "Las suyas" }, say: { en: "Nothing on. Some people only come for the facial.", es: "Sin nada. Hay quien viene solo por el facial." }, price: null, image: eye("bare", "A closed eye with short natural lashes", "Un ojo cerrado con pestañas cortas naturales") },
      { id: "classic", name: { en: "Classic", es: "Clásicas" }, say: { en: "One extension on each lash. Like mascara you never put on.", es: "Una extensión por pestaña. Como un rímel que nunca se puso." }, price: 160, image: eye("classic", "The same eye with a longer, curled classic lash set", "El mismo ojo con extensiones clásicas más largas y curvadas") },
      { id: "volume", name: { en: "Soft volume", es: "Volumen suave" }, say: { en: "Small fans, four to a lash. Full, and still light enough to forget.", es: "Abanicos de cuatro por pestaña. Densas, y tan ligeras que se olvidan." }, price: 160, image: eye("volume", "The same eye with a full, dark volume lash set", "El mismo ojo con un juego de volumen denso y oscuro") },
    ],
  },
  brows: {
    title: { en: "Brows that stay where you put them.", es: "Cejas que se quedan donde las deja." },
    body: { en: "Lifted, tinted to your hair and tidied by hand. They hold for six to eight weeks.", es: "Levantadas, teñidas a juego con su cabello y perfiladas a mano. Duran de seis a ocho semanas." },
    before: demoImage("beauty", "brow-before", { en: "A sparse, flat natural eyebrow above a green eye", es: "Una ceja natural, plana y poco poblada sobre un ojo verde" }, 1600, 1067),
    after: demoImage("beauty", "brow-after", { en: "The same eyebrow brushed up, fuller and tinted", es: "La misma ceja peinada hacia arriba, más poblada y teñida" }, 1600, 1067),
    labels: { before: { en: "Walked in", es: "Al llegar" }, after: { en: "45 minutes later", es: "45 minutos después" } },
    sliderName: { en: "Compare the brow before and after", es: "Comparar la ceja antes y después" },
    valueText: { en: "{n}% after", es: "{n}% después" },
    hint: { en: "Drag across the brow", es: "Arrastre sobre la ceja" },
  },
  face: {
    title: { en: "Sixty minutes. Nobody asks you anything.", es: "Sesenta minutos. Nadie le pregunta nada." },
    body: { en: "A double cleanse, an enzyme peel and a slow massage along the jaw. No shelf of products waiting at the till.", es: "Doble limpieza, peeling enzimático y un masaje lento por la mandíbula. Sin una estantería de productos esperando en la caja." },
    image: demoImage("beauty", "face", { en: "A woman with a white headband, eyes closed, as two hands rest along her jaw", es: "Una mujer con cinta blanca y ojos cerrados mientras dos manos descansan en su mandíbula" }, 1200, 1500),
  },
  treatments: {
    title: { en: "Three things, done slowly", es: "Tres cosas, sin prisa" },
    minutes: { en: "minutes", es: "minutos" },
    items: [
      { name: { en: "Lash extensions", es: "Extensiones de pestañas" }, minutes: 120, amount: 160, detail: { en: "Classic or soft volume, mapped to your eye.", es: "Clásicas o de volumen suave, a la medida de su ojo." }, after: { en: "Keep them dry for a day.", es: "No las moje durante un día." } },
      { name: { en: "Brow lamination", es: "Laminado de cejas" }, minutes: 45, amount: 70, detail: { en: "Lifted, tinted and tidied by hand.", es: "Levantadas, teñidas y perfiladas a mano." }, after: { en: "No steam or makeup on them until tomorrow.", es: "Sin vapor ni maquillaje hasta mañana." } },
      { name: { en: "Signature facial", es: "Facial de la casa" }, minutes: 60, amount: 95, detail: { en: "Adjusted to how your skin is that day.", es: "Según cómo esté su piel ese día." }, after: { en: "Skip retinol for two days.", es: "Evite el retinol dos días." } },
    ] as BeautyTreatment[],
    patch: { en: "First time? We do a patch test two days before, and it is free.", es: "¿Primera vez? Hacemos una prueba de sensibilidad dos días antes, sin costo." },
    tray: demoImage("beauty", "tray", { en: "Fine tweezers, a lash strip on a jade stone and a black brush on green velvet", es: "Pinzas finas, una tira de pestañas sobre jade y un cepillo negro en terciopelo verde" }, 1600, 1067),
  },
  reviewsTitle: { en: "What clients say", es: "Lo que dicen las clientas" },
  reviews: [
    { quote: { en: "I fell asleep during my lashes and woke up looking like I’d had eight hours.", es: "Me dormí durante las pestañas y desperté como si hubiera descansado ocho horas." }, name: "Maya R." },
    { quote: { en: "They talked me out of tinting too dark. My brows finally look like mine.", es: "Me convencieron de no teñir demasiado oscuro. Por fin mis cejas parecen mías." }, name: "Daniela C." },
    { quote: { en: "An hour of real quiet.", es: "Una hora de verdadera calma." }, name: "Jordan T." },
  ],
  visit: {
    title: { en: "We’ll keep it closed for you.", es: "La tendremos cerrada para usted." },
    cta: { en: "Book an hour", es: "Reserve una hora" },
    body: { en: "The green door just past the bakery. Closed Sunday and Monday. Move or cancel free until the day before.", es: "La puerta verde justo después de la panadería. Cerrado domingo y lunes. Cambie o cancele gratis hasta el día anterior." },
  },
  footer: {
    tagline: { en: "Lashes, brows and skin.", es: "Pestañas, cejas y piel." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo de Serma" },
  },
};
