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
        "The contact form asks for your name, your business name, a phone number, and a short note about what you need. Those four are required. You can also choose a package and your industry, and a plan you built on our site can be included in your note. Those are optional; if you leave them on “not sure,” that is what we record. You tick a box to say you have read this policy and the Terms of Service before the form can send. We add the date and time of the submission. A hidden field exists only to catch automated spam. On a real submission it is empty, and it is not about you.",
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
        "El formulario de contacto pide su nombre, el nombre de su negocio, un número de teléfono y una nota breve sobre lo que necesita. Esos cuatro datos son obligatorios. También puede elegir un paquete y su tipo de negocio, y un plan que haya armado en nuestro sitio puede ir incluido en su nota. Esos datos son opcionales; si los deja en “aún no lo sé”, eso es lo que registramos. Antes de que el formulario pueda enviarse, usted marca una casilla para decir que ha leído esta política y los Términos de Servicio. Agregamos la fecha y la hora del envío. Hay un campo oculto solo para detectar envíos automáticos. En un envío real queda vacío y no trata de usted.",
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
  updated: "2026-12-18",
  intro:
    "These Website Service Terms (“Terms”) are an agreement between Serma Web Design doing business as Serma (“Serma,” “we,” or “us”) and the business that buys Serma’s website service (“you” or “the Client”). By approving your preview and paying, including through a Stripe checkout or payment link, you agree to these Terms. Sending the contact form, building a plan on our website or asking for a preview does not start the service and does not by itself mean you agree to these Terms.",
  sections: [
    {
      id: "service",
      heading: "1. The service and your free preview",
      paragraphs: [
        "Serma designs, builds, hosts and looks after websites for local businesses, for a monthly fee. What your plan includes is what our pricing page or your written order showed when you signed up.",
        "Before you pay anything, we build a preview of your website. Looking at the preview is free and you are under no obligation. The service, and these Terms, start only when you approve the preview and make your first payment.",
      ],
      draft: true,
    },
    {
      id: "plans",
      heading: "2. Plans and what they include",
      paragraphs: [
        "Each plan (Starter, Business or Growth) comes with the pages, features and monthly edits listed for it when you signed up. Edits are text and photo changes to your existing pages. Monthly edit allowances do not roll over to the next month.",
        "Bigger changes, such as new pages, new features or a redesign, are not edits. We tell you the price before we do them, never after.",
      ],
      draft: true,
    },
    {
      id: "term",
      heading: "3. Plan length",
      paragraphs: [
        "You choose how long your plan runs when you sign up. Your plan length starts on the date of your first payment.",
      ],
      list: [
        "12 months: the standard plan, at the monthly price on your order.",
        "24 months: your monthly price is $10 lower per site and is locked for the full 24 months.",
        "Month to month: $20 more per site each month, with no minimum. You can cancel with 30 days’ notice.",
      ],
      closing: [
        "When a 12- or 24-month plan ends, it continues month to month at the same monthly price, and you can then cancel with 30 days’ notice. The month-to-month surcharge does not apply to a plan that rolls over this way.",
      ],
      draft: true,
    },
    {
      id: "payments",
      heading: "4. Payments and taxes",
      paragraphs: [
        "Monthly fees are charged automatically each month to the payment method you have on file.",
        "On a 12- or 24-month plan you may instead pay a year up front: 12 months of service for the price of 10. A prepaid year is not refunded if you cancel during it, except where the law requires a refund or where Serma ends the service for reasons that are not your fault, in which case we refund the unused months.",
        "Prices are in US dollars and do not include sales or other taxes. Where tax applies, we add it to your invoice.",
      ],
      draft: true,
    },
    {
      id: "build-fee",
      heading: "5. The build fee",
      paragraphs: [
        "Every website has a one-time build fee for the design and build. It depends on the size of your business and your site, and we quote it in writing before you pay anything. You choose how to pay it:",
      ],
      list: [
        "$0 down: the build fee is spread evenly over your first 12 monthly payments. Available on 12- and 24-month plans only.",
        "3 payments: the build fee is split into three equal payments, charged with your first three monthly payments.",
        "Pay in full: you pay the whole build fee with your first payment and get 10% off it.",
      ],
      closing: [
        "If your plan ends early for any reason while part of the build fee is still unpaid, the unpaid part becomes due at once. The build fee pays for work already done, so it is not refunded once you have approved the preview and the site has gone live.",
      ],
      draft: true,
    },
    {
      id: "early-cancellation",
      heading: "6. Early cancellation",
      paragraphs: [
        "If you cancel a 12- or 24-month plan before it ends, the remaining monthly payments for that plan length are due. For example, if you cancel a 12-month plan after 4 months, the 8 remaining monthly payments are due. Any unpaid part of the build fee is also due, as section 5 says.",
        "Month-to-month plans, and 12- or 24-month plans that have rolled over to month to month, have no early-cancellation charge.",
      ],
      draft: true,
    },
    {
      id: "late-payment",
      heading: "7. Late payment",
      paragraphs: [
        "If a payment is 10 days past due, Serma may take the website and any add-on services offline until the account is paid. Taking them offline does not cancel the service or waive amounts you already owe.",
      ],
      draft: true,
    },
    {
      id: "addons",
      heading: "8. Add-ons",
      paragraphs: [
        "Add-ons are optional extras with their own monthly price. You can add one at any time, and it starts with your next bill. You can remove one with 30 days’ notice; it ends at the close of that billing month. Growth includes some add-ons at no extra cost, as shown when you signed up. They stay included only while you are on Growth.",
      ],
      list: [
        "Google Ads: the monthly fee pays for us to set up and manage your ads. Your ad budget is separate and is paid by you directly to Google. We agree on the budget with you first, and we never spend it without your approval.",
        "Social media posts: the number of posts in your add-on is per month and does not roll over.",
        "Missed-call text back: texts are sent on your behalf only to people who called your business. You agree to use it only for replying to those callers and to follow the texting laws that apply to you. Business texting needs carrier registration (A2P 10DLC); carriers decide on approval and timing, and their fees, if any, are passed on at cost. Anyone who replies STOP is not texted again.",
        "Google profile and “Get recommended by AI”: we do the monthly work described for these add-ons, but Google and the companies behind AI assistants decide what they show. No one can guarantee a ranking, a placement or a mention.",
      ],
      draft: true,
    },
    {
      id: "extra-sites",
      heading: "9. More than one location",
      paragraphs: [
        "Each extra website has its own plan and its own build fee. The lower price for a second and further sites applies while your first site’s plan is active. If the first site’s plan ends, each remaining site moves to the regular monthly price for its plan, starting with the next bill.",
      ],
      draft: true,
    },
    {
      id: "one-time-extras",
      heading: "10. Logo refresh and photo shoot",
      paragraphs: ["These are one-time extras, charged once with your build fee unless we agree otherwise in writing."],
      list: [
        "Logo refresh: we design a new or refreshed logo and include up to two rounds of changes. Once it is paid for, you own the final logo and receive its files, and you may keep using it if your website service ends. Serma may show it in our portfolio.",
        "Pro photo shoot: we schedule a session at your business at a time that suits you. You can move it once for free with at least 24 hours’ notice; later changes or no-shows may be charged at the cost we incur. Travel outside our usual service area is quoted before you book. Once paid for, you may use the delivered photos for your business, on any channel, for as long as you like, including after your website service ends. Serma keeps the copyright and may show the photos in our portfolio.",
      ],
      closing: ["One-time extras are not refunded once the work has been delivered."],
      draft: true,
    },
    {
      id: "referrals",
      heading: "11. Referral rewards",
      paragraphs: [
        "If you are a Serma client whose account is paid up and you refer a business that becomes a Serma client, that business gets $100 off its build fee, and you get one month of your monthly plan fee free. The free month is credited to your next bill after the referred business makes its first monthly payment.",
        "Each new business counts once, and only for the first client who referred it. You cannot refer yourself or another location of your own business. Rewards have no cash value and cannot be exchanged for money. There is no limit on how many businesses you can refer. Serma may change or end the program for future referrals by updating these Terms; rewards already earned are kept.",
      ],
      draft: true,
    },
    {
      id: "content",
      heading: "12. Your content",
      paragraphs: [
        "You confirm that you have the right to use the text, photos, logos and other material you give us, and that your business information on the site is accurate. You are responsible for that material. If a third party makes a claim about it, you agree to cover Serma’s reasonable costs of dealing with that claim.",
        "Serma may show your website in our portfolio. If you would rather we didn’t, email us and we will remove it.",
      ],
      draft: true,
    },
    {
      id: "ownership",
      heading: "13. Ownership and license",
      paragraphs: [
        "The website, its design and code, and any domain Serma registers for you stay Serma’s property at all times. That does not change after your plan length ends, after the account is paid in full, or if the service continues month to month.",
        "You get a license to use the website for your business only while you are paying for the service. If you stop paying, or if you cancel, that license ends, the site goes offline, and nothing transfers to you, except a logo refresh or photo shoot as section 10 describes.",
        "A buyout or transfer of the website, design, code, or domain happens only under a separate written agreement and price. These Terms do not give you any right to own or take over those things.",
      ],
      draft: true,
    },
    {
      id: "domains",
      heading: "14. Domains",
      paragraphs: [
        "If Serma registers a domain for you, that domain remains Serma’s property. It is not transferred to you when your plan length ends or when the account is paid in full. Any transfer would require a separate written agreement and price, as described in section 13.",
      ],
      draft: true,
    },
    {
      id: "results",
      heading: "15. Results and third-party services",
      paragraphs: [
        "We build your site and run your add-ons to help you get found and get more customers, but results depend on your market, your competition and your business. We do not guarantee any number of calls, leads, bookings, reviews, rankings or revenue.",
        "Some parts of the service depend on other companies, such as Google, carriers, hosting and payment providers. Serma is not responsible for their outages, decisions or policy changes, but we will do what we reasonably can to keep your site and add-ons working.",
      ],
      draft: true,
    },
    {
      id: "prices",
      heading: "16. Price changes",
      paragraphs: [
        "Your monthly price does not change during your 12- or 24-month plan. After that, or on a month-to-month plan, Serma may change prices with at least 30 days’ written notice. You can cancel before the new price starts.",
      ],
      draft: true,
    },
    {
      id: "liability",
      heading: "17. Limits of liability",
      paragraphs: [
        "We provide the service with reasonable care and skill. Apart from that, and to the extent the law allows, the service is provided “as is,” and Serma is not liable for indirect, incidental or consequential losses, such as lost profits or lost business. Serma’s total liability for any claim relating to the service is limited to the amount you paid Serma in the three months before the claim arose.",
      ],
      draft: true,
    },
    {
      id: "cancel",
      heading: "18. How to cancel",
      paragraphs: ["Send cancellation requests to Serma by email at {email}."],
      list: [
        "12- and 24-month plans: section 6 applies until the plan length ends.",
        "Month-to-month plans, and plans that have rolled over: 30 days’ notice.",
      ],
      closing: [
        "If you cancel, the website and add-on services go offline and nothing transfers to you except what section 10 says you own or may keep using (your logo refresh and your photo shoot). That includes the design, code and any Serma-registered domain.",
      ],
      draft: true,
    },
    {
      id: "changes",
      heading: "19. Changes to these Terms",
      paragraphs: [
        "We may update these Terms. If a change affects current clients, we email you at least 30 days before it takes effect. Changes do not alter the price or length of a plan you already have.",
      ],
      draft: true,
    },
    {
      id: "law",
      heading: "20. Governing law",
      paragraphs: [
        "These Terms are governed by the laws of the State of Texas, without regard to conflict-of-law rules.",
      ],
      draft: true,
    },
    {
      id: "pay-once",
      heading: "21. Older pay-once builds",
      paragraphs: [
        "This section applies only to clients who bought a pay-once website build before December 2026. Pay-once builds are no longer offered.",
        "You can pay once for the design and build instead of a monthly plan. That one-time payment is the price on your order. It covers the design and the build. It does not make you the owner of the website.",
        "The first 12 months of hosting, security, and support are included in that payment. After those 12 months, hosting and management is {care} a month. You can cancel that monthly hosting with 30 days’ notice, sent as described in section 18.",
        "If you cancel hosting, or if a hosting payment is unpaid, Serma may take the website offline. The minimum plan length and the early-cancellation charge in section 6 apply to monthly plans only. They do not apply to the one-time build fee. That fee is paid once and is not refunded as unused months.",
        "The website, its design and code, and any domain Serma registers for you stay Serma’s property, the same as in section 13. Paying once does not transfer them to you. You have a license to use the site for your business only while the included hosting lasts, or while you are paying the monthly hosting fee.",
      ],
      draft: true,
    },
    {
      id: "contact",
      heading: "22. Contact",
      paragraphs: ["Questions about these Terms: {email}."],
      draft: true,
    },
  ],
};

