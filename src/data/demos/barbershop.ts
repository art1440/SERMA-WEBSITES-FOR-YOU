import type { L10n } from "@/i18n/types";
import { demoImage, type DemoContent, type DemoImage } from "./index";

/**
 * Ironside Barber Co. (fictional). Every user-facing string on /work/barbershop/
 * lives here, in English and in formal ("usted") Spanish. Prices in USD.
 *
 * Photos: original generated pictures of fictional people and a fictional shop; clippers is from Unsplash.
 */

export type BarberService = { id: string; name: L10n; detail: L10n; minutes: number; price: number };
export type Cut = { service: string; name: L10n; ask: L10n; image: DemoImage };
export type Barber = { name: string; role: L10n; bio: L10n; slots: string[] };

export type BarberContent = DemoContent & {
  nav: { cuts: L10n; prices: L10n; barbers: L10n; visit: L10n; book: L10n; home: L10n; primary: L10n };
  hero: { lines: [L10n, L10n]; intro: L10n; cta: L10n; prices: L10n; image: DemoImage; lights: L10n };
  cuts: { title: L10n; lead: L10n; book: L10n; items: Cut[] };
  services: { title: L10n; lead: L10n; items: BarberService[]; minutes: L10n; note: L10n };
  chair: { title: L10n; steps: { title: L10n; body: L10n }[]; images: [DemoImage, DemoImage] };
  barbers: { title: L10n; lead: L10n; items: Barber[]; at: L10n };
  reviewsTitle: L10n;
  visit: { title: L10n; body: L10n; cta: L10n; call: L10n; closed: L10n; image: DemoImage };
  footer: { tagline: L10n; credit: L10n };
};

const img = (name: string, en: string, es: string, w: number, h: number) => demoImage("barbershop", name, { en, es }, w, h);

