import type { L10n } from "@/i18n/types";
import { demoImage, heroImage, type DemoContent, type DemoImage } from "./index";

/**
 * Northgate Auto Repair (fictional). Every user-facing string on /work/auto/ lives here, in English and in
 * formal ("usted") Spanish. Prices in USD. Every photo was generated for this page.
 */

export type Verdict = "fix" | "watch" | "good";
/** `x` / `y` are where the part sits in the hero photo, in percent. */
export type Finding = { id: string; x: number; y: number; verdict: Verdict; name: L10n; detail: L10n; see?: L10n; price?: number; image: DemoImage };

const img = (name: string, en: string, es: string, w: number, h: number) => demoImage("auto", name, { en, es }, w, h);

export const auto = {
  id: "auto",
  business: "Northgate Auto Repair",
  phone: "(555) 555-0119",
  address: "2210 Northgate Blvd",
  hours: [
    { days: { en: "Mon to Fri", es: "Lun. a vie." }, time: { en: "7am – 6pm", es: "7:00 – 18:00" } },
    { days: { en: "Saturday", es: "Sábado" }, time: { en: "8am – 2pm", es: "8:00 – 14:00" } },
  ],
  nav: {
    report: { en: "Your report", es: "Su informe" },
    prices: { en: "Prices", es: "Precios" },
    shop: { en: "The shop", es: "El taller" },
    visit: { en: "Hours", es: "Horario" },
    book: { en: "Book a time", es: "Pedir hora" },
    home: { en: "Northgate Auto Repair, top of page", es: "Northgate Auto Repair, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    title: { en: "Nothing gets fixed until you say so.", es: "No reparamos nada sin su permiso." },
    intro: {
      en: "We photograph what we find and text you the price. You approve it from wherever you are.",
      es: "Fotografiamos lo que encontramos y le enviamos el precio. Usted lo aprueba desde donde esté.",
    },
    cta: { en: "Book a time", es: "Pedir hora" },
    call: { en: "Call the shop", es: "Llamar al taller" },
    parts: { en: "What we checked on this car", es: "Lo que revisamos en este auto" },
    whole: { en: "Whole car", es: "Auto completo" },
    image: heroImage(
      "auto",
      "car",
      { en: "A gray sedan on the lift with its hood up and the front wheel off, the brake showing", es: "Un sedán gris en el elevador con el cofre abierto y sin la rueda delantera, con el freno a la vista" },
      1600,
      900,
    ),
  },
  verdicts: {
    fix: { en: "Fix now", es: "Reparar ya" },
    watch: { en: "Keep an eye on it", es: "Vigilar" },
    good: { en: "Good", es: "Bien" },
  } as Record<Verdict, L10n>,
  findings: [
    {
      id: "battery",
      x: 24.5,
      y: 36.5,
      verdict: "watch",
      name: { en: "Battery", es: "Batería" },
      detail: { en: "It holds 61% of its charge. Fine today, risky on the first cold morning.", es: "Conserva el 61% de su carga. Hoy funciona, pero puede fallar con el primer frío." },
      price: 189,
      image: img("battery", "A battery tester clamped to a dusty car battery", "Un probador conectado a una batería de auto", 1500, 1125),
    },
    {
      id: "brakes",
      x: 22.6,
      y: 62.8,
      verdict: "fix",
      name: { en: "Front brakes", es: "Frenos delanteros" },
      detail: { en: "2 mm of pad left. A new one has 11.", es: "Quedan 2 mm de balata. Una nueva tiene 11." },
      see: { en: "Yours is on the left.", es: "La suya es la de la izquierda." },
      price: 289,
      image: img("pads", "Gloved hands holding a worn brake pad beside a new one", "Manos con guantes sostienen una balata gastada junto a una nueva", 1500, 1125),
    },
    {
      id: "tires",
      x: 75.6,
      y: 63,
      verdict: "good",
      name: { en: "Tires", es: "Llantas" },
      detail: { en: "7/32 of tread all the way around. Nothing to do.", es: "7/32 de dibujo en las cuatro. No hay que hacer nada." },
      image: img("tread", "A gauge measuring the depth of a tire tread", "Un medidor en el dibujo de una llanta", 1500, 1125),
    },
    {
      id: "lights",
      x: 89,
      y: 42,
      verdict: "good",
      name: { en: "Lights", es: "Luces" },
      detail: { en: "Every bulb works, front and back.", es: "Todos los focos funcionan, adelante y atrás." },
      image: img("light", "The rear light of the gray sedan", "La luz trasera del sedán gris", 785, 589),
    },
  ] as Finding[],
  report: {
    title: { en: "You see what we see.", es: "Usted ve lo que vemos." },
    lead: { en: "This is the message you get while the car is on the lift. Go ahead, approve something.", es: "Este es el mensaje que recibe con el auto en el elevador. Adelante, apruebe algo." },
    approve: { en: "Approve", es: "Aprobar" },
    undo: { en: "Undo", es: "Deshacer" },
    stamp: { en: "Approved", es: "Aprobado" },
    none: { en: "Nothing approved, nothing owed.", es: "Nada aprobado, nada que pagar." },
    total: { en: "You approved", es: "Usted aprobó" },
    ready: { en: "Ready today by 4:30", es: "Listo hoy a las 4:30" },
    send: { en: "Send it to the shop", es: "Enviar al taller" },
    sent: { en: "Sent. We start now and text you when it is done.", es: "Enviado. Empezamos ya y le avisamos al terminar." },
  },
  prices: {
    title: { en: "The price, before the wrench.", es: "El precio, antes de la llave." },
    lead: { en: "Parts, labor and tax are in the number. Pick one to book it.", es: "Partes, mano de obra e impuestos incluidos. Elija uno para reservarlo." },
    from: { en: "from", es: "desde" },
    items: [
      { id: "oil", name: { en: "Oil change", es: "Cambio de aceite" }, detail: { en: "Synthetic, filter included, 30 minutes.", es: "Sintético, con filtro, 30 minutos." }, price: 79 },
      { id: "brakes", name: { en: "Brake pads", es: "Balatas" }, detail: { en: "Per axle, rotors measured.", es: "Por eje, con discos medidos." }, price: 289 },
      { id: "battery", name: { en: "Battery", es: "Batería" }, detail: { en: "Installed, old one recycled.", es: "Instalada; reciclamos la vieja." }, price: 189 },
      { id: "tires", name: { en: "Set of tires", es: "Juego de llantas" }, detail: { en: "Four, mounted and balanced.", es: "Cuatro, montadas y balanceadas." }, price: 560, from: true },
      { id: "scan", name: { en: "Check engine light", es: "Luz de check engine" }, detail: { en: "We read it, test it and tell you why.", es: "La leemos, la probamos y le decimos por qué." }, price: 95 },
    ] as { id: string; name: L10n; detail: L10n; price: number; from?: boolean }[],
    image: img("drawer", "A tool drawer with every wrench and socket in its place", "Un cajón de herramientas con cada llave en su lugar", 1500, 1000),
  },
  shop: {
    title: { en: "The one who fixes it is the one who calls you.", es: "Quien lo repara es quien le llama." },
    steps: [
      { title: { en: "Drop it off", es: "Déjelo" }, body: { en: "Leave the keys by 8. Take the loaner if you need to get to work.", es: "Deje las llaves antes de las 8. Llévese el auto de cortesía si tiene que trabajar." } },
      { title: { en: "Get the photos", es: "Reciba las fotos" }, body: { en: "By 10 you have pictures, plain words and a price for each thing.", es: "A las 10 tiene fotos, palabras claras y un precio por cada cosa." } },
      { title: { en: "Say yes or no", es: "Diga sí o no" }, body: { en: "We do what you approve and leave the rest alone.", es: "Hacemos lo que apruebe y lo demás no se toca." } },
      { title: { en: "Drive home", es: "Vuelva a casa" }, body: { en: "Repairs are covered for 24 months or 24,000 miles.", es: "Las reparaciones tienen garantía de 24 meses o 24,000 millas." } },
    ] as { title: L10n; body: L10n }[],
    images: [
      img("mechanic", "A mechanic in gray coveralls working under a car on the lift", "Una mecánica de overol gris trabaja debajo de un auto en el elevador", 1200, 1500),
      img("oil", "Old oil draining from an engine into a pan", "Aceite usado cae del motor a un recipiente", 1500, 1125),
    ] as [DemoImage, DemoImage],
  },
  reviewsTitle: { en: "What drivers say.", es: "Lo que dicen los clientes." } as L10n,
  reviews: [
    {
      quote: { en: "They sent me a picture of my own brake pad. First time I ever believed a mechanic.", es: "Me mandaron una foto de mi propia balata. Es la primera vez que le creo a un mecánico." },
      name: "Renee A.",
    },
    {
      quote: { en: "I said no to two things and nobody argued. They fixed the one that mattered.", es: "Dije que no a dos cosas y nadie insistió. Repararon la que importaba." },
      name: "Oscar V.",
    },
    {
      quote: { en: "Dropped it at 7:30, approved it from a meeting, drove home at five.", es: "Lo dejé a las 7:30, lo aprobé desde una reunión y a las cinco ya iba a casa." },
      name: "Dana K.",
    },
  ],
  visit: {
    title: { en: "Three bays, open at 7.", es: "Tres bahías, abiertas a las 7." },
    cta: { en: "Book a time", es: "Pedir hora" },
    closed: { en: "Closed Sunday", es: "Domingo cerrado" },
    image: img("shop", "A white brick garage at dusk with three lit bays", "Un taller de ladrillo blanco al anochecer con tres bahías iluminadas", 1800, 1012),
  },
  flow: {
    title: { en: "Book a time", es: "Pedir hora" },
    sent: { en: "You're booked", es: "Hora reservada" },
    how: { en: "How do you want to do it?", es: "¿Cómo prefiere hacerlo?" },
    ways: [
      { en: "I'll drop it off", es: "Lo dejo en el taller" },
      { en: "I'll wait there", es: "Espero ahí" },
      { en: "I need the loaner car", es: "Necesito el auto de cortesía" },
    ] as L10n[],
  },
  footer: {
    tagline: { en: "Repairs you can see.", es: "Reparaciones que se ven." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo hecho por Serma" },
  },
} satisfies DemoContent & Record<string, unknown>;
