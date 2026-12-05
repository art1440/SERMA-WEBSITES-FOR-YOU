import type { Locale } from "./types";

/**
 * Bilingual legal page content.
 *
 * IMPORTANT: This is a structured starting draft, not legal advice. Before
 * launch, have it reviewed by a licensed attorney or replace the section text
 * with output from an auto-updating policy service (e.g. Termageddon, iubenda)
 * exported as static text — do NOT embed their third-party script, which would
 * break the zero-third-party CSP and the zero-cookie promise.
 *
 * Tokens: {entity} {email} {law} are filled from src/config/site.ts.
 * The website service terms use {email} only. Their date is on the document, not the shared
 * legalLastUpdated used by the privacy policy and disclaimer.
 */

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /** Paragraphs shown after the list, so a section can end with text that follows its bullets. */
  closing?: string[];
  /**
   * Draft text the owner still has to review (with a lawyer). On preview deploys the section shows
   * a "needs review" notice; production never shows it. Remove the flag once the text is approved.
   */
  draft?: true;
};
export type LegalDoc = {
  title: string;
  intro: string;
  /** ISO date (YYYY-MM-DD). Falls back to siteConfig.legalLastUpdated when omitted. */
  updated?: string;
  sections: LegalSection[];
};
export type LegalSlug = "privacy" | "terms" | "disclaimer";

