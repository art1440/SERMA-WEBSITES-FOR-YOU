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
 * Tokens: {entity} {email} {law} are filled from src/config/site.ts; {term} and {care} from
 * PLAN in src/data/pricing.ts (the monthly plan's minimum months and the one-time hosting fee).
 */

export type LegalSection = {
  id: string;
  heading: string;
  paragraphs?: string[];
  list?: string[];
  /**
   * Draft text the owner still has to review (with a lawyer). On preview deploys the section shows
   * a "needs review" notice; production never shows it. Remove the flag once the text is approved.
   */
  draft?: true;
};
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };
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
  title: "Terms of Service",
  intro:
    "These Terms of Service (“Terms”) govern your use of the SermaWebDesign website operated by {entity}. By using this website, you agree to these Terms. If you do not agree, please do not use the site.",
  sections: [
    {
      id: "services",
      heading: "1. About our services",
      paragraphs: [
        "This website describes the websites, Client Dashboard, and automation systems we build for local businesses. It is informational. Any services we provide are governed by a separate written agreement (such as a Master Services Agreement and statement of work), which controls if it conflicts with these Terms. Prices shown on this website are for the packages as described; the final scope and fees for your project are confirmed in writing before any work is billed. Section 2 explains how our plans are paid for.",
      ],
    },
    {
      // REVIEW (owner + lawyer): new with the monthly pricing. Open questions are listed in the PR.
      id: "plans",
      heading: "2. Plans, payments and cancellation",
      draft: true,
      paragraphs: [
        "This section summarizes how our website plans are paid for. Your written agreement sets out the exact price, scope and terms of your project, and if it differs from this summary, the written agreement controls.",
        "Preview first. We build your website and show it to you before you pay anything. If you do not approve it, you owe nothing, and no plan or payment begins.",
        "Monthly plan. A monthly plan covers building your website and keeping it running: hosting, speed and uptime monitoring, support, and the edits included in your package. There is no up-front fee. Prices shown with “from” are starting prices; your exact monthly price is agreed in writing before you commit. Your first monthly payment is due on the day you approve your finished website, and later payments are due on the same day each month.",
        "Minimum term. A monthly plan has a minimum term of {term} months, starting on the day you approve your website. After the minimum term, it continues month to month until you cancel.",
        "Cancelling. You may cancel at any time by emailing {email}. If you cancel before the minimum term ends, the monthly payments for the rest of the {term}-month term remain due. After the minimum term, cancellation takes effect at the end of the billing month in which you cancel, and no further payments are due.",
        "One-time option. Instead of a monthly plan, you may pay a one-time build fee, quoted after your intro call based on the size and complexity of your website, plus a hosting and care plan of {care} per month. The build fee is due on the day you approve your finished website. Once it is paid, the website we built for you is yours. The hosting and care plan is month to month.",
        "With either option, your domain name, your content and your photos remain yours.",
      ],
    },
    {
      id: "simulations",
      heading: "3. Demo websites",
      paragraphs: [
        "The demo websites use sample data. They are not a promise, projection, or guarantee of any result. Actual lead volume, bookings, and revenue depend on market, industry, and business operations. See our Disclaimer for details.",
      ],
    },
    {
      id: "communications",
      heading: "4. Contacting us",
      paragraphs: [
        "The only form on this website is the contact form. If you email or call us to request a demo, please provide accurate information and do not send sensitive personal or payment data by email. Contacting us does not create a client relationship or any obligation to purchase.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "5. Acceptable use",
      paragraphs: ["You agree not to:"],
      list: [
        "Impersonate another person or business when contacting us.",
        "Attempt to probe, scan, disrupt, or gain unauthorized access to the site, its servers, or the Client Portal.",
        "Scrape, copy, or republish site content, designs, or media at scale without written permission.",
        "Use the site to send spam or to transmit malicious code.",
      ],
    },
    {
      id: "portal",
      heading: "6. Client Portal access",
      paragraphs: [
        "Access to the SermaWebDesign Client Dashboard is provided only to onboarded clients under their service agreement. Credentials are personal to the client and must be kept confidential.",
      ],
    },
    {
      id: "ip",
      heading: "7. Intellectual property",
      paragraphs: [
        "The site’s text, design, code, graphics, and motion media are owned by or licensed to SermaWebDesign and protected by intellectual-property laws. Third-party names and trademarks (for example, Google) belong to their owners and are used for identification only; no endorsement or affiliation is implied.",
      ],
    },
    {
      id: "warranties",
      heading: "8. Disclaimer of warranties",
      paragraphs: [
        "The website is provided “as is” and “as available,” without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement, to the fullest extent permitted by law.",
      ],
    },
    {
      id: "liability",
      heading: "9. Limitation of liability",
      paragraphs: [
        "To the fullest extent permitted by law, SermaWebDesign will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for lost profits or revenue, arising from your use of this website. Our total liability for any claim relating to the website will not exceed one hundred U.S. dollars (US$100).",
      ],
    },
    {
      id: "indemnity",
      heading: "10. Indemnification",
      paragraphs: [
        "You agree to indemnify and hold harmless SermaWebDesign from claims arising out of your misuse of the website or your violation of these Terms.",
      ],
    },
    {
      id: "law",
      heading: "11. Governing law",
      paragraphs: [
        "These Terms are governed by the laws of {law}, without regard to conflict-of-law rules. Any dispute will be resolved in the state or federal courts located there, unless your service agreement provides otherwise.",
      ],
    },
    {
      id: "changes",
      heading: "12. Changes",
      paragraphs: [
        "We may update these Terms. Continued use of the website after an update means you accept the revised Terms. The “Last updated” date shows the latest version.",
      ],
    },
    {
      id: "contact",
      heading: "13. Contact",
      paragraphs: ["Questions about these Terms: {email}."],
    },
  ],
};