const termsEs: LegalDoc = {
  title: "Términos del servicio de sitios web",
  updated: "2026-12-18",
  intro:
    "Estos Términos del servicio de sitios web (“Términos”) son un acuerdo entre Serma Web Design, que opera como Serma (“Serma” o “nosotros”), y el negocio que compra el servicio de sitios web de Serma (“usted” o “el Cliente”). Al aprobar su vista previa y pagar, incluso mediante un pago o enlace de pago de Stripe, usted acepta estos Términos. Enviar el formulario de contacto, armar un plan en nuestro sitio o pedir una vista previa no inicia el servicio y no significa por sí solo que acepta estos Términos.",
  sections: [
    {
      id: "service",
      heading: "1. El servicio y su vista previa gratis",
      paragraphs: [
        "Serma diseña, crea, hospeda y mantiene sitios web para negocios locales, por una cuota mensual. Lo que incluye su plan es lo que mostraba nuestra página de precios o su orden por escrito cuando se inscribió.",
        "Antes de que pague nada, creamos una vista previa de su sitio. Ver la vista previa es gratis y no le obliga a nada. El servicio, y estos Términos, empiezan solo cuando usted aprueba la vista previa y hace su primer pago.",
      ],
      draft: true,
    },
    {
      id: "plans",
      heading: "2. Planes y lo que incluyen",
      paragraphs: [
        "Cada plan (Inicial, Negocio o Crecimiento) incluye las páginas, funciones y cambios mensuales que se indicaban cuando se inscribió. Los cambios son modificaciones de textos y fotos en sus páginas existentes. Los cambios mensuales incluidos no se acumulan al mes siguiente.",
        "Los cambios más grandes, como páginas nuevas, funciones nuevas o un rediseño, no cuentan como cambios. Le decimos el precio antes de hacerlos, nunca después.",
      ],
      draft: true,
    },
    {
      id: "term",
      heading: "3. Duración del plan",
      paragraphs: [
        "Usted elige la duración de su plan al inscribirse. La duración empieza en la fecha de su primer pago.",
      ],
      list: [
        "12 meses: el plan estándar, al precio mensual de su orden.",
        "24 meses: su precio mensual es $10 menos por sitio y queda congelado durante los 24 meses.",
        "Mes a mes: $20 más por sitio cada mes, sin mínimo. Puede cancelar con un aviso de 30 días.",
      ],
      closing: [
        "Cuando termina un plan de 12 o 24 meses, continúa mes a mes al mismo precio mensual, y desde entonces puede cancelar con un aviso de 30 días. El recargo de mes a mes no aplica a un plan que continúa de esta forma.",
      ],
      draft: true,
    },
    {
      id: "payments",
      heading: "4. Pagos e impuestos",
      paragraphs: [
        "Las cuotas mensuales se cobran automáticamente cada mes al método de pago que tenga registrado.",
        "En un plan de 12 o 24 meses puede pagar un año por adelantado: 12 meses de servicio por el precio de 10. Un año pagado por adelantado no se reembolsa si cancela durante ese año, salvo cuando la ley exija un reembolso o cuando Serma termine el servicio por razones que no sean culpa suya; en ese caso le devolvemos los meses no usados.",
        "Los precios están en dólares estadounidenses y no incluyen impuestos sobre las ventas ni otros impuestos. Cuando corresponda, los agregamos a su factura.",
      ],
      draft: true,
    },
    {
      id: "build-fee",
      heading: "5. El pago de creación",
      paragraphs: [
        "Cada sitio web tiene un pago único de creación por el diseño y la construcción. Depende del tamaño de su negocio y de su sitio, y se lo cotizamos por escrito antes de que pague nada. Usted elige cómo pagarlo:",
      ],
      list: [
        "$0 de entrada: el pago de creación se reparte en partes iguales en sus primeros 12 pagos mensuales. Disponible solo en planes de 12 y 24 meses.",
        "3 pagos: el pago de creación se divide en tres pagos iguales, cobrados con sus tres primeros pagos mensuales.",
        "Pago completo: paga todo el pago de creación con su primer pago y recibe un 10% de descuento.",
      ],
      closing: [
        "Si su plan termina antes por cualquier motivo y queda una parte del pago de creación sin pagar, esa parte vence de inmediato. El pago de creación cubre trabajo ya hecho, por lo que no se reembolsa una vez que usted aprobó la vista previa y el sitio está en línea.",
      ],
      draft: true,
    },
    {
      id: "early-cancellation",
      heading: "6. Cancelación anticipada",
      paragraphs: [
        "Si cancela un plan de 12 o 24 meses antes de que termine, vencen los pagos mensuales restantes de esa duración. Por ejemplo, si cancela un plan de 12 meses después de 4 meses, vencen los 8 pagos mensuales restantes. También vence cualquier parte no pagada del pago de creación, como indica la sección 5.",
        "Los planes mes a mes, y los planes de 12 o 24 meses que ya continúan mes a mes, no tienen cargo por cancelación anticipada.",
      ],
      draft: true,
    },
    {
      id: "late-payment",
      heading: "7. Pagos atrasados",
      paragraphs: [
        "Si un pago tiene 10 días de atraso, Serma puede dejar fuera de línea el sitio web y cualquier servicio adicional hasta que la cuenta esté al día. Dejarlos fuera de línea no cancela el servicio ni elimina lo que ya debe.",
      ],
      draft: true,
    },
    {
      id: "addons",
      heading: "8. Servicios adicionales",
      paragraphs: [
        "Los servicios adicionales son extras opcionales con su propio precio mensual. Puede agregar uno en cualquier momento y empieza con su siguiente factura. Puede quitar uno con un aviso de 30 días; termina al cierre de ese mes de facturación. Crecimiento incluye algunos servicios adicionales sin costo extra, como se mostraba cuando se inscribió. Siguen incluidos solo mientras esté en Crecimiento.",
      ],
      list: [
        "Google Ads: la cuota mensual paga para que configuremos y manejemos sus anuncios. Su presupuesto de anuncios va aparte y lo paga usted directamente a Google. Acordamos el presupuesto con usted primero y nunca lo gastamos sin su aprobación.",
        "Publicaciones en redes: el número de publicaciones de su servicio es por mes y no se acumula.",
        "Respuesta a llamadas perdidas: los textos se envían en su nombre solo a personas que llamaron a su negocio. Usted acepta usarlo solo para responder a esas llamadas y cumplir las leyes de mensajes de texto que le apliquen. Los mensajes de texto de negocios requieren registro con los operadores (A2P 10DLC); los operadores deciden la aprobación y los plazos, y sus cargos, si los hay, se le trasladan al costo. Quien responda STOP no vuelve a recibir textos.",
        "Perfil de Google y “Que la IA lo recomiende”: hacemos el trabajo mensual descrito para estos servicios, pero Google y las empresas detrás de los asistentes de IA deciden lo que muestran. Nadie puede garantizar una posición, un lugar ni una mención.",
      ],
      draft: true,
    },
    {
      id: "extra-sites",
      heading: "9. Más de un local",
      paragraphs: [
        "Cada sitio web adicional tiene su propio plan y su propio pago de creación. El precio más bajo del segundo sitio y los siguientes aplica mientras el plan de su primer sitio esté activo. Si el plan del primer sitio termina, cada sitio restante pasa al precio mensual normal de su plan a partir de la siguiente factura.",
      ],
      draft: true,
    },
    {
      id: "one-time-extras",
      heading: "10. Logo renovado y sesión de fotos",
      paragraphs: [
        "Estos son extras de un solo pago, que se cobran una vez junto con el pago de creación, salvo que acordemos otra cosa por escrito.",
      ],
      list: [
        "Logo renovado: diseñamos un logo nuevo o renovado e incluimos hasta dos rondas de cambios. Una vez pagado, el logo final es suyo y recibe sus archivos, y puede seguir usándolo aunque termine su servicio de sitio web. Serma puede mostrarlo en su portafolio.",
        "Sesión de fotos profesional: programamos una sesión en su negocio a una hora que le convenga. Puede cambiarla una vez sin costo con al menos 24 horas de aviso; los cambios posteriores o las ausencias pueden cobrarse al costo que tengamos. Los viajes fuera de nuestra zona habitual se cotizan antes de reservar. Una vez pagada, puede usar las fotos entregadas para su negocio, en cualquier medio y por el tiempo que quiera, incluso después de que termine su servicio de sitio web. Serma conserva los derechos de autor y puede mostrar las fotos en su portafolio.",
      ],
      closing: ["Los extras de un solo pago no se reembolsan una vez entregado el trabajo."],
      draft: true,
    },
    {
      id: "referrals",
      heading: "11. Recompensas por recomendar",
      paragraphs: [
        "Si es cliente de Serma con su cuenta al día y recomienda un negocio que se hace cliente de Serma, ese negocio recibe $100 de descuento en su pago de creación y usted recibe gratis un mes de la cuota de su plan mensual. El mes gratis se acredita en su siguiente factura después de que el negocio recomendado haga su primer pago mensual.",
        "Cada negocio nuevo cuenta una sola vez, y solo para el primer cliente que lo recomendó. No puede recomendarse a sí mismo ni a otro local de su propio negocio. Las recompensas no tienen valor en efectivo ni se cambian por dinero. No hay límite de negocios que puede recomendar. Serma puede cambiar o terminar el programa para recomendaciones futuras actualizando estos Términos; las recompensas ya ganadas se mantienen.",
      ],
      draft: true,
    },
    {
      id: "content",
      heading: "12. Su contenido",
      paragraphs: [
        "Usted confirma que tiene derecho a usar los textos, fotos, logos y demás material que nos entrega, y que la información de su negocio en el sitio es correcta. Usted es responsable de ese material. Si un tercero presenta un reclamo sobre él, acepta cubrir los costos razonables de Serma para atender ese reclamo.",
        "Serma puede mostrar su sitio web en su portafolio. Si prefiere que no lo hagamos, escríbanos y lo quitamos.",
      ],
      draft: true,
    },
    {
      id: "ownership",
      heading: "13. Propiedad y licencia",
      paragraphs: [
        "El sitio web, su diseño y su código, y cualquier dominio que Serma registre para usted, siguen siendo propiedad de Serma en todo momento. Eso no cambia después de que termine la duración de su plan, después de que la cuenta se pague por completo, ni si el servicio continúa mes a mes.",
        "Usted recibe una licencia para usar el sitio web en su negocio solo mientras esté pagando el servicio. Si deja de pagar, o si cancela, esa licencia termina, el sitio queda fuera de línea y nada se le transfiere, salvo un logo renovado o una sesión de fotos según la sección 10.",
        "Una compra o transferencia del sitio web, del diseño, del código o del dominio ocurre únicamente mediante un acuerdo escrito y un precio por separado. Estos Términos no le dan ningún derecho a ser propietario de esas cosas ni a tomarlas.",
      ],
      draft: true,
    },
    {
      id: "domains",
      heading: "14. Dominios",
      paragraphs: [
        "Si Serma registra un dominio para usted, ese dominio sigue siendo propiedad de Serma. No se le transfiere cuando termina la duración de su plan ni cuando la cuenta se paga por completo. Cualquier transferencia requeriría un acuerdo escrito y un precio por separado, como se describe en la sección 13.",
      ],
      draft: true,
    },
    {
      id: "results",
      heading: "15. Resultados y servicios de terceros",
      paragraphs: [
        "Creamos su sitio y manejamos sus servicios adicionales para ayudarle a que lo encuentren y a conseguir más clientes, pero los resultados dependen de su mercado, su competencia y su negocio. No garantizamos ningún número de llamadas, prospectos, citas, reseñas, posiciones ni ingresos.",
        "Algunas partes del servicio dependen de otras empresas, como Google, los operadores telefónicos y los proveedores de hospedaje y de pagos. Serma no es responsable de sus fallas, decisiones o cambios de políticas, pero haremos lo razonablemente posible para que su sitio y sus servicios sigan funcionando.",
      ],
      draft: true,
    },
    {
      id: "prices",
      heading: "16. Cambios de precio",
      paragraphs: [
        "Su precio mensual no cambia durante su plan de 12 o 24 meses. Después, o en un plan mes a mes, Serma puede cambiar los precios con al menos 30 días de aviso por escrito. Usted puede cancelar antes de que empiece el nuevo precio.",
      ],
      draft: true,
    },
    {
      id: "liability",
      heading: "17. Límites de responsabilidad",
      paragraphs: [
        "Prestamos el servicio con cuidado y habilidad razonables. Fuera de eso, y en la medida que la ley lo permita, el servicio se presta “tal cual”, y Serma no es responsable de pérdidas indirectas, incidentales o consecuentes, como ganancias o negocios perdidos. La responsabilidad total de Serma por cualquier reclamo relacionado con el servicio se limita a lo que usted le pagó a Serma en los tres meses anteriores al reclamo.",
      ],
      draft: true,
    },
    {
      id: "cancel",
      heading: "18. Cómo cancelar",
      paragraphs: ["Envíe su solicitud de cancelación a Serma por correo a {email}."],
      list: [
        "Planes de 12 y 24 meses: aplica la sección 6 hasta que termine la duración del plan.",
        "Planes mes a mes, y planes que ya continúan mes a mes: aviso de 30 días.",
      ],
      closing: [
        "Si cancela, el sitio web y los servicios adicionales quedan fuera de línea y nada se le transfiere, salvo lo que la sección 10 dice que es suyo o puede seguir usando (su logo renovado y su sesión de fotos). Eso incluye el diseño, el código y cualquier dominio registrado por Serma.",
      ],
      draft: true,
    },
    {
      id: "changes",
      heading: "19. Cambios a estos Términos",
      paragraphs: [
        "Podemos actualizar estos Términos. Si un cambio afecta a los clientes actuales, le escribimos al menos 30 días antes de que entre en vigor. Los cambios no modifican el precio ni la duración de un plan que ya tiene.",
      ],
      draft: true,
    },
    {
      id: "law",
      heading: "20. Ley aplicable",
      paragraphs: [
        "Estos Términos se rigen por las leyes del Estado de Texas, sin tener en cuenta sus normas sobre conflicto de leyes.",
      ],
      draft: true,
    },
    {
      id: "pay-once",
      heading: "21. Creaciones de pago único anteriores",
      paragraphs: [
        "Esta sección aplica solo a clientes que compraron una creación de sitio web de pago único antes de diciembre de 2026. Ya no ofrecemos creaciones de pago único.",
        "Usted puede pagar una vez por el diseño y la creación, en lugar de un plan mensual. Ese pago único es el precio de su pedido. Cubre el diseño y la creación. No lo convierte en dueño del sitio web.",
        "Los primeros 12 meses de hospedaje, seguridad y soporte están incluidos en ese pago. Después de esos 12 meses, el hospedaje y la administración cuestan {care} al mes. Puede cancelar ese hospedaje mensual con un aviso de 30 días, enviado como se describe en la sección 18.",
        "Si cancela el hospedaje, o si un pago de hospedaje no se realiza, Serma puede dejar el sitio web fuera de línea. La duración mínima del plan y el cargo por cancelación anticipada de la sección 6 aplican solo a los planes mensuales. No aplican al pago único de la creación. Ese pago se hace una vez y no se devuelve como meses no usados.",
        "El sitio web, su diseño y su código, y cualquier dominio que Serma registre para usted, siguen siendo propiedad de Serma, igual que en la sección 13. Pagar una vez no se los transfiere. Usted tiene una licencia para usar el sitio en su negocio solo mientras dure el hospedaje incluido, o mientras esté pagando la cuota mensual de hospedaje.",
      ],
      draft: true,
    },
    {
      id: "contact",
      heading: "22. Contacto",
      paragraphs: ["Preguntas sobre estos Términos: {email}."],
      draft: true,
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
      paragraphs: ["We do not guarantee any specific number of leads, calls, bookings, reviews, rankings, or revenue."],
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
