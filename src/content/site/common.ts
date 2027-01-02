import type { L10n } from "@/i18n/types";

/** Words used on every page: header, footer, buttons, form, menus. */
export const UI = {
  preview: { en: "Request free preview", es: "Pida su vista previa gratis" },
  previewShort: { en: "Free preview", es: "Vista previa" },
  demo: { en: "See the live demo", es: "Ver la demostración" },
  /** The same button in the phone bar. The first part drops away on the narrowest screens. */
  demoDock: { en: ["See the ", "live demo"], es: ["", "Ver la demo"] },
  contact: { en: "Contact us", es: "Contáctenos" },
  dock: { en: "Quick links", es: "Accesos rápidos" },
  call: { en: "Call", es: "Llamar" },
  text: { en: "Text", es: "Mensaje" },
  login: { en: "Client login", es: "Clientes" },
  menu: { en: "Menu", es: "Menú" },
  close: { en: "Close", es: "Cerrar" },
  skip: { en: "Skip to content", es: "Ir al contenido" },
  home: { en: "Serma, home", es: "Serma, inicio" },
  mainNav: { en: "Main", es: "Principal" },
  footerNav: { en: "Site", es: "Sitio" },
  example: { en: "Example", es: "Ejemplo" },
  auto: { en: "Sent automatically", es: "Enviado en automático" },
  textMessage: { en: "Text message", es: "Mensaje de texto" },
  play: { en: "Play", es: "Reproducir" },
  pause: { en: "Pause", es: "Pausar" },
  mo: { en: "/mo", es: "/mes" },
  included: { en: "Included", es: "Incluido" },
  includedIn: { en: "Included in", es: "Incluido en" },
  everyPlan: { en: "every plan", es: "todos los planes" },
  andUp: { en: "and up", es: "en adelante" },
  switchTo: { en: "Español", es: "English" },
  switchAria: { en: "Ver esta página en español", es: "View this page in English" },
  questions: { en: "Questions owners ask", es: "Lo que preguntan los dueños" },
} satisfies Record<string, L10n | { en: string[]; es: string[] }>;

export const NAV = {
  solutions: {
    label: { en: "Solutions", es: "Soluciones" },
    all: { en: "See all 7 systems", es: "Ver los 7 sistemas" },
    demoTitle: { en: "Try it for your trade", es: "Pruébelo para su oficio" },
    demoLine: { en: "Pick a business and watch the texts arrive.", es: "Elija un negocio y vea llegar los mensajes." },
  },
  serve: {
    label: { en: "Who we serve", es: "A quién servimos" },
    all: { en: "See every industry", es: "Ver todos los oficios" },
  },
  why: {
    label: { en: "Why Serma", es: "Por qué Serma" },
    items: [
      { href: "/why-serma", name: { en: "Why owners choose Serma", es: "Por qué elegir Serma" }, line: { en: "One team, one price, nothing to run", es: "Un equipo, un precio, nada que manejar" } },
      { href: "/why-serma#compare", name: { en: "The cost, compared", es: "El costo, comparado" }, line: { en: "$1,600+ a month bought separately, $399 with Serma", es: "$1,600+ al mes por separado, $399 con Serma" } },
      { href: "/work", name: { en: "Our work", es: "Nuestro trabajo" }, line: { en: "Example sites you can open and use", es: "Sitios de ejemplo que puede abrir y usar" } },
      { href: "/about", name: { en: "About Serma", es: "Sobre Serma" }, line: { en: "Who runs the company and how it works", es: "Quién dirige la empresa y cómo trabaja" } },
    ],
  },
  pricing: { en: "Pricing", es: "Precios" },
  about: { en: "About", es: "Nosotros" },
  contact: { en: "Contact", es: "Contacto" },
  work: { en: "Our work", es: "Nuestro trabajo" },
} as const;

export const BAR = {
  text: { en: "Your first month of all 7 systems is $149.", es: "Su primer mes con los 7 sistemas cuesta $149." },
  link: { en: "See the offer", es: "Ver la oferta" },
};

