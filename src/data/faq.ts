import type { L10n } from "@/i18n/types";

/**
 * Pricing FAQ, grouped in the order an owner's doubts arrive: "is this for me?",
 * "what does it cost and what's the risk?", "what happens after?", and finally
 * "why now?". Voice: calm and plain. Each answer opens with the reassurance
 * ("Yes." / "No." / "Not at all."), then the proof, then one gentle next step.
 *
 * RULE: every answer restates only what the site already promises (pricing.ts, the
 * dictionary, the preview pop-up, the Terms). The monthly plan's minimum term and early-exit
 * cost are stated plainly here on purpose: no one should learn about them at signing.
 *
 * PRICES: never type a price here. Use the tokens from `priceTokens()` in pricing.ts
 * ({foundation}, {local}, {partner}, {care}, {term}); PricingFaq fills them, so the FAQ always matches the cards.
 */
export type FaqGroupId = "start" | "money" | "after" | "why";

export type FaqItem = {
  id: string;
  group: FaqGroupId;
  q: L10n;
  a: L10n;
};

export const FAQ_HEADING: L10n = {
  en: "Questions? Calm, straight answers.",
  es: "¿Preguntas? Respuestas claras, sin rodeos.",
};

export const FAQ_GROUPS: { id: FaqGroupId; label: L10n }[] = [
  { id: "start", label: { en: "Before you start", es: "Antes de empezar" } },
  { id: "money", label: { en: "Price and peace of mind", es: "Precio y tranquilidad" } },
  { id: "after", label: { en: "After you go live", es: "Cuando su sitio ya está en línea" } },
  { id: "why", label: { en: "Why us, and why now", es: "Por qué nosotros, y por qué ahora" } },
];

