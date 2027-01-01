import { demoImage, heroImage, type DemoContent } from "./index";

/**
 * Trueframe Builders (fictional remodeler). Every user-facing string on /work/contractor/ lives
 * here, in English and in formal ("usted") Spanish. Photos are AI-generated (see README).
 */

const stage = (name: string, en: string, es: string) => heroImage("contractor", `stage-${name}`, { en, es }, 1600, 900);

const reviews: DemoContent["reviews"] = [
  {
    quote: { en: "They found rot behind the shower, sent photos, and still finished the week they promised.", es: "Encontraron madera podrida detrás de la ducha, mandaron fotos y aun así terminaron la semana prometida." },
    name: "Dana R.",
  },
  {
    quote: { en: "Fourteen weeks on paper, fourteen on the calendar. Our kids never found a nail.", es: "Catorce semanas en el papel, catorce en el calendario. Los niños nunca encontraron un clavo." },
    name: "Luis & Karen M.",
  },
  {
    quote: { en: "The estimate was the bill. Not one surprise line.", es: "La cotización fue la factura. Ni una línea de sorpresa." },
    name: "Tom H.",
  },
];

export const contractor = {
  id: "contractor" as const,
  business: "Trueframe Builders",
  phone: "(555) 555-0163",
  address: "88 Millwork Rd",
  hours: [
    { days: { en: "Monday – Friday", es: "Lunes a viernes" }, time: { en: "7am – 5pm", es: "7:00 – 17:00" } },
    { days: { en: "Saturday", es: "Sábado" }, time: { en: "8am – 12pm", es: "8:00 – 12:00" } },
  ],
  nav: {
    cost: { en: "What it costs", es: "Cuánto cuesta" },
    work: { en: "Our work", es: "Trabajos" },
    process: { en: "How a job runs", es: "Cómo trabajamos" },
    visit: { en: "Contact", es: "Contacto" },
    estimate: { en: "Free estimate", es: "Cotización gratis" },
    home: { en: "Trueframe Builders, top of page", es: "Trueframe Builders, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    title: { en: "Your kitchen, in eight weeks.", es: "Su cocina, en ocho semanas." },
    cta: { en: "Get a free estimate", es: "Pida su cotización gratis" },
    call: { en: "Call the shop", es: "Llamar al taller" },
    week: { en: "Week", es: "Semana" },
    hint: { en: "Scroll to build it", es: "Deslice para construirla" },
    stages: [
      { week: 0, name: { en: "The old one", es: "La de antes" }, say: { en: "Oak doors, one dim light, no room to cook for two.", es: "Puertas de roble, una sola luz y sin espacio para dos." }, image: stage("old", "A dated kitchen with orange oak cabinets and a fluorescent ceiling light", "Una cocina antigua con gabinetes de roble anaranjado y luz fluorescente") },
      { week: 2, name: { en: "Down to the studs", es: "Hasta la estructura" }, say: { en: "New wiring, new pipes, and a beam where the wall was.", es: "Cableado nuevo, tubería nueva y una viga donde estaba el muro." }, image: stage("studs", "The same room stripped to wood studs, with new wiring, pipes and a beam", "El mismo cuarto hasta la estructura de madera, con cableado, tubería y viga nuevos") },
      { week: 5, name: { en: "Walls closed, boxes in", es: "Muros cerrados, muebles puestos" }, say: { en: "Our own shop builds the cabinets while the walls dry.", es: "Nuestro taller hace los gabinetes mientras secan los muros." }, image: stage("board", "The same room with drywall up and plywood cabinet boxes in place", "El mismo cuarto con los muros cerrados y los muebles de madera en su lugar") },
      { week: 8, name: { en: "Yours", es: "Suya" }, say: { en: "Swept, signed off, and the kettle is on.", es: "Limpia, aprobada y con el café puesto." }, image: stage("done", "The same room finished: green cabinets, stone counters, an oak island and morning light", "El mismo cuarto terminado: gabinetes verdes, cubiertas de piedra, isla de roble y luz de mañana") },
    ],
  },
  services: {
    title: { en: "What will mine cost?", es: "¿Cuánto costará la mía?" },
    what: { en: "What are we building?", es: "¿Qué construimos?" },
    size: { en: "How big?", es: "¿De qué tamaño?" },
    sizes: [
      { en: "Small", es: "Pequeño" },
      { en: "Medium", es: "Mediano" },
      { en: "Large", es: "Grande" },
    ],
    around: { en: "Around", es: "Cerca de" },
    weeks: { en: "weeks on site", es: "semanas de obra" },
    includes: { en: "Permits, dumpster, floor protection and daily cleanup are in the number.", es: "Permisos, contenedor, protección de pisos y limpieza diaria van incluidos." },
    cta: { en: "Get the exact number", es: "Pedir el precio exacto" },
    items: [
      { id: "kitchens", name: { en: "Kitchen", es: "Cocina" }, price: [38000, 54000, 76000], weeks: [6, 8, 10], image: stage("done", "A finished kitchen with green cabinets and an oak island", "Una cocina terminada con gabinetes verdes e isla de roble") },
      { id: "baths", name: { en: "Bathroom", es: "Baño" }, price: [16500, 24000, 34000], weeks: [3, 4, 5], image: demoImage("contractor", "bath-tile", { en: "A walk-in shower in handmade white tile with a wood bench", es: "Una ducha abierta de azulejo blanco artesanal con banco de madera" }, 1200, 1500) },
      { id: "additions", name: { en: "Addition", es: "Ampliación" }, price: [145000, 190000, 260000], weeks: [12, 16, 20], image: demoImage("contractor", "rear-addition", { en: "An old white house at dusk with a new dark cedar addition and a large lit window", es: "Una casa blanca antigua al anochecer con una ampliación de cedro oscuro y un ventanal iluminado" }, 1600, 900) },
      { id: "decks", name: { en: "Deck", es: "Terraza" }, price: [14000, 21000, 32000], weeks: [2, 3, 4], image: demoImage("contractor", "deck-steps", { en: "A new cedar deck in late sun, work boots and a coffee on the top step", es: "Una terraza nueva de cedro al atardecer, con botas de trabajo y un café en el escalón" }, 1200, 1500) },
      { id: "whole", name: { en: "Whole home", es: "Casa completa" }, price: [180000, 240000, 330000], weeks: [16, 24, 32], image: demoImage("contractor", "carpenter", { en: "A carpenter sighting down a board inside a house frame, low sun through the studs", es: "Una carpintera revisa una tabla dentro de la estructura de una casa, con sol bajo" }, 1600, 1197) },
    ],
  },
  projects: {
    title: { en: "Walk around them.", es: "Dé una vuelta." },
    lead: { en: "Every one was finished on the date in the contract. Ask us for the owners’ numbers.", es: "Todos se entregaron en la fecha del contrato. Pídanos el teléfono de los dueños." },
    items: [
      { service: "additions", place: "Cedar Hollow", name: { en: "Rear addition", es: "Ampliación trasera" }, fact: { en: "14 weeks. Every inspection passed the first time.", es: "14 semanas. Cada inspección aprobada a la primera." } },
      { service: "baths", place: "Maple Row", name: { en: "Curbless shower", es: "Ducha sin escalón" }, fact: { en: "4 weeks. Flood-tested before a tile went up.", es: "4 semanas. Probada con agua antes del primer azulejo." } },
      { service: "decks", place: "Linden Park", name: { en: "Cedar deck", es: "Terraza de cedro" }, fact: { en: "3 weeks. No screw heads underfoot.", es: "3 semanas. Sin tornillos a la vista." } },
    ],
  },
  process: {
    title: { en: "Measure it once, in front of you.", es: "Lo medimos una vez, frente a usted." },
    image: demoImage("contractor", "chalk", { en: "Two hands snapping a blue chalk line across plywood, chalk dust in the air", es: "Dos manos marcan una línea de tiza azul sobre madera, con polvo en el aire" }, 1200, 1500),
    steps: [
      { title: { en: "We come and measure", es: "Vamos y medimos" }, body: { en: "An itemized price within 48 hours. No charge.", es: "Un precio detallado en 48 horas. Sin costo." } },
      { title: { en: "You sign one plan", es: "Usted firma un plan" }, body: { en: "Drawings, finishes and a finish date, before anything is ordered.", es: "Planos, acabados y fecha de entrega, antes de comprar nada." } },
      { title: { en: "We build, you see it", es: "Construimos y usted lo ve" }, body: { en: "Photos every Friday. The site is swept every evening.", es: "Fotos cada viernes. La obra queda limpia cada tarde." } },
      { title: { en: "We walk it together", es: "Lo revisamos juntos" }, body: { en: "We stay until the list is empty. Two-year warranty, in writing.", es: "Nos quedamos hasta vaciar la lista. Garantía de dos años, por escrito." } },
    ],
  },
  reviewsTitle: { en: "From the people living in them.", es: "De quienes viven en ellas." },
  reviews,
  visit: {
    title: { en: "Show us the room.", es: "Enséñenos el cuarto." },
    lead: { en: "We measure it, you get a real number in 48 hours. If we are the wrong crew, we will say who is right.", es: "Lo medimos y en 48 horas tiene un precio real. Si no somos los indicados, le decimos quién lo es." },
    area: { en: "Within 25 miles of the shop. Licensed and insured.", es: "A 25 millas del taller. Con licencia y seguro." },
  },
  footer: {
    tagline: { en: "Remodels and additions.", es: "Remodelaciones y ampliaciones." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo de Serma" },
  },
};