const privacyEn: LegalDoc = {
  title: "Privacy Policy",
  intro:
    "{entity} (“SermaWebDesign,” “we,” “us”) builds websites and client-acquisition systems for local businesses. This policy explains how this website handles personal information. The short version: the public pages set no cookies and run no trackers. The only personal information we collect is what you send through the contact form, and we use it only to reply to you. We never sell it.",
  sections: [
    {
      id: "zero-cookie",
      heading: "1. Our zero-cookie, zero-tracker design",
      paragraphs: [
        "This website does not set cookies and does not use analytics scripts, advertising pixels, session-replay tools, fingerprinting, or any other third-party tracking technology. Fonts, images, and videos are served from our own domain, so your browser does not contact Google or any other third party when you visit.",
        "Your language choice (English or Spanish) is kept only in your browser’s memory while the page is open. It is not stored in a cookie or in local storage and is never sent to us. On your first visit we read your browser’s preferred language locally to choose a default.",
        "Your colour theme (light or dark) and a note that you have already looked through the work examples stay in session storage in your browser until you close the tab. They are not sent to us.",
        "The public pages do not set a cookie. The private lead dashboard we use to read enquiries sets one sign-in cookie, lasting 12 hours, and only after we sign in. Visitors never receive it.",
        "Because the public pages use no cookies or trackers, we do not display a cookie banner. If this ever changes, we will update this policy and ask for your consent before any non-essential technology is used.",
      ],
    },
    {
      id: "collect",
      heading: "2. Information we collect",
      paragraphs: [
        "The contact form asks for your name, your business name, a phone number, and a short note about what you need. Those four are required. You can also choose a package, your industry, and whether you would rather pay monthly or once. Those three are optional; if you leave them on “not sure,” that is what we record. You tick a box to say you have read this policy and the Terms of Service before the form can send. We add the date and time of the submission. A hidden field exists only to catch automated spam. On a real submission it is empty, and it is not about you.",
        "That submission is the only personal information this site collects from you. Our host, Netlify, stores it in the form list named “enquiries.” We read those submissions in a private dashboard on this site so we can reply, prepare a quote, and keep a follow-up stage and a private note on the enquiry. We use your phone number to call or text you back about the enquiry you sent. The form tells you we reply within one business day. We do not add you to a mailing list, and we do not sell or share what you send.",
        "We keep a submission for as long as it takes to answer you and keep a record of the job, and no longer. Ask us to delete it at {email} and we delete the submission and the note we kept with it, unless the law requires us to keep it.",
        "There are no sign-ups, accounts, chat widgets, or analytics. The demo websites run entirely in your browser; nothing you do with them is sent to us.",
        "Like every website, our hosting provider automatically processes basic technical data needed to deliver and secure the site (such as IP address, browser type, and request time in server logs). We do not use this data to identify, track, or profile visitors.",
      ],
    },
    {
      id: "contacting",
      heading: "3. When you contact us",
      paragraphs: [
        "If you choose to email or call us — for example, to book a demo — we receive the information you decide to share, such as your name, email address, phone number, business name, and message. We use it only to reply, schedule and deliver your demo, and provide services you request. Please do not send sensitive information (such as payment card or health details) by email.",
      ],
    },
    {
      id: "messages",
      heading: "4. Text messages",
      paragraphs: [
        "The phone number we collect is the one you put on the contact form, and we use it to call or text you back about that enquiry. That reply is about the enquiry, not a marketing list. We do not send promotional text messages from this website, and we do not share your number with other companies for their marketing. If we text you, your carrier’s message and data rates may apply.",
      ],
    },
    {
      id: "no-sale",
      heading: "5. We do not sell or share your data",
      paragraphs: [
        "We do not sell, rent, or trade personal information, and we do not “share” it for cross-context behavioral advertising, as those terms are defined under the California Consumer Privacy Act (as amended by the CPRA) and similar state laws. We have not done so in the preceding 12 months.",
      ],
    },
    {
      id: "providers",
      heading: "6. Service providers",
      paragraphs: [
        "We use a limited number of service providers to operate our business — for example, website hosting, email, and phone service. They process personal information only on our instructions, under contract, and may not use it for their own purposes.",
      ],
    },
    {
      id: "retention",
      heading: "7. Data retention",
      paragraphs: [
        "We keep emails and call notes only as long as needed to respond to you and provide our services, and then delete them, unless the law requires us to keep them longer. Form submissions, and the follow-up note we keep with each one, are kept as described in section 2.",
      ],
    },
    {
      id: "security",
      heading: "8. Security",
      paragraphs: [
        "We protect this website with encryption in transit (HTTPS), a strict Content Security Policy that blocks third-party scripts, and access controls. No method of transmission or storage is completely secure, but we work to protect your information and will notify you of a breach where the law requires.",
      ],
    },
    {
      id: "rights",
      heading: "9. Your privacy rights",
      paragraphs: [
        "Depending on where you live (including California, Colorado, Connecticut, Texas, Virginia, and other U.S. states), you may have the right to know what personal information we hold about you, to access or receive a copy of it, to correct it, to delete it, and to opt out of its sale, sharing, or use for targeted advertising (which we do not do). We honor Global Privacy Control browser signals.",
        "To exercise a right, email {email}. We will verify your request and respond within the time required by law. You may use an authorized agent. We will not discriminate against you for exercising any privacy right.",
      ],
    },
    {
      id: "children",
      heading: "10. Children",
      paragraphs: [
        "This website is intended for business owners and is not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has sent us information, contact us and we will delete it.",
      ],
    },
    {
      id: "clients",
      heading: "11. Websites and dashboards we build for clients",
      paragraphs: [
        "This policy covers the SermaWebDesign website only. Websites, dashboards, and messaging programs we build for our clients are operated by those businesses under their own privacy policies; when we process data for them, we act as their service provider.",
      ],
    },
    {
      id: "changes",
      heading: "12. Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The “Last updated” date above shows when it was last revised. Material changes will be highlighted on this page.",
      ],
    },
    {
      id: "contact",
      heading: "13. Contact us",
      paragraphs: ["Questions or requests: {email}."],
    },
  ],
};