export const FOOTER = {
  line: { en: "You run the business. We build the site and run the systems.", es: "Usted maneja su negocio. Nosotros creamos su sitio y manejamos sus sistemas." },
  company: { en: "Company", es: "Empresa" },
  reach: { en: "Talk to us", es: "Hable con nosotros" },
  legal: { en: "Legal", es: "Legal" },
  privacy: { en: "Privacy", es: "Privacidad" },
  terms: { en: "Terms", es: "Términos" },
  disclaimer: { en: "Disclaimer", es: "Aviso legal" },
  rights: { en: "All rights reserved.", es: "Todos los derechos reservados." },
  note: {
    en: "Serma serves local businesses in Austin and Central Texas, in English and Spanish. Example businesses and conversations on this site are fictional and show the kind of work we do. Prices are in US dollars. This website sets no cookies and runs no trackers.",
    es: "Serma atiende negocios locales en Austin y el centro de Texas, en español y en inglés. Los negocios y las conversaciones de ejemplo en este sitio son ficticios y muestran el tipo de trabajo que hacemos. Precios en dólares. Este sitio no usa cookies ni rastreadores.",
  },
};

export const LANG_DOCK = {
  title: { en: "Choose your language", es: "Elija su idioma" },
  en: "English",
  es: "Español",
};

export const LOGIN = {
  title: { en: "Client login is by invitation.", es: "El acceso de clientes es por invitación." },
  body: {
    en: "We set up your login when your site goes live. Already a client? Use the sign-in link we sent you, or write to us and we'll send it again.",
    es: "Creamos su acceso cuando su sitio sale en línea. ¿Ya es cliente? Use el enlace que le mandamos, o escríbanos y se lo enviamos de nuevo.",
  },
  steps: {
    en: ["You approve your preview", "Your site goes live", "We send you your login"],
    es: ["Usted aprueba su vista previa", "Su sitio sale en línea", "Le mandamos su acceso"],
  },
  mail: { en: "Email us", es: "Escríbanos" },
};

export const FORM = {
  name: { en: "Your name", es: "Su nombre" },
  business: { en: "Business name", es: "Nombre del negocio" },
  phone: { en: "Phone", es: "Teléfono" },
  phoneHint: { en: "Digits only is fine, e.g. 512 555 0134.", es: "Con los números basta, por ejemplo 512 555 0134." },
  need: { en: "What do you need?", es: "¿Qué necesita?" },
  needHint: { en: "One line is enough. Example: a site for my barbershop on South Congress.", es: "Con una línea basta. Ejemplo: un sitio para mi barbería en South Congress." },
  submit: { en: "Get my free preview", es: "Quiero mi vista previa gratis" },
  sending: { en: "Sending…", es: "Enviando…" },
  orText: { en: "Prefer to text? Message us at", es: "¿Prefiere mensaje? Escríbanos al" },
  note: { en: "Takes a minute. No card, no obligation. We reply within one business day.", es: "Le toma un minuto. Sin tarjeta y sin compromiso. Le respondemos en un día hábil." },
  consentA: { en: "I have read the ", es: "He leído la " },
  consentPrivacy: { en: "Privacy Policy", es: "Política de privacidad" },
  consentB: { en: " and ", es: " y los " },
  consentTerms: { en: "Terms of Service", es: "Términos de servicio" },
  consentC: { en: ", and I agree to be contacted about my request.", es: ", y acepto que me contacten sobre mi solicitud." },
  pilotPrefill: {
    en: "I'm interested in the $149 first month of the full 7-system Revenue Partner plan, then $399/mo.",
    es: "Me interesa el primer mes por $149 del plan completo Socio de Ingresos de 7 sistemas, y luego $399/mes.",
  },
  planPrefill: {
    en: (plan: string) => `I'm interested in the ${plan} plan.`,
    es: (plan: string) => `Me interesa el plan ${plan}.`,
  },
} as const;
