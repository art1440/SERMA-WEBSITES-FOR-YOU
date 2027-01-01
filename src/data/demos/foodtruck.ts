import type { L10n } from "@/i18n/types";
import { asset } from "@/lib/asset";
import { demoImage, type DemoContent, type DemoImage } from "./index";

/**
 * El Jefe Taco Truck (fictional). Every user-facing string on /work/foodtruck/ lives here, in English
 * and in formal ("usted") Spanish. Prices in USD. Every photo was generated for this page; the truck
 * and its wheel are cut out so the truck can drive.
 */

export type Dish = { id: string; name: L10n; detail: L10n; price: number; image: DemoImage };
export type Stop = { day: L10n; short: L10n; place: string; near: L10n; time: L10n };

const img = (name: string, en: string, es: string, w: number, h: number) => demoImage("foodtruck", name, { en, es }, w, h);
const early: L10n = { en: "5pm – 10pm", es: "17:00 – 22:00" };
const late: L10n = { en: "5pm – midnight", es: "17:00 – 24:00" };

export const foodtruck = {
  id: "foodtruck",
  business: "El Jefe Taco Truck",
  phone: "(555) 555-0187",
  address: "Old Mill Market",
  hours: [
    { days: { en: "Tue to Thu", es: "Mar. a jue." }, time: early },
    { days: { en: "Fri to Sat", es: "Vie. a sáb." }, time: late },
  ],
  nav: {
    menu: { en: "Menu", es: "Menú" },
    where: { en: "Find the truck", es: "Dónde estamos" },
    pastor: { en: "The trompo", es: "El trompo" },
    catering: { en: "Catering", es: "Eventos" },
    order: { en: "Order", es: "Pedir" },
    home: { en: "El Jefe Taco Truck, top of page", es: "El Jefe Taco Truck, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    lines: [
      { en: "Tacos from the", es: "Tacos del" },
      { en: "pink truck.", es: "camión rosa." },
    ] as [L10n, L10n],
    intro: {
      en: "Order here, walk up to the window, and your tacos are already in the bag.",
      es: "Pida aquí, acérquese a la ventanilla y sus tacos ya están en la bolsa.",
    },
    cta: { en: "Start an order", es: "Hacer un pedido" },
    find: { en: "Find the truck", es: "Ver dónde estamos" },
    today: { en: "Today", es: "Hoy" },
    next: { en: "Next stop", es: "Próxima parada" },
    alt: {
      en: "A pink taco truck with El Jefe painted on its side, its window open and the cook working inside",
      es: "Un camión de tacos rosa con El Jefe pintado al costado, la ventanilla abierta y el cocinero trabajando",
    },
    truck: { src: asset("/media/work/foodtruck/truck-v1.webp"), mid: asset("/media/work/foodtruck/truck-v1-1200.webp"), small: asset("/media/work/foodtruck/truck-v1-640.webp"), width: 2200, height: 869 },
  },
  menu: {
    title: { en: "Six things, done right.", es: "Seis cosas, bien hechas." },
    lead: { en: "Tap what you want. The ticket adds it up.", es: "Toque lo que quiera. La cuenta se hace sola." },
    add: { en: "Add", es: "Agregar" },
    more: { en: "One more", es: "Uno más" },
    less: { en: "One less", es: "Uno menos" },
    items: [
      {
        id: "pastor",
        name: { en: "Al pastor", es: "Al pastor" },
        detail: { en: "Three tacos off the spit, with pineapple, onion and cilantro.", es: "Tres tacos del trompo, con piña, cebolla y cilantro." },
        price: 12,
        image: img("pastor", "Three al pastor tacos with pineapple on an enamel plate", "Tres tacos al pastor con piña en un plato de peltre", 1100, 1100),
      },
      {
        id: "birria",
        name: { en: "Birria", es: "Birria" },
        detail: { en: "Four crisp cheese tacos and a cup of broth to dip them in.", es: "Cuatro quesabirrias doradas y un vaso de consomé para mojarlas." },
        price: 16,
        image: img("birria", "Crisp birria tacos beside a cup of red broth", "Quesabirrias doradas junto a una taza de consomé rojo", 1100, 1100),
      },
      {
        id: "asada",
        name: { en: "Carne asada", es: "Carne asada" },
        detail: { en: "Three tacos with guacamole, pickled onion and a grilled scallion.", es: "Tres tacos con guacamole, cebolla curtida y cebollita asada." },
        price: 13,
        image: img("asada", "Three carne asada tacos with guacamole and pickled onion", "Tres tacos de carne asada con guacamole y cebolla curtida", 1100, 1100),
      },
      {
        id: "burrito",
        name: { en: "Chicken burrito", es: "Burrito de pollo" },
        detail: { en: "Grilled chicken, black beans, rice, cheese and pico de gallo.", es: "Pollo asado, frijol negro, arroz, queso y pico de gallo." },
        price: 13,
        image: img("burrito", "A chicken burrito cut in half on foil", "Un burrito de pollo partido a la mitad sobre aluminio", 1100, 1100),
      },
      {
        id: "elote",
        name: { en: "Elote", es: "Elote" },
        detail: { en: "Two ears on the grill, crema, cotija, chile and lime.", es: "Dos elotes a la parrilla, crema, cotija, chile y limón." },
        price: 8,
        image: img("elote", "Two grilled ears of corn with cotija and chile", "Dos elotes asados con cotija y chile", 1100, 1100),
      },
      {
        id: "aguas",
        name: { en: "Aguas frescas", es: "Aguas frescas" },
        detail: { en: "Hibiscus or horchata, made this morning.", es: "Jamaica u horchata, hechas esta mañana." },
        price: 5,
        image: img("aguas", "A cup of hibiscus water and a cup of horchata", "Un vaso de agua de jamaica y uno de horchata", 1100, 1100),
      },
    ] as Dish[],
  },
  ticket: {
    title: { en: "Your order", es: "Su pedido" },
    empty: { en: "Nothing yet. The al pastor is a good place to start.", es: "Todavía nada. El al pastor es buen comienzo." },
    total: { en: "Total", es: "Total" },
    send: { en: "Send to the window", es: "Enviar a la ventanilla" },
    ready: { en: "Ready in about 15 minutes. Pay when you pick up.", es: "Listo en unos 15 minutos. Paga al recoger." },
  },
  where: {
    title: { en: "Where the truck is.", es: "Dónde está el camión." },
    lead: { en: "Pick a day. The truck goes there.", es: "Elija un día. El camión va para allá." },
    days: { en: "Days of the week", es: "Días de la semana" },
    here: { en: "Order for this stop", es: "Pedir en esta parada" },
    stops: [
      { day: { en: "Tuesday", es: "Martes" }, short: { en: "Tue", es: "Mar" }, place: "Calder Brewing", near: { en: "In the side lot", es: "En el estacionamiento de al lado" }, time: early },
      { day: { en: "Wednesday", es: "Miércoles" }, short: { en: "Wed", es: "Mié" }, place: "Riverside Park", near: { en: "At the north gate", es: "En la entrada norte" }, time: early },
      { day: { en: "Thursday", es: "Jueves" }, short: { en: "Thu", es: "Jue" }, place: "Fifth & Main", near: { en: "In front of the bank", es: "Frente al banco" }, time: early },
      { day: { en: "Friday", es: "Viernes" }, short: { en: "Fri", es: "Vie" }, place: "Old Mill Market", near: { en: "By the loading dock", es: "Junto al andén de carga" }, time: late },
      { day: { en: "Saturday", es: "Sábado" }, short: { en: "Sat", es: "Sáb" }, place: "Harbor Street", near: { en: "Across from the library", es: "Frente a la biblioteca" }, time: late },
    ] as Stop[],
  },
  pastor: {
    title: { en: "The pork goes on at noon.", es: "La carne se monta a mediodía." },
    body: {
      en: "It marinates overnight in chile guajillo, achiote and orange. Then it turns in front of the fire all afternoon, and we cut it straight onto the tortilla when you order.",
      es: "Se marina toda la noche en chile guajillo, achiote y naranja. Luego gira frente al fuego toda la tarde, y la cortamos directo a la tortilla cuando usted pide.",
    },
    trompo: img("trompo", "Hands slicing al pastor off the spit onto a tortilla", "Manos cortando al pastor del trompo sobre una tortilla", 1200, 1500),
    window: img("window", "A tray of tacos handed out of the truck window at night", "Una charola de tacos entregada por la ventanilla de noche", 1200, 1500),
  },
  reviews: [
    {
      quote: { en: "I ordered from the parking lot and it was ready before I got to the window.", es: "Pedí desde el estacionamiento y ya estaba listo antes de llegar a la ventanilla." },
      name: "Marisol T.",
    },
    {
      quote: { en: "The birria broth alone is worth the drive. I check the page to see where they are.", es: "El consomé solo ya vale el viaje. Reviso la página para ver dónde están." },
      name: "Devon P.",
    },
    {
      quote: { en: "They fed ninety of us at a wedding and the line never stopped moving.", es: "Le dieron de comer a noventa personas en una boda y la fila nunca se detuvo." },
      name: "Hannah & Luis",
    },
  ],
  reviewsTitle: { en: "Tickets that came back.", es: "Las notas que volvieron." } as L10n,
  catering: {
    title: { en: "Park it at your party.", es: "Lo estacionamos en su fiesta." },
    body: {
      en: "Weddings, office lunches, block parties. We bring the truck, the trompo and the crew. You pick three things from the menu.",
      es: "Bodas, almuerzos de oficina, fiestas de la cuadra. Llevamos el camión, el trompo y el equipo. Usted elige tres cosas del menú.",
    },
    facts: [
      { k: { en: "Guests", es: "Invitados" }, v: { en: "40 to 250", es: "De 40 a 250" } },
      { k: { en: "From", es: "Desde" }, v: { en: "$18 a person", es: "$18 por persona" } },
      { k: { en: "We need", es: "Necesitamos" }, v: { en: "One level parking spot", es: "Un espacio plano para estacionar" } },
    ],
    cta: { en: "Ask for a date", es: "Pedir una fecha" },
    image: img("friends", "Four friends eating tacos at a standing table beside the truck", "Cuatro amigos comiendo tacos de pie junto al camión", 1500, 1000),
  },
  flow: {
    title: { en: "Your order", es: "Su pedido" },
    cateringTitle: { en: "Ask for a date", es: "Pedir una fecha" },
    name: { en: "Name for the order", es: "Nombre para el pedido" },
    when: { en: "Ready", es: "Listo" },
    times: [
      { en: "In 15 min", es: "En 15 min" },
      { en: "In 30 min", es: "En 30 min" },
      { en: "In 1 hour", es: "En 1 hora" },
    ] as L10n[],
    send: { en: "Send to the window", es: "Enviar a la ventanilla" },
    sent: { en: "Order in", es: "Pedido recibido" },
    guests: { en: "Guests", es: "Invitados" },
    date: { en: "Date", es: "Fecha" },
    phone: { en: "Phone", es: "Teléfono" },
    ask: { en: "Send request", es: "Enviar solicitud" },
    asked: { en: "Request sent", es: "Solicitud enviada" },
    pay: { en: "Pay at the window", es: "Paga en la ventanilla" },
  },
  footer: {
    tagline: { en: "Tuesday to Saturday, from 5pm.", es: "De martes a sábado, desde las 17:00." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo hecho por Serma" },
  },
} satisfies DemoContent & Record<string, unknown>;

/** The stop for a given weekday (0 = Sunday). Sunday and Monday the truck rests, so the next one is Tuesday. */
export const stopFor = (weekday: number) => (weekday >= 2 ? { index: weekday - 2, today: true } : { index: 0, today: false });