const privacyEs: LegalDoc = {
  title: "Política de Privacidad",
  intro:
    "{entity} (“SermaWebDesign”, “nosotros”) crea sitios web y sistemas de captación de clientes para negocios locales. Esta política explica cómo este sitio web maneja la información personal. En resumen: las páginas públicas no instalan cookies ni usan rastreadores. La única información personal que recopilamos es la que usted envía por el formulario de contacto, y la usamos solo para responderle. Nunca la vendemos.",
  sections: [
    {
      id: "zero-cookie",
      heading: "1. Diseño sin cookies y sin rastreadores",
      paragraphs: [
        "Este sitio web no instala cookies y no utiliza scripts de analítica, píxeles publicitarios, herramientas de grabación de sesiones, huellas digitales del navegador ni ninguna otra tecnología de rastreo de terceros. Las fuentes, imágenes y videos se sirven desde nuestro propio dominio, por lo que su navegador no se comunica con Google ni con ningún otro tercero cuando nos visita.",
        "Su elección de idioma (inglés o español) se conserva únicamente en la memoria de su navegador mientras la página está abierta. No se guarda en una cookie ni en el almacenamiento local y nunca se nos envía. En su primera visita leemos localmente el idioma preferido de su navegador para elegir un idioma predeterminado.",
        "Su tema de color (claro u oscuro) y una marca de que ya recorrió los ejemplos de trabajo se guardan en el almacenamiento de sesión de su navegador hasta que cierra la pestaña. No se nos envían.",
        "Las páginas públicas no instalan ninguna cookie. El panel privado que usamos para leer las consultas instala una cookie de inicio de sesión que dura 12 horas, y solo después de que nosotros iniciamos sesión. Los visitantes nunca la reciben.",
        "Como las páginas públicas no usan cookies ni rastreadores, no mostramos un aviso de cookies. Si esto cambia, actualizaremos esta política y le pediremos su consentimiento antes de usar cualquier tecnología no esencial.",
      ],
    },
    {
      id: "collect",
      heading: "2. Información que recopilamos",
      paragraphs: [
        "El formulario de contacto pide su nombre, el nombre de su negocio, un número de teléfono y una nota breve sobre lo que necesita. Esos cuatro datos son obligatorios. También puede elegir un paquete, su tipo de negocio y si prefiere pagar por mes o de una sola vez. Esos tres son opcionales; si los deja en “aún no lo sé”, eso es lo que registramos. Antes de que el formulario pueda enviarse, usted marca una casilla para decir que ha leído esta política y los Términos de Servicio. Agregamos la fecha y la hora del envío. Hay un campo oculto solo para detectar envíos automáticos. En un envío real queda vacío y no trata de usted.",
        "Ese envío es la única información personal que este sitio recopila de usted. Nuestro proveedor de alojamiento, Netlify, lo guarda en la lista de formularios llamada “enquiries”. Leemos esos envíos en un panel privado de este sitio para responderle, preparar una cotización y llevar una etapa de seguimiento y una nota privada sobre la consulta. Usamos su teléfono para llamarle o enviarle un mensaje de texto sobre la consulta que envió. El formulario le dice que respondemos en un día hábil. No lo agregamos a ninguna lista de correo y no vendemos ni compartimos lo que usted envía.",
        "Conservamos el envío el tiempo necesario para responderle y llevar un registro del trabajo, y no más. Si nos pide eliminarlo en {email}, eliminamos el envío y la nota que guardamos con él, salvo que la ley nos obligue a conservarlo.",
        "No hay inscripciones, cuentas, ventanas de chat ni analítica. Los sitios web de demostración funcionan completamente en su navegador; nada de lo que haga con ellos se nos envía.",
        "Como en cualquier sitio web, nuestro proveedor de alojamiento procesa automáticamente datos técnicos básicos necesarios para entregar y proteger el sitio (como dirección IP, tipo de navegador y hora de la solicitud en los registros del servidor). No usamos estos datos para identificar, rastrear ni perfilar a los visitantes.",
      ],
    },
    {
      id: "contacting",
      heading: "3. Cuando usted nos contacta",
      paragraphs: [
        "Si decide escribirnos o llamarnos (por ejemplo, para agendar una demostración), recibimos la información que usted elige compartir, como su nombre, correo electrónico, teléfono, nombre de su negocio y mensaje. La usamos solo para responderle, agendar y realizar su demostración y prestar los servicios que solicite. No envíe información sensible (como datos de tarjetas de pago o de salud) por correo electrónico.",
      ],
    },
    {
      id: "messages",
      heading: "4. Mensajes de texto",
      paragraphs: [
        "El número de teléfono que recopilamos es el que usted escribe en el formulario de contacto, y lo usamos para llamarle o enviarle un mensaje de texto sobre esa consulta. Esa respuesta es sobre la consulta, no una lista de marketing. No enviamos mensajes de texto promocionales desde este sitio web y no compartimos su número con otras empresas para su marketing. Si le enviamos un mensaje de texto, pueden aplicarse las tarifas de mensajes y datos de su operador.",
      ],
    },
    {
      id: "no-sale",
      heading: "5. No vendemos ni compartimos sus datos",
      paragraphs: [
        "No vendemos, alquilamos ni intercambiamos información personal, y no la “compartimos” para publicidad conductual entre contextos, según se definen esos términos en la Ley de Privacidad del Consumidor de California (modificada por la CPRA) y leyes estatales similares. No lo hemos hecho en los últimos 12 meses.",
      ],
    },
    {
      id: "providers",
      heading: "6. Proveedores de servicios",
      paragraphs: [
        "Utilizamos un número limitado de proveedores de servicios para operar nuestro negocio, por ejemplo: alojamiento web, correo electrónico y servicio telefónico. Ellos procesan información personal solo según nuestras instrucciones, bajo contrato, y no pueden usarla para sus propios fines.",
      ],
    },
    {
      id: "retention",
      heading: "7. Conservación de datos",
      paragraphs: [
        "Conservamos los correos y las notas de llamadas solo el tiempo necesario para responderle y prestar nuestros servicios, y después los eliminamos, salvo que la ley nos obligue a conservarlos por más tiempo. Los envíos del formulario, y la nota de seguimiento que guardamos con cada uno, se conservan como se describe en la sección 2.",
      ],
    },
    {
      id: "security",
      heading: "8. Seguridad",
      paragraphs: [
        "Protegemos este sitio web con cifrado en tránsito (HTTPS), una Política de Seguridad de Contenido estricta que bloquea scripts de terceros y controles de acceso. Ningún método de transmisión o almacenamiento es completamente seguro, pero trabajamos para proteger su información y le notificaremos de una violación de seguridad cuando la ley lo exija.",
      ],
    },
    {
      id: "rights",
      heading: "9. Sus derechos de privacidad",
      paragraphs: [
        "Según el lugar donde viva (incluidos California, Colorado, Connecticut, Texas, Virginia y otros estados de EE. UU.), puede tener derecho a saber qué información personal tenemos sobre usted, a acceder a ella o recibir una copia, a corregirla, a eliminarla y a oponerse a su venta, a que se comparta o a su uso para publicidad dirigida (lo cual no hacemos). Respetamos las señales de Global Privacy Control del navegador.",
        "Para ejercer un derecho, escriba a {email}. Verificaremos su solicitud y responderemos dentro del plazo que exige la ley. Puede actuar mediante un agente autorizado. No lo discriminaremos por ejercer ningún derecho de privacidad.",
      ],
    },
    {
      id: "children",
      heading: "10. Menores de edad",
      paragraphs: [
        "Este sitio web está dirigido a dueños de negocios y no a menores de 16 años. No recopilamos a sabiendas información personal de menores. Si cree que un menor nos envió información, contáctenos y la eliminaremos.",
      ],
    },
    {
      id: "clients",
      heading: "11. Sitios web y paneles que creamos para clientes",
      paragraphs: [
        "Esta política solo cubre el sitio web de SermaWebDesign. Los sitios web, paneles y programas de mensajería que creamos para nuestros clientes son operados por esos negocios conforme a sus propias políticas de privacidad; cuando procesamos datos para ellos, actuamos como su proveedor de servicios.",
      ],
    },
    {
      id: "changes",
      heading: "12. Cambios a esta política",
      paragraphs: [
        "Podemos actualizar esta política periódicamente. La fecha de “Última actualización” indica cuándo se revisó por última vez. Los cambios importantes se destacarán en esta página.",
      ],
    },
    {
      id: "contact",
      heading: "13. Contacto",
      paragraphs: ["Preguntas o solicitudes: {email}."],
    },
  ],
};