export const FAQ_ITEMS: FaqItem[] = [
  /* ---------------- Before you start ---------------- */
  {
    id: "need-a-site",
    group: "start",
    q: {
      en: "I already have Instagram or Facebook. Do I really need a website?",
      es: "Ya tengo Instagram o Facebook. ¿De verdad necesito un sitio web?",
    },
    a: {
      en: "Keep Instagram and Facebook. You don’t own them, and customers can’t easily find your hours, prices, or number there. A website shows up when people search, puts your number one tap away, and turns those visits into calls.",
      es: "Quédese con Instagram y Facebook. Esas cuentas no son suyas, y ahí al cliente le cuesta encontrar su horario, sus precios o su número. Un sitio web aparece cuando lo buscan, deja su número a un toque y convierte esas visitas en llamadas.",
    },
  },
  {
    id: "not-techy",
    group: "start",
    q: {
      en: "I’m not good with tech. Is that a problem?",
      es: "No me llevo bien con la tecnología. ¿Eso es un problema?",
    },
    a: {
      en: "Not at all. You never touch a setting. Your part is a 15-minute call and a few phone photos. We write, design, and set everything up. You say yes or tell us what to change.",
      es: "Para nada. Usted no tiene que tocar ninguna configuración. Su parte es una plática de 15 minutos y unas fotos. Nosotros escribimos, diseñamos y dejamos todo listo. Usted dice que sí o nos dice qué cambiar.",
    },
  },
  {
    id: "too-busy",
    group: "start",
    q: {
      en: "I barely have time to run my business. How much of my time does this take?",
      es: "Apenas tengo tiempo para mi negocio. ¿Cuánto tiempo me va a quitar?",
    },
    a: {
      en: "About 15 minutes: one call, plus a few photos when it suits you. We do the rest while you keep working.",
      es: "Unos 15 minutos: una llamada y unas fotos cuando le quede bien. Nosotros hacemos lo demás mientras usted trabaja.",
    },
  },
  {
    id: "my-business",
    group: "start",
    q: {
      en: "Do you work with businesses like mine?",
      es: "¿Trabajan con negocios como el mío?",
    },
    a: {
      en: "If people search for you and call or book, yes. Barbershops, restaurants, food trucks, contractors, and more. See “Our work” for examples.",
      es: "Si la gente lo busca y le llama o le agenda, sí. Barberías, restaurantes, food trucks, contratistas y más. Vea ejemplos en “Nuestro trabajo”.",
    },
  },
  {
    id: "burned-before",
    group: "start",
    q: {
      en: "I got burned by a web designer before. Why would this be different?",
      es: "Ya me fue mal con un diseñador web. ¿Por qué esto sería diferente?",
    },
    a: {
      en: "You see the finished site before you pay. Your price is written down before you commit. A real person replies within one business day. If you don’t love it, you don’t pay.",
      es: "Usted ve el sitio terminado antes de pagar. Su precio queda por escrito antes de comprometerse. Una persona real le responde en un día hábil. Si no le encanta, no paga.",
    },
  },
  {
    id: "free-preview",
    group: "start",
    q: {
      en: "Is the free preview really free?",
      es: "¿La vista previa gratis de verdad es gratis?",
    },
    a: {
      en: "Yes. No card, no contract, no catch. Tell us about your business and we design your homepage for free. Love it? We build the rest. Not for you? You owe nothing.",
      es: "Sí. Sin tarjeta, sin contrato y sin trampa. Cuéntenos de su negocio y le diseñamos su página de inicio gratis. ¿Le encanta? Hacemos el resto. ¿No es para usted? No debe nada.",
    },
  },

  /* ---------------- Price and peace of mind ---------------- */
  {
    id: "catch",
    group: "money",
    q: {
      en: "You don’t charge until I approve? What’s the catch?",
      es: "¿No cobran hasta que yo apruebe? ¿Cuál es la trampa?",
    },
    a: {
      en: "There isn’t one. You see the finished site first. Your first payment is due the day you say yes. If you don’t love it, you owe nothing.",
      es: "No hay ninguna. Primero ve el sitio terminado. Su primer pago se cobra el día que dice que sí. Si no le encanta, no debe nada.",
    },
  },
  {
    id: "from",
    group: "money",
    q: {
      en: "Is the monthly price everything I pay?",
      es: "¿El precio mensual es todo lo que pago?",
    },
    a: {
      en: "Almost. Foundation is {foundation}/mo, Local Growth {local}/mo, and Revenue Partner {partner}/mo, plus a one-time build fee quoted for your business. One contractor job, six repeat haircuts, or 15 repeat food orders covers the month.",
      es: "Casi. Fundación cuesta {foundation}/mes, Crecimiento Local {local}/mes y Socio de Ingresos {partner}/mes, más un pago único por hacer el sitio, cotizado para su negocio. Con un trabajo de contratista, seis cortes que se repiten o 15 pedidos de comida, ya cubrió el mes.",
    },
  },
  {
    id: "monthly-includes",
    group: "money",
    q: {
      en: "What does the monthly price include?",
      es: "¿Qué incluye el precio mensual?",
    },
    a: {
      en: "Hosting, domain, security, help from a real person, and the edits in your plan. Building the site is a separate one-time fee, quoted for your business. First payment is due when you approve the finished site.",
      es: "Hospedaje, dominio, seguridad, ayuda de una persona real y los cambios de su plan. Hacer el sitio es un pago único aparte, cotizado para su negocio. El primer pago se cobra cuando usted aprueba el sitio terminado.",
    },
  },
  {
    id: "term",
    group: "money",
    q: {
      en: "Is there a contract? How long do I have to stay?",
      es: "¿Hay contrato? ¿Cuánto tiempo tengo que quedarme?",
    },
    a: {
      en: "You choose. Standard is {term} months. 24 months is $10 less a month per site, locked in. Month to month is $20 more a month per site, cancel with 30 days’ notice. Length starts on your first payment. After a {term}- or 24-month plan, it continues month to month at the same price. Leave early and you pay the months that are left.",
      es: "Usted elige. El plan normal es de {term} meses. Con 24 meses paga $10 menos al mes por sitio, y el precio queda fijo. Mes a mes cuesta $20 más al mes por sitio, y puede cancelar con 30 días de aviso. El plazo empieza en su primer pago. Al terminar un plan de {term} o 24 meses, sigue mes a mes al mismo precio. Si se va antes, paga los meses que falten.",
    },
  },
  {
    id: "build-fee",
    group: "money",
    q: {
      en: "How much is the one-time build fee?",
      es: "¿Cuánto cuesta el pago único por hacer el sitio?",
    },
    a: {
      en: "It depends on pages, services, photos, and extras like booking. A food truck with one menu costs less than a salon with ten services. We quote the exact amount before you commit. You pay once, after you approve the finished site.",
      es: "Depende de las páginas, los servicios, las fotos y extras como citas. Un food truck con un menú cuesta menos que un salón con diez servicios. Le damos el monto exacto antes de que se comprometa. Se paga una vez, después de que usted aprueba el sitio terminado.",
    },
  },
  {
    id: "add-later",
    group: "money",
    q: {
      en: "Can I add or remove extras later?",
      es: "¿Puedo agregar o quitar extras después?",
    },
    a: {
      en: "Yes. Start with what you need, then add extras whenever you’re ready. Each one is a flat monthly price. If extras cost more than the next plan, we switch you so you never pay more than you have to.",
      es: "Sí. Empiece con lo que necesita y agregue extras cuando quiera. Cada uno tiene un precio mensual fijo. Si los extras cuestan más que el siguiente plan, lo cambiamos para que nunca pague de más.",
    },
  },
  {
    id: "review-engine",
    group: "money",
    q: {
      en: "What do the automatic Google review texts do?",
      es: "¿Qué hacen los mensajes automáticos de reseña en Google?",
    },
    a: {
      en: "Happy customers get an automatic text to leave a Google review after a visit. Steady 5-star reviews help new people pick you on Maps. Local Growth and Revenue Partner include it. Foundation can add it for $75 a month. Nobody can promise a ranking.",
      es: "Después de una visita, el cliente contento recibe un mensaje automático para dejar una reseña en Google. Las reseñas de 5 estrellas ayudan a que la gente nueva lo elija en Maps. Crecimiento Local y Socio de Ingresos lo incluyen. En Fundación puede agregarlo por $75 al mes. Nadie puede prometer una posición.",
    },
  },
  {
    id: "referral",
    group: "money",
    q: { en: "Do you reward referrals?", es: "¿Dan recompensas por recomendar?" },
    a: {
      en: "Yes. Refer a business: once they sign up, you get 1 month free and they get 1 month free. No limit. Text us their name and number, or tell them to mention you.",
      es: "Sí. Recomiéndenos un negocio: en cuanto se inscriba, usted recibe 1 mes gratis y ellos también. Sin límite. Mándenos su nombre y número, o dígales que lo mencionen a usted.",
    },
  },
  {
    id: "one-time-extras",
    group: "money",
    q: { en: "Can you do my logo and photos too?", es: "¿También pueden hacer mi logo y mis fotos?" },
    a: {
      en: "Yes. A logo refresh is $249 and a photo shoot at your business is $399, paid once with your build fee. Real photos and a sharp logo help more visitors call.",
      es: "Sí. Un logo renovado cuesta $249 y una sesión de fotos en su negocio cuesta $399. Se pagan una vez, junto con el sitio. Fotos reales y un logo nítido ayudan a que más gente llame.",
    },
  },
  {
    id: "dont-like-it",
    group: "money",
    q: {
      en: "What if I don’t like the preview?",
      es: "¿Y si no me gusta la vista previa?",
    },
    a: {
      en: "Tell us what to change, and we change it. If you still don’t love it, you owe nothing: no first payment, no {term}-month plan. The {term} months start on your first payment, due only when you approve.",
      es: "Díganos qué cambiar, y lo cambiamos. Si aun así no le encanta, no debe nada: ni el primer pago, ni el plan de {term} meses. Los {term} meses empiezan en su primer pago, que solo se cobra cuando usted aprueba.",
    },
  },
  {
    id: "which-package",
    group: "money",
    q: {
      en: "Which package is right for me?",
      es: "¿Qué paquete me conviene?",
    },
    a: {
      en: "Foundation ({foundation}/mo) is a High-Converting Website plus Missed-Call Text-Back. Local Growth ({local}/mo) adds 5-Star Google Reviews, Repeat-Client Reminders, and a monthly performance check-in. Revenue Partner ({partner}/mo) adds Slow-Day Promo Blasts and QR Loyalty Rewards. Each plan has a one-time build fee quoted for your business. Not sure? Request the free preview and we’ll tell you which one fits.",
      es: "Fundación ({foundation}/mes) es un Sitio Web Que Trae Clientes, más Mensaje por Llamada Perdida. Crecimiento Local ({local}/mes) suma Reseñas de 5 Estrellas, Recordatorios Para Regresar y una revisión mensual de resultados. Socio de Ingresos ({partner}/mes) suma Promos Para Días Flojos y Tarjeta de Lealtad QR. Cada plan lleva un pago único por hacer el sitio, cotizado para su negocio. ¿No está seguro? Pida la vista previa gratis y le decimos cuál le conviene.",
    },
  },
  {
    id: "seven-days",
    group: "money",
    q: {
      en: "How fast will my site be ready?",
      es: "¿Qué tan rápido estará listo mi sitio?",
    },
    a: {
      en: "Ready to review within 7 days of our 15-minute call, once we have your details and photos. If it isn’t, your first month is free. It goes live as soon as you say yes.",
      es: "Listo para revisar a más tardar 7 días después de nuestra plática de 15 minutos, cuando ya tengamos sus datos y fotos. Si no lo está, su primer mes es gratis. Sale en línea en cuanto usted diga que sí.",
    },
  },
  {
    id: "revisions",
    group: "money",
    q: {
      en: "How do revisions work?",
      es: "¿Cómo funcionan los cambios?",
    },
    a: {
      en: "Text or email us what to change. You never log in. Foundation and Local Growth include monthly updates. Revenue Partner includes priority edits.",
      es: "Mándenos por mensaje o correo lo que hay que cambiar. Usted no tiene que entrar a ningún sistema. Fundación y Crecimiento Local incluyen cambios mensuales. Socio de Ingresos incluye cambios prioritarios.",
    },
  },
  {
    id: "vs-agency",
    group: "money",
    q: {
      en: "Agencies charge thousands. Why are you less? Is the quality lower?",
      es: "Las agencias cobran miles. ¿Por qué ustedes cobran menos? ¿La calidad es menor?",
    },
    a: {
      en: "No. Look at “Our work”, or get your free preview. Agencies bill for meetings and hourly changes, often thousands before launch. We use flat packages, and you pay only after you approve the finished site.",
      es: "No. Vea “Nuestro trabajo” o pida su vista previa gratis. Las agencias cobran reuniones y cambios por hora, a menudo miles antes de salir en línea. Nosotros usamos paquetes de precio fijo, y usted paga solo después de aprobar el sitio terminado.",
    },
  },

  /* ---------------- After you go live ---------------- */
  {
    id: "google",
    group: "after",
    q: {
      en: "Will customers find me on Google?",
      es: "¿Los clientes me van a encontrar en Google?",
    },
    a: {
      en: "You get a clear site with your number one tap away, plus a Google Business Profile set up or polished. Local Growth and Revenue Partner add automatic review texts. We won’t promise the #1 spot. We will make you look like the best choice when people find you.",
      es: "Usted recibe un sitio claro, con su número a un toque, y su perfil de Google creado o arreglado. Crecimiento Local y Socio de Ingresos suman mensajes automáticos de reseña. No le prometemos el primer lugar. Sí hacemos que se vea como la mejor opción cuando lo encuentren.",
    },
  },
  {
    id: "google-profile",
    group: "after",
    q: {
      en: "What is the free Google profile makeover?",
      es: "¿Qué es la renovación gratis del perfil de Google?",
    },
    a: {
      en: "It’s what people see in Google Maps, often before they visit a website. With every package we create it or clean it up: photos, hours, services, and a link to your new site.",
      es: "Es lo que la gente ve en Google Maps, muchas veces antes de entrar a un sitio. Con cada paquete lo creamos o lo arreglamos: fotos, horario, servicios y un enlace a su sitio nuevo.",
    },
  },
  {
    id: "phones",
    group: "after",
    q: {
      en: "Will it work well on phones?",
      es: "¿Va a funcionar bien en celulares?",
    },
    a: {
      en: "Yes. We design for phones first. It loads fast, and tap-to-call stays on every screen.",
      es: "Sí. Lo diseñamos primero para el celular. Carga rápido, y el botón para llamar está en cada pantalla.",
    },
  },
  {
    id: "updates",
    group: "after",
    q: {
      en: "What if I need to change something later, like prices or hours?",
      es: "¿Y si después necesito cambiar algo, como precios u horario?",
    },
    a: {
      en: "Text or email us the change. You never log in. Foundation and Local Growth include monthly updates. Revenue Partner includes priority edits. If something is outside your plan, we tell you the price first.",
      es: "Mándenos el cambio por mensaje o correo. Usted no tiene que entrar a ningún sistema. Fundación y Crecimiento Local incluyen cambios mensuales. Socio de Ingresos incluye cambios prioritarios. Si algo queda fuera de su plan, le decimos el precio primero.",
    },
  },
  {
    id: "ownership",
    group: "after",
    q: {
      en: "Do I own my domain and my photos?",
      es: "¿El dominio y mis fotos son míos?",
    },
    a: {
      en: "Photos you give us stay yours. The website, design, code, and any domain we register stay with Serma Web Design. Paying the build fee does not change that. You can use the site while your plan is active. If you cancel, the site goes offline and nothing transfers, unless a written buyout says otherwise.",
      es: "Las fotos que usted nos entrega siguen siendo suyas. El sitio, el diseño, el código y cualquier dominio que registremos siguen siendo de Serma Web Design. Pagar por hacer el sitio no cambia eso. Usted puede usar el sitio mientras su plan esté activo. Si cancela, el sitio se apaga y nada se le transfiere, salvo que haya una compra por escrito.",
    },
  },
  {
    id: "languages",
    group: "after",
    q: {
      en: "Can my site be in English and Spanish?",
      es: "¿Mi sitio puede estar en inglés y en español?",
    },
    a: {
      en: "Yes. Local Growth and Revenue Partner include the whole site in English and Spanish. Foundation is in English, and you can add bilingual customer inquiries.",
      es: "Sí. Crecimiento Local y Socio de Ingresos incluyen el sitio completo en inglés y en español. Fundación está en inglés, y puede agregar consultas de clientes en ambos idiomas.",
    },
  },
  {
    id: "privacy",
    group: "after",
    q: {
      en: "Is my information safe with you?",
      es: "¿Mi información está segura con ustedes?",
    },
    a: {
      en: "Yes. This site uses no cookies, no trackers and no mailing list, and we never sell data. The details you send us are used to reply to you, nothing else.",
      es: "Sí. Este sitio no usa cookies, rastreadores ni listas de correo, y nunca vendemos datos. Los datos que nos envía se usan para contestarle, nada más.",
    },
  },

  /* ---------------- Why us, and why now ---------------- */
  {
    id: "more-customers",
    group: "why",
    q: {
      en: "Will a website really bring me more customers?",
      es: "¿De verdad un sitio web me va a traer más clientes?",
    },
    a: {
      en: "Most customers look you up before they call. If they can’t find you, they call someone else. A clear, fast site with your number one tap away gives them a reason to pick you. We can’t promise a number. We build every page to make your phone ring.",
      es: "La mayoría de los clientes lo buscan antes de llamar. Si no lo encuentran, le llaman a otro. Un sitio claro y rápido, con su número a un toque, les da una razón para elegirlo a usted. No podemos prometer una cifra. Cada página la hacemos para que su teléfono suene.",
    },
  },
  {
    id: "why-now",
    group: "why",
    q: {
      en: "Why not wait until things slow down?",
      es: "¿Por qué no esperar a que las cosas se calmen?",
    },
    a: {
      en: "People are searching for what you do today. Every week without a site sends some of them to a competitor. The preview is free, you pay only when you love the finished site, and it’s ready to review within 7 days.",
      es: "Hoy mismo hay gente buscando lo que usted hace. Cada semana sin sitio manda a algunos con la competencia. La vista previa es gratis, usted paga solo cuando le encanta el sitio terminado, y está listo para revisar en 7 días.",
    },
  },
  {
    id: "next-step",
    group: "why",
    q: {
      en: "Okay, I’m interested. What happens next?",
      es: "Bien, me interesa. ¿Qué sigue?",
    },
    a: {
      en: "Leave your name and number in the form. We call or text within one business day for a 15-minute chat. No card, no pressure. Then you see your site before you pay a cent.",
      es: "Deje su nombre y número en el formulario. Le llamamos o le mandamos un mensaje en un día hábil para una plática de 15 minutos. Sin tarjeta, sin presión. Luego usted ve su sitio antes de pagar un centavo.",
    },
  },
];
