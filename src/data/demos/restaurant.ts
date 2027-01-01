import type { L10n } from "@/i18n/types";
import { demoImage, heroImage, type DemoContent } from "./index";

/**
 * Ember & Oak (fictional wood-fired restaurant). Every user-facing string on /work/restaurant/
 * lives here, in English and in formal ("usted") Spanish. Photos are AI-generated (see README).
 */

export type MenuItem = { id: string; name: L10n; price: number; detail: L10n };
export type MenuCourse = { id: "small" | "fire" | "sweet" | "drinks" | "catering"; title: L10n; items: MenuItem[] };

const pan = (name: string, en: string, es: string) => demoImage("restaurant", `pan-${name}`, { en, es }, 1000, 1000);
const cut = (name: string, en: string, es: string) => demoImage("restaurant", `cut-${name}`, { en, es }, 1600, 1067);

const reviews: (DemoContent["reviews"][number] & { ordered: L10n })[] = [
  {
    quote: {
      en: "We came for the ribeye and ended up ordering the carrots twice.",
      es: "Vinimos por el ribeye y acabamos pidiendo las zanahorias dos veces.",
    },
    name: "Marcus L.",
    ordered: { en: "Table for two, Tuesday", es: "Mesa para dos, martes" },
  },
  {
    quote: {
      en: "They cooked for all twenty of us and nobody looked at a menu all night.",
      es: "Cocinaron para los veinte y nadie tuvo que mirar la carta en toda la noche.",
    },
    name: "Ana P.",
    ordered: { en: "Back room, Saturday", es: "Salón del fondo, sábado" },
  },
  {
    quote: {
      en: "The flatbread survives the drive home. Still blistered when we opened the box.",
      es: "El pan plano aguanta el viaje a casa. Seguía crujiente al abrir la caja.",
    },
    name: "Priya S.",
    ordered: { en: "Pickup, Friday", es: "Para recoger, viernes" },
  },
];

