import type { L10n } from "@/i18n/types";
import type { SolutionSlug } from "./types";

export const HOME = {
  metaTitle: { en: "Serma: websites and systems for local businesses", es: "Serma: sitios web y sistemas para negocios locales" },
  metaDescription: {
    en: "You run the business. We build the site and run the systems: Google Maps, missed-call texts, reviews, reminders, offers and rewards. See your site before you pay.",
    es: "Usted maneja su negocio. Nosotros creamos su sitio y manejamos sus sistemas: Google Maps, llamadas perdidas, reseñas, recordatorios y recompensas. Véalo antes de pagar.",
  },
  hero: {
    line1: { en: "You run the business.", es: "Usted maneja su negocio." },
    line2: { en: "We build the site & run the systems.", es: "Nosotros creamos su sitio y manejamos sus sistemas." },
    sub: {
      en: "Serma helps local businesses in Austin and Central Texas get found, catch the calls they miss and bring customers back.",
      es: "Serma ayuda a los negocios locales de Austin y el centro de Texas a que los encuentren, a no perder llamadas y a que sus clientes regresen.",
    },
    stage: { en: "What Serma does while you work", es: "Lo que hace Serma mientras usted trabaja" },
  },
  statement: {
    en: "You lose customers you never hear about. The one who couldn't find you. The one who called while your hands were full. The one who meant to come back and forgot. Serma looks after all three.",
    es: "Usted pierde clientes de los que nunca se entera. El que no lo encontró. El que llamó cuando usted tenía las manos ocupadas. El que quería regresar y se le olvidó. Serma se encarga de los tres.",
  },
  calc: {
    title: { en: "What is a missed call worth?", es: "¿Cuánto vale una llamada perdida?" },
    lead: { en: "Move the sliders to match your week.", es: "Mueva los controles según su semana." },
    calls: { en: "Calls you miss in a week", es: "Llamadas que pierde a la semana" },
    share: { en: "Out of 10, how many would have bought", es: "De cada 10, cuántas habrían comprado" },
    sale: { en: "Your average sale", es: "Su venta promedio" },
    trades: [
      { id: "barber", label: { en: "Barbershop", es: "Barbería" }, sale: 45 },
      { id: "food", label: { en: "Food", es: "Comida" }, sale: 28 },
      { id: "auto", label: { en: "Auto shop", es: "Taller" }, sale: 350 },
      { id: "contractor", label: { en: "Contractor", es: "Contratista" }, sale: 1800 },
    ],
    tradesLabel: { en: "Start with an example sale", es: "Empiece con una venta de ejemplo" },
    out: { en: "Walking out the door each month", es: "Lo que se le va cada mes" },
    year: { en: "a year", es: "al año" },
    note: { en: "Your numbers, simple math. Not a promise of results.", es: "Sus números, cuentas sencillas. No es una promesa de resultados." },
    cta: { en: "Missed-call text-back comes with every plan", es: "El mensaje por llamada perdida viene en todos los planes" },
  },
  story: {
    title: { en: "One customer, from first search to regular.", es: "Un cliente, de la primera búsqueda a cliente frecuente." },
    lead: { en: "Marcus needs a haircut. Here is what the seven systems do, in order.", es: "Marcos necesita un corte. Esto hacen los siete sistemas, en orden." },
    steps: [
      { system: "google-maps", when: { en: "Thursday, 2:09 PM", es: "Jueves, 2:09 PM" }, title: { en: "He searches. You show up.", es: "Busca, y aparece usted." }, body: { en: "Your Google profile, hours and photos are complete, so Maps has something good to show him.", es: "Su perfil de Google, su horario y sus fotos están completos, así que Maps tiene algo bueno que mostrarle." } },
      { system: "website", when: { en: "Thursday, 2:11 PM", es: "Jueves, 2:11 PM" }, title: { en: "He opens your site.", es: "Abre su sitio." }, body: { en: "Prices, photos and the call button are right there. It answers what he wanted to know.", es: "Los precios, las fotos y el botón para llamar están a la vista. Ahí encuentra lo que quería saber." } },
      { system: "missed-call-text-back", when: { en: "Thursday, 2:14 PM", es: "Jueves, 2:14 PM" }, title: { en: "He calls. You're mid-cut.", es: "Llama. Usted está a mitad de un corte." }, body: { en: "A text reaches him in seconds, and he books Saturday without calling anyone else.", es: "Un mensaje le llega en segundos y aparta el sábado sin llamar a nadie más." } },
      { system: "google-reviews", when: { en: "Saturday, 11:42 AM", es: "Sábado, 11:42 AM" }, title: { en: "He leaves a review.", es: "Deja una reseña." }, body: { en: "The request goes out after the visit, with the link. The next person searching reads it.", es: "La solicitud sale después de la visita, con el enlace. La siguiente persona que busque la va a leer." } },
      { system: "qr-loyalty-rewards", when: { en: "Saturday, 11:45 AM", es: "Sábado, 11:45 AM" }, title: { en: "He starts a punch card.", es: "Empieza su tarjeta de sellos." }, body: { en: "One scan at the counter. Now he has a reason to choose you again.", es: "Un escaneo en el mostrador. Ya tiene una razón para volver a elegirlo." } },
      { system: "repeat-client-reminders", when: { en: "Two weeks later", es: "Dos semanas después" }, title: { en: "He's back in the chair.", es: "Vuelve a la silla." }, body: { en: "The reminder went out on its own. He replied with one word.", es: "El recordatorio salió solo. Él contestó con una palabra." } },
      { system: "slow-day-promos", when: { en: "A slow Tuesday", es: "Un martes flojo" }, title: { en: "He fills your slow Tuesday.", es: "Llena su martes flojo." }, body: { en: "You approved the offer with one tap. He was one of the people who said yes.", es: "Usted aprobó la oferta con un toque. Él fue uno de los que dijo que sí." } },
    ] satisfies { system: SolutionSlug; when: L10n; title: L10n; body: L10n }[],
  },
  serve: {
    title: { en: "Built for people who work with their hands full.", es: "Para quienes trabajan con las manos ocupadas." },
    more: { en: "See what Serma does for your trade", es: "Vea qué hace Serma por su oficio" },
  },
  compare: {
    title: { en: "The same 7 systems, two invoices.", es: "Los mismos 7 sistemas, dos facturas." },
    lead: {
      en: "Buy them separately and you manage three or four vendors. With Serma they run together under one price.",
      es: "Por separado, usted atiende a tres o cuatro proveedores. Con Serma trabajan juntos por un solo precio.",
    },
    separate: { en: "Bought separately", es: "Comprado por separado" },
    serma: { en: "With Serma", es: "Con Serma" },
    total: { en: "Total each month", es: "Total al mes" },
    separateTotal: { en: "$1,600+", es: "$1,600+" },
    separateNote: { en: "Plus $3,500+ upfront, across 3 to 4 vendors", es: "Más $3,500+ al inicio, con 3 o 4 proveedores" },
    sermaNote: { en: "About $13 a day. The one-time build fee is quoted for your business.", es: "Unos $13 al día. El pago único por hacer el sitio se cotiza según su negocio." },
    items: [
      { name: { en: "Website, hosting and updates", es: "Sitio web, hospedaje y cambios" }, price: 250 },
      { name: { en: "Local SEO and Google profile", es: "SEO local y perfil de Google" }, price: 650 },
      { name: { en: "Missed-call text-back", es: "Mensaje por llamada perdida" }, price: 150 },
      { name: { en: "Google review requests", es: "Solicitud de reseñas en Google" }, price: 200 },
      { name: { en: "Rebook reminders", es: "Recordatorios para regresar" }, price: 125 },
      { name: { en: "Slow-day offers", es: "Ofertas para días flojos" }, price: 125 },
      { name: { en: "QR loyalty rewards", es: "Recompensas QR" }, price: 100 },
    ],
    footnote: {
      en: "Based on 2026 published US agency and software rates for each service.",
      es: "Con base en tarifas publicadas en EE. UU. en 2026 por agencias y programas para cada servicio.",
    },
    link: { en: "Why owners choose Serma", es: "Por qué elegir Serma" },
  },
  work: {
    title: { en: "Open one. Use it. Picture your name on it.", es: "Abra uno. Úselo. Imagínelo con su nombre." },
    lead: { en: "Eight example sites for fictional businesses, built the way we'd build yours.", es: "Ocho sitios de ejemplo para negocios ficticios, hechos como haríamos el suyo." },
    open: { en: "Open the example", es: "Abrir el ejemplo" },
    all: { en: "See all our work", es: "Ver todo nuestro trabajo" },
    prev: { en: "Previous example", es: "Ejemplo anterior" },
    next: { en: "Next example", es: "Ejemplo siguiente" },
  },
  plans: {
    title: { en: "One monthly price. See it finished first.", es: "Un solo precio al mes. Primero véalo terminado." },
    build: { en: "Build your plan", es: "Arme su plan" },
  },
  about: {
    title: { en: "Big chains have a marketing department. You have Serma.", es: "Las cadenas grandes tienen un departamento de mercadotecnia. Usted tiene a Serma." },
    body: {
      en: "Serma is owned and run by its two founders, Sergio Zuñiga and Armando Pineda. It gives local businesses the same kind of systems the big names use, run by one team.",
      es: "Serma es de sus dos fundadores, Sergio Zuñiga y Armando Pineda, y ellos la dirigen. Les da a los negocios locales el tipo de sistemas que usan las marcas grandes, a cargo de un solo equipo.",
    },
    link: { en: "About Serma", es: "Sobre Serma" },
  },
  finale: {
    title: { en: "See it finished. Then decide.", es: "Véalo terminado. Después decida." },
    lead: { en: "Tell us about your business. You see your whole site before you pay a cent.", es: "Cuéntenos de su negocio. Usted ve su sitio completo antes de pagar un centavo." },
  },
  faq: [
    { q: { en: "How does “preview it first” work?", es: "¿Cómo funciona “véalo primero”?" }, a: { en: "You see your finished site before you pay. You only start a plan once you approve it.", es: "Usted ve su sitio terminado antes de pagar. El plan empieza solo cuando usted lo aprueba." } },
    { q: { en: "How long does it take to launch?", es: "¿Cuánto tarda en estar listo?" }, a: { en: "Most sites and follow-up systems go live in days, not months.", es: "La mayoría de los sitios y del seguimiento salen en días, no en meses." } },
    { q: { en: "What do you need from me to get started?", es: "¿Qué necesitan de mí para empezar?" }, a: { en: "Just a 15-minute chat, or your business name and a few photos. We write the copy and handle everything.", es: "Solo una plática de 15 minutos, o el nombre de su negocio y unas fotos. Nosotros escribimos los textos y nos encargamos de todo." } },
    { q: { en: "How does the 12-month plan work, and do I keep my site?", es: "¿Cómo funciona el plan de 12 meses? ¿El sitio se queda conmigo?" }, a: { en: "It is a simple monthly subscription with hosting, updates and support included, on a clear 12-month agreement with no surprise agency bills. You can use the site while your plan is active. Month to month is also available.", es: "Es un pago mensual sencillo, con hospedaje, cambios y ayuda incluidos, y un acuerdo claro de 12 meses sin cuentas sorpresa de agencia. Usted puede usar el sitio mientras su plan esté activo. También puede pagar mes a mes." } },
    { q: { en: "Do I have to manage any software or texts myself?", es: "¿Tengo que estar pendiente del programa o de los mensajes?" }, a: { en: "No. Rebook reminders, Google review requests and missed-call text-back run automatically once set up.", es: "No. Los recordatorios, la solicitud de reseñas y el mensaje por llamada perdida corren solos una vez que quedan listos." } },
  ],
};