const termsEn: LegalDoc = {
  title: "Website Service Terms",
  updated: "2026-12-05",
  intro:
    "These Website Service Terms (“Terms”) are an agreement between Serma Web Design doing business as Serma (“Serma,” “we,” or “us”) and the client who buys the monthly website service or the pay-once website build (“you” or “the Client”). By paying for the service, including through a Stripe checkout or payment link, you agree to these Terms. Sending the contact form, or asking for a preview, does not start the service and does not by itself mean you agree to these Terms.",
  sections: [
    {
      id: "service",
      heading: "1. The service",
      paragraphs: [
        "Serma provides a monthly website service. That service includes website design, hosting, and updates as described in your project, proposal, or order.",
      ],
    },
    {
      id: "term",
      heading: "2. Term",
      paragraphs: [
        "The service has a 12-month minimum term that starts on the date of your first payment.",
        "After those 12 months, the service continues month to month. You may cancel it with 30 days’ notice, sent as described in section 8.",
      ],
    },
    {
      id: "payments",
      heading: "3. Payments",
      paragraphs: [
        "Your monthly fee is the amount shown at checkout or in your order. Payments are charged automatically each month to the payment method you have on file.",
      ],
    },
    {
      id: "early-cancellation",
      heading: "4. Early cancellation",
      paragraphs: [
        "If you cancel during the first 12 months, the remaining monthly payments for the 12-month term are due. For example, if you cancel after 4 months, the 8 remaining monthly payments for that term are due.",
        "This early-cancellation amount does not apply once the first 12 months are complete. After that, cancellation follows the month-to-month rule in section 2.",
      ],
    },
    {
      id: "late-payment",
      heading: "5. Late payment",
      paragraphs: [
        "If a payment is 10 days past due, Serma may take the website offline until the account is paid. Taking the site offline does not cancel the service or waive amounts you already owe.",
      ],
    },
    {
      id: "ownership",
      heading: "6. Ownership and license",
      paragraphs: [
        "The website, its design and code, and any domain Serma registers for you stay Serma’s property at all times. That does not change after the 12-month term, after the account is paid in full, or if the service continues month to month.",
        "You get a license to use the website for your business only while you are paying for the service. If you stop paying, or if you cancel, that license ends, the site goes offline, and nothing transfers to you.",
        "A buyout or transfer of the website, design, code, or domain happens only under a separate written agreement and price. These Terms do not give you any right to own or take over those things.",
      ],
    },
    {
      id: "domains",
      heading: "7. Domains",
      paragraphs: [
        "If Serma registers a domain for you, that domain remains Serma’s property. It is not transferred to you when the 12-month term ends or when the account is paid in full. Any transfer would require a separate written agreement and price, as described in section 6.",
      ],
    },
    {
      id: "cancel",
      heading: "8. How to cancel",
      paragraphs: ["Send cancellation requests to Serma by email at {email}."],
      list: [
        "During the first 12 months, section 4 applies.",
        "After the first 12 months, you must give 30 days’ notice.",
      ],
      closing: [
        "If you cancel, the website goes offline and nothing—including the design, code, or any Serma-registered domain—transfers to you.",
      ],
    },
    {
      id: "law",
      heading: "9. Governing law",
      paragraphs: [
        "These Terms are governed by the laws of the State of Texas, without regard to conflict-of-law rules.",
      ],
    },
    {
      id: "pay-once",
      heading: "10. Pay once",
      paragraphs: [
        "You can pay once for the design and build instead of a monthly plan. That one-time payment is the price on your order. It covers the design and the build. It does not make you the owner of the website.",
        "The first 12 months of hosting, security, and support are included in that payment. After those 12 months, hosting and management is {care} a month. You can cancel that monthly hosting with 30 days’ notice, sent as described in section 8.",
        "If you cancel hosting, or if a hosting payment is unpaid, Serma may take the website offline. The 12-month minimum and the early-cancellation charge in section 4 apply to monthly plans only. They do not apply to the one-time build fee. That fee is paid once and is not refunded as unused months.",
        "The website, its design and code, and any domain Serma registers for you stay Serma’s property, the same as in section 6. Paying once does not transfer them to you. You have a license to use the site for your business only while the included hosting lasts, or while you are paying the monthly hosting fee.",
      ],
    },
  ],
};