export const restaurant = {
  id: "restaurant" as const,
  business: "Ember & Oak",
  phone: "(555) 555-0119",
  address: "310 Foundry St",
  hours: [
    { days: { en: "Tuesday – Sunday", es: "Martes a domingo" }, time: { en: "5pm – 11pm", es: "17:00 – 23:00" } },
    { days: { en: "Friday & Saturday", es: "Viernes y sábado" }, time: { en: "5pm – midnight", es: "17:00 – 00:00" } },
  ],
  nav: {
    cook: { en: "The ribeye", es: "El ribeye" },
    menu: { en: "Menu", es: "Carta" },
    room: { en: "The back room", es: "El salón" },
    visit: { en: "Hours", es: "Horario" },
    reserve: { en: "Reserve", es: "Reservar" },
    home: { en: "Ember & Oak, top of page", es: "Ember & Oak, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    title: [
      { en: "Wood fire.", es: "Fuego de leña." },
      { en: "Late tables.", es: "Mesas hasta tarde." },
    ] as [L10n, L10n],
    intro: { en: "Scroll, and we will cook you a steak.", es: "Deslice y le cocinamos un corte." },
    reserve: { en: "Reserve a table", es: "Reserve una mesa" },
    pickup: { en: "Order pickup", es: "Pida para llevar" },
    minutes: { en: "min", es: "min" },
    inside: { en: "inside", es: "por dentro" },
    /** What the cook sees while the visitor scrolls: shown in place of the headline. */
    beats: [
      { at: 4, title: { en: "The fat starts to run.", es: "La grasa empieza a soltarse." } },
      { at: 9, title: { en: "Off the fire. Let it rest.", es: "Fuera del fuego. A reposar." } },
    ],
    stages: [
      heroImage("restaurant", "steak-raw", { en: "A raw bone-in ribeye, salted, just laid on the iron grate over glowing oak coals", es: "Un ribeye crudo con hueso, salado, recién puesto en la parrilla sobre brasas de roble" }, 1600, 900),
      heroImage("restaurant", "steak-sear", { en: "The same ribeye four minutes later, browned and marked by the grate", es: "El mismo ribeye cuatro minutos después, dorado y marcado por la parrilla" }, 1600, 900),
      heroImage("restaurant", "steak-done", { en: "The same ribeye at nine minutes, charred dark, flames rising behind it", es: "El mismo ribeye a los nueve minutos, bien sellado, con llamas detrás" }, 1600, 900),
    ],
  },
  doneness: {
    title: { en: "How do you want it?", es: "¿Cómo lo quiere?" },
    label: { en: "Ribeye doneness", es: "Término del ribeye" },
    dish: { en: "Ember ribeye, 14 oz", es: "Ribeye a la leña, 14 oz" },
    detail: { en: "Aged 28 days. With chimichurri and grilled scallions.", es: "Madurado 28 días. Con chimichurri y cebolletas a la parrilla." },
    price: 48,
    order: { en: "Order it like this", es: "Pedirlo así" },
    levels: [
      { id: "rare", temp: 120, name: { en: "Rare", es: "Rojo" }, say: { en: "Cool, red centre. For people who know.", es: "Centro rojo y fresco. Para quien sabe." }, image: cut("rare", "A thick ribeye cut open, deep red inside under a black crust", "Un ribeye grueso abierto, rojo intenso por dentro bajo una costra negra") },
      { id: "medium-rare", temp: 130, name: { en: "Medium-rare", es: "Término medio" }, say: { en: "How the kitchen eats it.", es: "Como lo come la cocina." }, image: cut("mr", "A thick ribeye cut open, warm pink inside under a black crust", "Un ribeye grueso abierto, rosado por dentro bajo una costra negra") },
      { id: "medium", temp: 140, name: { en: "Medium", es: "Tres cuartos" }, say: { en: "A line of pink, no red.", es: "Una franja rosada, nada de rojo." }, image: cut("medium", "A thick ribeye cut open, light pink only in the centre", "Un ribeye grueso abierto, rosado claro solo en el centro") },
      { id: "well", temp: 160, name: { en: "Well done", es: "Bien cocido" }, say: { en: "No sermon. We do it slowly so it stays moist.", es: "Sin sermones. Lo hacemos despacio para que quede jugoso." }, image: cut("well", "A thick ribeye cut open, brown all the way through", "Un ribeye grueso abierto, cocido por completo") },
    ],
  },
  menu: {
    title: { en: "The rest of the fire.", es: "Lo demás también es fuego." },
    also: { en: "Also tonight", es: "También esta noche" },
    order: { en: "Order", es: "Pedir" },
    pans: [
      { id: "flatbread", image: pan("flatbread", "Blistered flatbread with torn burrata, tomatoes and basil in an iron pan", "Pan plano tostado con burrata, tomates y albahaca en una sartén de hierro") },
      { id: "carrots", image: pan("carrots", "Charred carrots on white labneh with hazelnuts on an iron plate", "Zanahorias tatemadas sobre labneh con avellanas en un plato de hierro") },
      { id: "clams", image: pan("clams", "Open clams in red butter broth with grilled bread in an iron pan", "Almejas abiertas en caldo rojo de mantequilla con pan tostado en una sartén de hierro") },
      { id: "chocolate", image: pan("chocolate", "Chocolate custard with smoked cream and shortbread on an iron plate", "Crema de chocolate con nata ahumada y galleta en un plato de hierro") },
    ],
    courses: [
      {
        id: "small",
        title: { en: "Small plates", es: "Para compartir" },
        items: [
          { id: "carrots", name: { en: "Charred carrots", es: "Zanahorias tatemadas" }, price: 12, detail: { en: "Whipped labneh, hazelnut, carrot-top salsa verde.", es: "Labneh batido, avellana y salsa verde de sus hojas." } },
          { id: "clams", name: { en: "Clams in the embers", es: "Almejas en las brasas" }, price: 18, detail: { en: "’Nduja butter, white wine, bread for the pan.", es: "Mantequilla de ’nduja, vino blanco y pan para mojar." } },
          { id: "bread", name: { en: "Oak-grilled sourdough", es: "Masa madre a la brasa" }, price: 7, detail: { en: "Two-day dough, cultured butter, flaky salt.", es: "Masa de dos días, mantequilla cultivada y sal en escamas." } },
        ],
      },
      {
        id: "fire",
        title: { en: "From the fire", es: "De la brasa" },
        items: [
          { id: "ribeye", name: { en: "Ember ribeye, 14 oz", es: "Ribeye a la leña, 14 oz" }, price: 48, detail: { en: "Aged 28 days. Chimichurri, grilled scallions.", es: "Madurado 28 días. Chimichurri y cebolletas." } },
          { id: "flatbread", name: { en: "Burrata flatbread", es: "Pan plano con burrata" }, price: 19, detail: { en: "Blistered in the oven, slow tomatoes, a whole burrata.", es: "Tostado en el horno, tomates lentos y una burrata entera." } },
          { id: "chicken", name: { en: "Half chicken", es: "Medio pollo" }, price: 29, detail: { en: "Brined overnight, roasted at the mouth of the oven.", es: "En salmuera toda la noche, asado a la boca del horno." } },
        ],
      },
      {
        id: "sweet",
        title: { en: "Sweet", es: "Postres" },
        items: [
          { id: "chocolate", name: { en: "Smoked chocolate pot", es: "Crema de chocolate ahumado" }, price: 10, detail: { en: "Oak-smoked cream, brown-butter shortbread.", es: "Nata ahumada en roble y galleta de mantequilla tostada." } },
          { id: "cake", name: { en: "Olive-oil cake", es: "Bizcocho de aceite de oliva" }, price: 11, detail: { en: "Warm, with blood-orange syrup and sea salt.", es: "Tibio, con almíbar de naranja sanguina y sal marina." } },
        ],
      },
      {
        id: "drinks",
        title: { en: "Drinks", es: "Bebidas" },
        items: [
          { id: "negroni", name: { en: "Oak Negroni", es: "Negroni de roble" }, price: 14, detail: { en: "Stirred over one cube, with a burnt orange peel.", es: "Sobre un solo hielo, con piel de naranja quemada." } },
          { id: "wine", name: { en: "House red, glass", es: "Tinto de la casa, copa" }, price: 12, detail: { en: "It changes. Ask for tonight’s bottle.", es: "Va cambiando. Pregunte por la botella de hoy." } },
        ],
      },
      {
        id: "catering",
        title: { en: "Catering", es: "Catering" },
        items: [
          { id: "family", name: { en: "Family fire board", es: "Tabla de fuego familiar" }, price: 96, detail: { en: "Feeds four, packed to travel.", es: "Para cuatro, lista para llevar." } },
          { id: "office", name: { en: "Office lunch for eight", es: "Almuerzo de oficina para ocho" }, price: 168, detail: { en: "Order by 11am for the same day.", es: "Pida antes de las 11:00 para el mismo día." } },
        ],
      },
    ] as MenuCourse[],
  },
  fire: {
    title: { en: "We light the oak at three.", es: "Encendemos el roble a las tres." },
    body: [
      { en: "The oven takes the first heat and bakes the bread.", es: "El horno se lleva el primer calor y cuece el pan." },
      { en: "Its coals go under the grill for the steaks, then into the pan for the clams.", es: "Sus brasas pasan a la parrilla para la carne y luego a la sartén para las almejas." },
      { en: "There is no gas line in the kitchen. We had it taken out.", es: "En la cocina no hay gas. Mandamos quitar la línea." },
    ],
    image: demoImage("restaurant", "cook", { en: "A cook turning a steak with long tongs at the hearth, sparks rising", es: "Un cocinero da la vuelta a un corte con pinzas largas frente al fuego, entre chispas" }, 1200, 1500),
  },
  room: {
    title: { en: "The back room seats 24.", es: "El salón del fondo recibe a 24." },
    body: { en: "One long table, ten steps from the fire. We cook one menu for everyone.", es: "Una mesa larga, a diez pasos del fuego. Cocinamos un solo menú para todos." },
    facts: [
      { label: { en: "Guests", es: "Personas" }, value: { en: "10 to 24", es: "De 10 a 24" } },
      { label: { en: "Menu", es: "Menú" }, value: { en: "From $65 each", es: "Desde $65 por persona" } },
    ],
    cta: { en: "Ask for the room", es: "Pedir el salón" },
    image: demoImage("restaurant", "hearth-room", { en: "The dining room at night: a long oak table, used glasses, two cooks at the fire", es: "El comedor de noche: una mesa larga de roble, copas usadas y dos cocineros frente al fuego" }, 1600, 900),
  },
  reviewsTitle: { en: "Said over the bones.", es: "Dicho en la sobremesa." },
  reviews,
  visit: {
    title: { en: "Come before the fire goes out.", es: "Venga antes de que se apague el fuego." },
    closed: { en: "Closed Mondays. Tables open thirty days ahead; twelve bar seats are for walk-ins.", es: "Cerrado los lunes. Las mesas se abren con treinta días; doce lugares en la barra son sin reserva." },
  },
  footer: {
    tagline: { en: "Wood fire, late tables.", es: "Fuego de leña, mesas hasta tarde." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo de Serma" },
  },
};