const termsEs: LegalDoc = {
  title: "Términos de Servicio",
  intro:
    "Estos Términos de Servicio (“Términos”) rigen el uso del sitio web de SermaWebDesign operado por {entity}. Al usar este sitio web, usted acepta estos Términos. Si no está de acuerdo, por favor no use el sitio.",
  sections: [
    {
      id: "services",
      heading: "1. Sobre nuestros servicios",
      paragraphs: [
        "Este sitio web describe los sitios web, el Panel de Clientes y los sistemas de automatización que creamos para negocios locales. Su contenido es informativo. Los servicios que prestamos se rigen por un acuerdo escrito independiente (como un Acuerdo Maestro de Servicios y una declaración de trabajo), que prevalecerá en caso de conflicto con estos Términos. Los precios que se muestran en este sitio corresponden a los paquetes tal como se describen; el alcance y las tarifas finales de su proyecto se confirman por escrito antes de facturar cualquier trabajo. La sección 2 explica cómo se pagan nuestros planes.",
      ],
    },
    {
      // REVIEW (owner + lawyer): new with the monthly pricing. Keep in step with the English text.
      id: "plans",
      heading: "2. Planes, pagos y cancelación",
      draft: true,
      paragraphs: [
        "Esta sección resume cómo se pagan nuestros planes de sitio web. Su acuerdo por escrito establece el precio, el alcance y las condiciones exactas de su proyecto y, si difiere de este resumen, prevalece el acuerdo por escrito.",
        "Primero, la vista previa. Creamos su sitio web y se lo mostramos antes de que pague nada. Si no lo aprueba, no nos debe nada y no comienza ningún plan ni pago.",
        "Plan mensual. El plan mensual cubre la creación de su sitio web y su funcionamiento continuo: hospedaje, monitoreo de velocidad y disponibilidad, soporte y los cambios incluidos en su paquete. No hay pago inicial. Los precios marcados con “desde” son precios de partida; su precio mensual exacto se acuerda por escrito antes de que usted se comprometa. El primer pago mensual vence el día en que aprueba su sitio terminado, y los siguientes vencen el mismo día de cada mes.",
        "Plazo mínimo. El plan mensual tiene un plazo mínimo de {term} meses, contados a partir del día en que aprueba su sitio. Al terminar el plazo mínimo, continúa mes a mes hasta que usted lo cancele.",
        "Cancelación. Puede cancelar en cualquier momento escribiendo a {email}. Si cancela antes de que termine el plazo mínimo, las mensualidades que falten para completar los {term} meses siguen siendo exigibles. Después del plazo mínimo, la cancelación surte efecto al final del mes de facturación en que cancela, y no se generan más pagos.",
        "Opción de pago único. En lugar del plan mensual, puede pagar una tarifa única de creación, que cotizamos después de su llamada de presentación según el tamaño y la complejidad de su sitio, más un plan de hospedaje y mantenimiento de {care} al mes. La tarifa de creación vence el día en que aprueba su sitio terminado. Una vez pagada, el sitio que creamos para usted es suyo. El plan de hospedaje y mantenimiento es mes a mes.",
        "Con cualquiera de las dos opciones, su nombre de dominio, sus textos y sus fotos siguen siendo suyos.",
      ],
    },
    {
      id: "simulations",
      heading: "3. Sitios web de demostración",
      paragraphs: [
        "Los sitios web de demostración usan datos de ejemplo. No constituyen una promesa, proyección ni garantía de ningún resultado. El volumen real de prospectos, citas e ingresos depende del mercado, la industria y la operación del negocio. Consulte nuestro Aviso legal para más detalles.",
      ],
    },
    {
      id: "communications",
      heading: "4. Cómo contactarnos",
      paragraphs: [
        "El sitio web solo tiene el formulario de contacto. Si nos escribe o llama para solicitar una demostración, proporcione información veraz y no envíe datos personales sensibles ni de pago por correo electrónico. Comunicarse con nosotros no crea una relación de cliente ni obligación alguna de compra.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "5. Uso aceptable",
      paragraphs: ["Usted se compromete a no:"],
      list: [
        "Hacerse pasar por otra persona o negocio al contactarnos.",
        "Intentar sondear, escanear, interrumpir u obtener acceso no autorizado al sitio, sus servidores o el Portal de Clientes.",
        "Extraer, copiar o republicar a gran escala el contenido, los diseños o los medios del sitio sin permiso por escrito.",
        "Usar el sitio para enviar correo no deseado o transmitir código malicioso.",
      ],
    },
    {
      id: "portal",
      heading: "6. Acceso al Portal de Clientes",
      paragraphs: [
        "El acceso al Panel de Clientes de SermaWebDesign se otorga únicamente a clientes incorporados conforme a su acuerdo de servicios. Las credenciales son de uso personal del cliente y deben mantenerse confidenciales.",
      ],
    },
    {
      id: "ip",
      heading: "7. Propiedad intelectual",
      paragraphs: [
        "Los textos, el diseño, el código, los gráficos y los medios en movimiento del sitio son propiedad de SermaWebDesign o se usan bajo licencia, y están protegidos por las leyes de propiedad intelectual. Los nombres y marcas de terceros (por ejemplo, Google) pertenecen a sus dueños y se usan solo con fines de identificación; no implican respaldo ni afiliación.",
      ],
    },
    {
      id: "warranties",
      heading: "8. Exclusión de garantías",
      paragraphs: [
        "El sitio web se ofrece “tal cual” y “según disponibilidad”, sin garantías de ningún tipo, expresas o implícitas, incluidas las garantías de comerciabilidad, idoneidad para un fin particular y no infracción, en la medida máxima permitida por la ley.",
      ],
    },
    {
      id: "liability",
      heading: "9. Limitación de responsabilidad",
      paragraphs: [
        "En la medida máxima permitida por la ley, SermaWebDesign no será responsable de daños indirectos, incidentales, especiales, consecuentes o punitivos, ni de la pérdida de ganancias o ingresos, derivados del uso de este sitio web. Nuestra responsabilidad total por cualquier reclamación relacionada con el sitio web no excederá cien dólares estadounidenses (US$100).",
      ],
    },
    {
      id: "indemnity",
      heading: "10. Indemnización",
      paragraphs: [
        "Usted acepta indemnizar y mantener indemne a SermaWebDesign frente a reclamaciones derivadas del mal uso del sitio web o del incumplimiento de estos Términos.",
      ],
    },
    {
      id: "law",
      heading: "11. Ley aplicable",
      paragraphs: [
        "Estos Términos se rigen por las leyes de {law}, sin considerar sus normas sobre conflicto de leyes. Cualquier disputa se resolverá en los tribunales estatales o federales de esa jurisdicción, salvo que su acuerdo de servicios disponga otra cosa.",
      ],
    },
    {
      id: "changes",
      heading: "12. Cambios",
      paragraphs: [
        "Podemos actualizar estos Términos. El uso continuo del sitio web después de una actualización significa que acepta los Términos revisados. La fecha de “Última actualización” indica la versión más reciente.",
      ],
    },
    {
      id: "contact",
      heading: "13. Contacto",
      paragraphs: ["Preguntas sobre estos Términos: {email}."],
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