const termsEs: LegalDoc = {
  title: "Términos del servicio de sitios web",
  updated: "2026-12-05",
  intro:
    "Estos Términos del servicio de sitios web (“Términos”) son un acuerdo entre Serma Web Design, que opera como Serma (“Serma”, “nosotros”), y el cliente que contrata el servicio mensual de sitio web o la creación con pago único (“usted” o “el Cliente”). Al pagar el servicio, incluso mediante un pago o un enlace de pago de Stripe, usted acepta estos Términos. Enviar el formulario de contacto, o pedir una vista previa, no inicia el servicio y no significa por sí solo que usted acepta estos Términos.",
  sections: [
    {
      id: "service",
      heading: "1. El servicio",
      paragraphs: [
        "Serma presta un servicio mensual de sitio web. Ese servicio incluye el diseño del sitio, el hospedaje y las actualizaciones descritas en su proyecto, propuesta o pedido.",
      ],
    },
    {
      id: "term",
      heading: "2. Plazo",
      paragraphs: [
        "El servicio tiene un plazo mínimo de 12 meses que comienza en la fecha de su primer pago.",
        "Después de esos 12 meses, el servicio continúa mes a mes. Puede cancelarlo con un aviso de 30 días, enviado como se describe en la sección 8.",
      ],
    },
    {
      id: "payments",
      heading: "3. Pagos",
      paragraphs: [
        "Su cuota mensual es el monto que se muestra al pagar o en su pedido. Los pagos se cobran automáticamente cada mes al método de pago que tenga registrado.",
      ],
    },
    {
      id: "early-cancellation",
      heading: "4. Cancelación anticipada",
      paragraphs: [
        "Si usted cancela durante los primeros 12 meses, se deben las mensualidades restantes del plazo de 12 meses. Por ejemplo, si cancela después de 4 meses, se deben los 8 pagos mensuales restantes de ese plazo.",
        "Este monto por cancelación anticipada no aplica una vez completados los primeros 12 meses. Después de eso, la cancelación sigue la regla de mes a mes de la sección 2.",
      ],
    },
    {
      id: "late-payment",
      heading: "5. Pago atrasado",
      paragraphs: [
        "Si un pago está vencido desde hace 10 días, Serma puede dejar el sitio web fuera de línea hasta que la cuenta quede pagada. Dejar el sitio fuera de línea no cancela el servicio ni condona los montos que usted ya debe.",
      ],
    },
    {
      id: "ownership",
      heading: "6. Propiedad y licencia",
      paragraphs: [
        "El sitio web, su diseño y su código, y cualquier dominio que Serma registre para usted, siguen siendo propiedad de Serma en todo momento. Eso no cambia después del plazo de 12 meses, después de que la cuenta se pague por completo, ni si el servicio continúa mes a mes.",
        "Usted recibe una licencia para usar el sitio web en su negocio solo mientras esté pagando el servicio. Si deja de pagar, o si cancela, esa licencia termina, el sitio queda fuera de línea y nada se le transfiere.",
        "Una compra o transferencia del sitio web, del diseño, del código o del dominio ocurre únicamente mediante un acuerdo escrito y un precio por separado. Estos Términos no le dan ningún derecho a ser propietario de esas cosas ni a tomarlas.",
      ],
    },
    {
      id: "domains",
      heading: "7. Dominios",
      paragraphs: [
        "Si Serma registra un dominio para usted, ese dominio sigue siendo propiedad de Serma. No se le transfiere cuando termina el plazo de 12 meses ni cuando la cuenta se paga por completo. Cualquier transferencia requeriría un acuerdo escrito y un precio por separado, como se describe en la sección 6.",
      ],
    },
    {
      id: "cancel",
      heading: "8. Cómo cancelar",
      paragraphs: ["Envíe las solicitudes de cancelación a Serma por correo electrónico a {email}."],
      list: [
        "Durante los primeros 12 meses, aplica la sección 4.",
        "Después de los primeros 12 meses, debe dar un aviso de 30 días.",
      ],
      closing: [
        "Si cancela, el sitio web queda fuera de línea y nada —incluido el diseño, el código o cualquier dominio registrado por Serma— se le transfiere.",
      ],
    },
    {
      id: "law",
      heading: "9. Ley aplicable",
      paragraphs: [
        "Estos Términos se rigen por las leyes del Estado de Texas, sin considerar las normas sobre conflicto de leyes.",
      ],
    },
    {
      id: "pay-once",
      heading: "10. Pago único",
      paragraphs: [
        "Usted puede pagar una vez por el diseño y la creación, en lugar de un plan mensual. Ese pago único es el precio de su pedido. Cubre el diseño y la creación. No lo convierte en dueño del sitio web.",
        "Los primeros 12 meses de hospedaje, seguridad y soporte están incluidos en ese pago. Después de esos 12 meses, el hospedaje y la administración cuestan {care} al mes. Puede cancelar ese hospedaje mensual con un aviso de 30 días, enviado como se describe en la sección 8.",
        "Si cancela el hospedaje, o si un pago de hospedaje no se realiza, Serma puede dejar el sitio web fuera de línea. El plazo mínimo de 12 meses y el cargo por cancelación anticipada de la sección 4 aplican solo a los planes mensuales. No aplican al pago único de la creación. Ese pago se hace una vez y no se devuelve como meses no usados.",
        "El sitio web, su diseño y su código, y cualquier dominio que Serma registre para usted, siguen siendo propiedad de Serma, igual que en la sección 6. Pagar una vez no se los transfiere. Usted tiene una licencia para usar el sitio en su negocio solo mientras dure el hospedaje incluido, o mientras esté pagando la cuota mensual de hospedaje.",
      ],
    },
  ],
};