export const barbershop: BarberContent = {
  id: "barbershop",
  business: "Ironside Barber Co.",
  phone: "(555) 555-0142",
  address: "1408 Calder Ave",
  hours: [
    { days: { en: "Tue to Fri", es: "Mar. a vie." }, time: { en: "9am – 7pm", es: "9:00 – 19:00" } },
    { days: { en: "Saturday", es: "Sábado" }, time: { en: "8am – 4pm", es: "8:00 – 16:00" } },
  ],
  nav: {
    cuts: { en: "Cuts", es: "Cortes" },
    prices: { en: "Prices", es: "Precios" },
    barbers: { en: "Barbers", es: "Barberos" },
    visit: { en: "Visit", es: "Visítenos" },
    book: { en: "Book a chair", es: "Reserve su silla" },
    home: { en: "Ironside Barber Co., top of page", es: "Ironside Barber Co., inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    lines: [
      { en: "Sharp cuts.", es: "Cortes precisos." },
      { en: "No waiting.", es: "Sin esperas." },
    ],
    intro: {
      en: "Book your time, sit down when you arrive, and walk out with the cut you came in for.",
      es: "Reserve su hora, siéntese al llegar y salga con el corte que vino a buscar.",
    },
    cta: { en: "Book a chair", es: "Reserve su silla" },
    prices: { en: "See prices", es: "Ver precios" },
    lights: { en: "Shop lights", es: "Luces del local" },
    image: img(
      "shop",
      "Inside the shop: a row of black leather and chrome barber chairs facing mirrors edged in warm light, a walnut counter, a long leather bench and the name Ironside painted on the wall.",
      "El interior del local: una fila de sillones de barbero de cuero negro y cromo frente a espejos con luz cálida, un mostrador de nogal, un banco largo de cuero y el nombre Ironside pintado en la pared.",
      1600,
      1600,
    ),
  },
  cuts: {
    title: { en: "Point at your cut", es: "Señale su corte" },
    lead: {
      en: "No need to explain a fade. Pick the photo, book it, and your barber knows before you sit down.",
      es: "No tiene que explicar un degradado. Elija la foto, reserve y su barbero ya lo sabe antes de que se siente.",
    },
    book: { en: "Book this cut", es: "Reservar este corte" },
    items: [
      {
        service: "low-taper",
        name: { en: "Taper fade", es: "Taper fade" },
        ask: { en: "Skin only at the sideburn and the neck. Everything else stays full.", es: "A piel solo en la patilla y la nuca. El resto queda con volumen." },
        image: img(
          "cut-taper",
          "Side view of a taper fade: skin at the sideburn and the neckline, full dark curls everywhere else.",
          "Perfil de un taper fade: a piel en la patilla y la nuca, con rizos oscuros y abundantes en el resto.",
          1200,
          1500,
        ),
      },
      {
        service: "skin-fade",
        name: { en: "Mid fade", es: "Degradado medio" },
        ask: { en: "Skin at the ear, blended up to the temple, waves on top.", es: "A piel en la oreja, difuminado hasta la sien, con ondas arriba." },
        image: img(
          "cut-mid",
          "Side view of a mid fade with brushed waves on top, a squared hairline and a short beard.",
          "Perfil de un degradado medio con ondas marcadas arriba, línea frontal recta y barba corta.",
          1200,
          1500,
        ),
      },
      {
        service: "low-taper",
        name: { en: "Low drop fade", es: "Degradado bajo" },
        ask: { en: "Curves down behind the ear and keeps the weight at the back.", es: "Baja en curva detrás de la oreja y conserva el volumen atrás." },
        image: img(
          "cut-drop",
          "Back three-quarter view of a low drop fade curving down behind the ear, with thick textured hair above it.",
          "Vista trasera de un degradado bajo que baja en curva detrás de la oreja, con pelo abundante y texturizado arriba.",
          1200,
          1500,
        ),
      },
      {
        service: "cut-beard",
        name: { en: "High fade", es: "Degradado alto" },
        ask: { en: "Tight sides, short on top. The price includes the beard.", es: "Lados cortos y poco largo arriba. El precio incluye la barba." },
        image: img(
          "cut-high",
          "Side view of a high fade with a short textured top and a beard lined up along the cheek.",
          "Perfil de un degradado alto con el pelo corto y texturizado arriba y la barba perfilada en la mejilla.",
          1200,
          1500,
        ),
      },
    ],
  },
  services: {
    title: { en: "The price board", es: "Los precios" },
    lead: {
      en: "One price on the wall, the same price at the register. Tap a line to book it.",
      es: "El precio de la pared es el que paga en caja. Toque una línea para reservar.",
    },
    minutes: { en: "min", es: "min" },
    items: [
      {
        id: "classic",
        name: { en: "Classic cut", es: "Corte clásico" },
        detail: { en: "Scissor and clipper, washed and styled.", es: "Tijera y máquina, lavado y peinado." },
        minutes: 40,
        price: 35,
      },
      {
        id: "skin-fade",
        name: { en: "Skin fade", es: "Degradado a piel" },
        detail: { en: "Taken down to the skin and blended by hand.", es: "Rebajado hasta la piel y difuminado a mano." },
        minutes: 45,
        price: 40,
      },
      {
        id: "low-taper",
        name: { en: "Taper or low fade", es: "Taper o degradado bajo" },
        detail: { en: "Short at the neckline, full everywhere else.", es: "Corto en la nuca, con volumen en el resto." },
        minutes: 40,
        price: 38,
      },
      {
        id: "beard",
        name: { en: "Beard line-up", es: "Perfilado de barba" },
        detail: { en: "Shaped to your jaw, edged with a razor, finished with oil.", es: "Según su mandíbula, definida con navaja y terminada con aceite." },
        minutes: 20,
        price: 25,
      },
      {
        id: "shave",
        name: { en: "Hot-towel shave", es: "Afeitado con toalla caliente" },
        detail: { en: "Two hot towels, a straight razor, a cold towel to close.", es: "Dos toallas calientes, navaja recta y una toalla fría para cerrar." },
        minutes: 40,
        price: 45,
      },
      {
        id: "cut-beard",
        name: { en: "Cut and beard", es: "Corte y barba" },
        detail: { en: "Any cut plus a beard line-up, in one appointment.", es: "Cualquier corte más el perfilado de barba, en una sola cita." },
        minutes: 60,
        price: 60,
      },
    ],
    note: {
      en: "Card or cash. Running late? Call and we hold the chair ten minutes.",
      es: "Tarjeta o efectivo. ¿Se le hizo tarde? Llame y le guardamos el sillón diez minutos.",
    },
  },
  chair: {
    title: { en: "What happens in the chair", es: "Lo que pasa en el sillón" },
    steps: [
      {
        title: { en: "The mirror", es: "El espejo" },
        body: { en: "Length, line, and how you wear it on a Monday. Nothing is cut before that.", es: "Largo, línea y cómo lo lleva un lunes. Antes de eso no se corta nada." },
      },
      {
        title: { en: "The clipper", es: "La máquina" },
        body: { en: "Blended by hand and checked in two mirrors. You see the back before you stand up.", es: "Difuminado a mano y revisado con dos espejos. Usted ve la nuca antes de levantarse." },
      },
      {
        title: { en: "The razor", es: "La navaja" },
        body: { en: "Hot lather, a fresh blade on the neckline, and a cold towel to close.", es: "Espuma caliente, una hoja nueva en la nuca y una toalla fría para cerrar." },
      },
    ],
    images: [
      img(
        "fade",
        "A barber's tattooed hands taking a gold clipper up the back of a client's head, blending a skin fade.",
        "Las manos tatuadas de un barbero pasan una máquina dorada por la nuca de un cliente, difuminando un degradado a piel.",
        896,
        1120,
      ),
      img(
        "razor",
        "Close-up of a straight razor with a brass handle edging a client's beard along the cheek, under warm lamps.",
        "Primer plano de una navaja recta con mango de latón perfilando la barba de un cliente en la mejilla, bajo luces cálidas.",
        896,
        1120,
      ),
    ],
  },
  barbers: {
    title: { en: "Next open chairs", es: "Próximas sillas libres" },
    lead: { en: "Same price whoever cuts. Pick a time and it is yours.", es: "El precio es el mismo con cualquiera. Elija una hora y es suya." },
    at: { en: "at", es: "a las" },
    items: [
      {
        name: "Sal",
        role: { en: "Classic cuts and shaves", es: "Cortes clásicos y afeitados" },
        bio: { en: "Opened the shop in 2011. Still takes the 8am chair on Saturdays.", es: "Abrió el local en 2011. Sigue atendiendo el sillón de las 8:00 los sábados." },
        slots: ["9:00", "1:00", "4:00"],
      },
      {
        name: "Dre",
        role: { en: "Beards and line-ups", es: "Barbas y perfilados" },
        bio: { en: "Shapes the beard to your jaw, not the trend.", es: "Da forma a la barba según su mandíbula, no según la moda." },
        slots: ["10:00", "2:30"],
      },
      {
        name: "Mateo",
        role: { en: "Skin fades", es: "Degradados a piel" },
        bio: { en: "Quiet in the chair, exact at the neckline.", es: "Callado en el sillón, exacto en la nuca." },
        slots: ["11:00", "1:00", "5:30"],
      },
    ],
  },
  reviewsTitle: { en: "From the regulars", es: "Lo que dicen los de siempre" },
  reviews: [
    {
      quote: {
        en: "Booked for 8:40, in the chair at 8:40. Best fade I have had in this city, and I have tried most of them.",
        es: "Reservé para las 8:40 y a las 8:40 ya estaba en el sillón. El mejor degradado que me han hecho en esta ciudad, y he probado casi todas las barberías.",
      },
      name: "Marcus T.",
    },
    {
      quote: {
        en: "Dre spent twenty minutes on my beard and asked more questions than my last three barbers combined. It shows.",
        es: "Dre dedicó veinte minutos a mi barba e hizo más preguntas que mis últimos tres barberos juntos. Se nota.",
      },
      name: "Luis R.",
    },
    {
      quote: {
        en: "I bring my son in every month. They are patient with him, and nobody tries to sell either of us anything.",
        es: "Traigo a mi hijo todos los meses. Tienen paciencia con él y nadie intenta vendernos nada a ninguno de los dos.",
      },
      name: "Daniel K.",
    },
  ],
  visit: {
    title: { en: "Skip the wait.", es: "Olvídese de la espera." },
    body: { en: "Pick your barber and your time. The towel will be hot when you walk in.", es: "Elija barbero y hora. La toalla estará caliente cuando llegue." },
    cta: { en: "Book a chair", es: "Reserve su silla" },
    call: { en: "Or call", es: "O llame al" },
    closed: { en: "Closed Sunday and Monday", es: "Cerrado domingo y lunes" },
    image: img(
      "clippers",
      "Rows of hair clippers and brass and black guide combs laid out on a wooden counter.",
      "Hileras de máquinas de cortar el pelo y peines guía dorados y negros sobre un mostrador de madera.",
      1200,
      1200,
    ),
  },
  footer: {
    tagline: { en: "Cuts, fades and shaves since 2011.", es: "Cortes, degradados y afeitados desde 2011." },
    credit: { en: "Demo design by Serma", es: "Diseño de demostración por Serma" },
  },
};