const disclaimerEn: LegalDoc = {
  title: "Disclaimer",
  intro: "Please read this disclaimer carefully. It explains how to interpret the demo websites on this site.",
  sections: [
    {
      id: "simulations",
      heading: "1. Demo websites",
      paragraphs: [
        "Actual lead volume, bookings, and revenue depend on market, industry, and business operations.",
        "The demo websites under /work (Ironside Barber Co., Maison Lumière, Velvet Room, Ember & Oak, Trueframe Builders and Brightline Home) are examples of our design work for fictional businesses. Their names, addresses, phone numbers, prices and reviews are invented, and their photos are AI-generated.",
      ],
    },
    {
      id: "no-guarantee",
      heading: "2. No guarantee of results",
      paragraphs: [
        "We do not guarantee any specific number of leads, calls, bookings, reviews, rankings, or revenue.",
      ],
    },
    {
      id: "not-advice",
      heading: "3. Not legal, tax, or financial advice",
      paragraphs: [
        "We build websites and systems to modern accessibility (WCAG 2.1 AA), privacy, and messaging-compliance practices. However, nothing on this website is legal, tax, or financial advice. Each business remains responsible for ensuring its own website content, privacy policy, accessibility, and text-messaging program comply with the laws that apply to it, and should consult its own attorney.",
      ],
    },
    {
      id: "messaging",
      heading: "4. Messaging and carrier approval",
      paragraphs: [
        "Business text messaging in the United States requires carrier registration (A2P 10DLC) and the recipient’s consent. Registration timelines and approval decisions are made by carriers and their partners and are outside our control.",
      ],
    },
    {
      id: "trademarks",
      heading: "5. Third-party trademarks",
      paragraphs: [
        "Third-party names and marks mentioned on this website belong to their respective owners. Their use does not imply endorsement, sponsorship, or affiliation.",
      ],
    },
    {
      id: "media",
      heading: "6. Motion media",
      paragraphs: [
        "Ambient videos and industry visuals on this website are AI-generated artistic renderings created for illustration. They do not depict real client businesses or locations.",
      ],
    },
    {
      id: "contact",
      heading: "7. Contact",
      paragraphs: ["Questions: {email}."],
    },
  ],
};

const disclaimerEs: LegalDoc = {
  title: "Aviso legal",
  intro: "Lea este aviso con atención. Explica cómo interpretar los sitios web de demostración de este sitio.",
  sections: [
    {
      id: "simulations",
      heading: "1. Sitios web de demostración",
      paragraphs: [
        "El volumen real de prospectos, citas e ingresos depende del mercado, la industria y la operación del negocio.",
        "Los sitios web de demostración bajo /work (Ironside Barber Co., Maison Lumière, Velvet Room, Ember & Oak, Trueframe Builders y Brightline Home) son ejemplos de nuestro trabajo de diseño para negocios ficticios. Sus nombres, direcciones, números de teléfono, precios y reseñas son inventados, y sus fotografías fueron generadas con IA.",
      ],
    },
    {
      id: "no-guarantee",
      heading: "2. Sin garantía de resultados",
      paragraphs: [
        "No garantizamos ningún número específico de prospectos, llamadas, citas, reseñas, posiciones en buscadores ni ingresos.",
      ],
    },
    {
      id: "not-advice",
      heading: "3. No es asesoría legal, fiscal ni financiera",
      paragraphs: [
        "Creamos sitios web y sistemas conforme a prácticas modernas de accesibilidad (WCAG 2.1 AA), privacidad y cumplimiento en mensajería. Sin embargo, nada de lo publicado en este sitio constituye asesoría legal, fiscal ni financiera. Cada negocio sigue siendo responsable de que el contenido de su sitio web, su política de privacidad, su accesibilidad y su programa de mensajes de texto cumplan con las leyes que le aplican, y debe consultar a su propio abogado.",
      ],
    },
    {
      id: "messaging",
      heading: "4. Mensajería y aprobación de operadores",
      paragraphs: [
        "Los mensajes de texto comerciales en Estados Unidos requieren registro ante los operadores (A2P 10DLC) y el consentimiento del destinatario. Los plazos y las decisiones de aprobación dependen de los operadores y sus socios y están fuera de nuestro control.",
      ],
    },
    {
      id: "trademarks",
      heading: "5. Marcas de terceros",
      paragraphs: [
        "Los nombres y marcas de terceros mencionados en este sitio pertenecen a sus respectivos dueños. Su uso no implica respaldo, patrocinio ni afiliación.",
      ],
    },
    {
      id: "media",
      heading: "6. Medios en movimiento",
      paragraphs: [
        "Los videos ambientales y las imágenes de industrias de este sitio son representaciones artísticas generadas con IA con fines ilustrativos. No muestran negocios ni ubicaciones reales de clientes.",
      ],
    },
    {
      id: "contact",
      heading: "7. Contacto",
      paragraphs: ["Preguntas: {email}."],
    },
  ],
};

export const legalDocs: Record<LegalSlug, Record<Locale, LegalDoc>> = {
  privacy: { en: privacyEn, es: privacyEs },
  terms: { en: termsEn, es: termsEs },
  disclaimer: { en: disclaimerEn, es: disclaimerEs },
};
