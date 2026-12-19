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
  es: "¿Preguntas? Respuestas claras y tranquilas.",
};

export const FAQ_GROUPS: { id: FaqGroupId; label: L10n }[] = [
  { id: "start", label: { en: "Before you start", es: "Antes de empezar" } },
  { id: "money", label: { en: "Price and peace of mind", es: "Precio y tranquilidad" } },
  { id: "after", label: { en: "After you go live", es: "Después de publicar" } },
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
      en: "Your social pages are great for showing your work, keep them. But you don’t own them, and customers can’t easily find your hours, prices or a way to reach you there. A website shows up when people search for you, puts your number one tap away, and doesn’t change when an app changes its rules. Your socials bring people in; your website turns them into calls.",
      es: "Sus redes son buenas para mostrar su trabajo, consérvelas. Pero no son suyas, y ahí al cliente le cuesta encontrar su horario, sus precios o cómo contactarlo. Un sitio web aparece cuando lo buscan, deja su número a un toque y no cambia cuando una aplicación cambia sus reglas. Las redes atraen a la gente; su sitio web la convierte en llamadas.",
    },
  },
  {
    id: "not-techy",
    group: "start",
    q: {
      en: "I’m not good with tech. Is that a problem?",
      es: "No soy bueno con la tecnología. ¿Es un problema?",
    },
    a: {
      en: "Not at all, and you’re in good company. You never touch a setting. Your part is a 15-minute call and a few photos from your phone. We write every word, design every page and set everything up. When it’s ready, we send you a link and you simply say yes or tell us what to change.",
      es: "Para nada, y no es el único. Usted nunca toca una configuración. Su parte es una llamada de 15 minutos y unas fotos de su teléfono. Nosotros escribimos cada palabra, diseñamos cada página y dejamos todo listo. Cuando esté terminado, le mandamos un enlace y usted solo dice que sí o qué cambiar.",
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
      en: "About 15 minutes. That’s the call where you tell us about your business, plus snapping a few photos when it suits you. No meetings, no homework, no forms to fill. We do the rest while you keep working.",
      es: "Unos 15 minutos. Es la llamada en la que nos cuenta de su negocio, más tomar unas fotos cuando le quede bien. Sin reuniones, sin tareas, sin formularios. Nosotros hacemos lo demás mientras usted sigue trabajando.",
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
      en: "If your business runs on customers, yes. Food trucks, barbershops, beauty salons, restaurants, contractors, cleaners, auto shops: if people search for you and call or book, we build for you. Scroll up to “Our work” to see a few demo sites.",
      es: "Si su negocio vive de sus clientes, sí. Food trucks, barberías, salones de belleza, restaurantes, contratistas, limpieza, talleres: si la gente lo busca y le llama o hace cita, lo construimos para usted. Suba a “Nuestro trabajo” para ver algunos sitios de demostración.",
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
      en: "We hear this a lot, and it’s exactly why we work this way. You see your finished site before you pay anything. Your price is agreed and written down before you commit. And a real person replies within one business day. If we don’t deliver something you love, you don’t pay.",
      es: "Lo escuchamos mucho, y por eso trabajamos así. Usted ve su sitio terminado antes de pagar nada. Su precio se acuerda y queda por escrito antes de comprometerse. Y una persona real le responde en un día hábil. Si no le entregamos algo que le encante, no paga.",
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
      en: "Yes. No card, no contract, no catch. Tell us about your business in one minute and we design your homepage for free. Love it? We build the rest. Not for you? You owe nothing, and we part as friends.",
      es: "Sí. Sin tarjeta, sin contrato y sin trampa. Cuéntenos de su negocio en un minuto y diseñamos su página de inicio gratis. ¿Le encanta? Hacemos el resto. ¿No es para usted? No debe nada, y quedamos como amigos.",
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
      en: "There isn’t one. We’re confident enough in our work to let you see it first. You get the finished site, you check every page, and your first payment is only due the day you say yes. If you don’t love it, you walk away and owe nothing. The only risk here is ours.",
      es: "No hay ninguna. Confiamos tanto en nuestro trabajo que le dejamos verlo primero. Recibe el sitio terminado, revisa cada página y su primer pago se cobra hasta el día en que dice que sí. Si no le encanta, se va sin deber nada. El único riesgo aquí es nuestro.",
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
      en: "Almost. Foundation is {foundation} a month, Local Growth is {local} a month and Revenue Partner is {partner} a month. On top of that there is a one-time build fee for designing and building your site. That fee is different for every business, because it depends on how big your business is and how much you want on your site. We quote it before you commit to anything. One contractor job, six repeat haircuts, or 15 repeat food orders pays for the month.",
      es: "Casi. Fundación cuesta {foundation} al mes, Crecimiento Local {local} al mes y Socio de Ingresos {partner} al mes. Además hay un pago único de creación por diseñar y construir su sitio. Ese pago es diferente para cada negocio, porque depende del tamaño de su negocio y de lo que quiera en su sitio. Se lo cotizamos antes de que se comprometa a nada. Un trabajo de contratista, seis cortes repetidos o 15 pedidos de comida repetidos pagan el mes.",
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
      en: "Your monthly price covers the website in your package and keeping it running: hosting, your domain, security, a real person when you need help, and the edits your plan includes. Designing and building the site is a separate one-time build fee, quoted for your business. There is no hourly billing. Your first payment is due when you approve your finished site.",
      es: "Su precio mensual cubre el sitio de su paquete y mantenerlo funcionando: el hospedaje, su dominio, la seguridad, una persona real cuando necesite ayuda y los cambios que incluye su plan. Diseñar y construir el sitio es un pago único de creación aparte, cotizado para su negocio. No hay cobro por hora. Su primer pago se cobra cuando aprueba su sitio terminado.",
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
      en: "You choose. The standard plan is {term} months. Pick 24 months and you pay $10 less a month per site, locked in. Or go month to month for $20 more a month per site and cancel any time with 30 days’ notice. Plan lengths start on the date of your first payment, and when a {term}- or 24-month plan ends it simply continues month to month at the same price. If you leave a {term}- or 24-month plan early, you pay the months that are left. We’d rather tell you now than surprise you later.",
      es: "Usted elige. El plan estándar es de {term} meses. Con 24 meses paga $10 menos al mes por sitio, con el precio congelado. O vaya mes a mes por $20 más al mes por sitio y cancele cuando quiera con un aviso de 30 días. La duración empieza en la fecha de su primer pago, y cuando termina un plan de {term} o 24 meses simplemente sigue mes a mes al mismo precio. Si deja un plan de {term} o 24 meses antes de tiempo, paga los meses que falten. Preferimos decírselo ahora y no sorprenderlo después.",
    },
  },
  {
    id: "build-fee",
    group: "money",
    q: {
      en: "How much is the one-time build fee?",
      es: "¿Cuánto cuesta el pago único de creación?",
    },
    a: {
      en: "It depends on your business, so it varies from one business to the next. What moves it: how many pages you need, how many services, prices or menu items we write up, how many photos we lay out, and features like online booking or ordering. A food truck with one menu costs less to build than a salon with ten services and online booking. We tell you the exact amount before you commit, it is paid once, and you still only pay after you’ve seen and approved the finished site.",
      es: "Depende de su negocio, así que varía de un negocio a otro. Lo que lo mueve: cuántas páginas necesita, cuántos servicios, precios o platillos redactamos, cuántas fotos acomodamos y funciones como citas o pedidos en línea. Un food truck con un solo menú cuesta menos que un salón con diez servicios y citas en línea. Le damos el monto exacto antes de que se comprometa, se paga una sola vez, y aun así solo paga después de ver y aprobar el sitio terminado.",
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
      en: "Yes. Start with what you need today and add extras like texts to bring past customers back, automatic Google review texts, QR loyalty rewards, a text when you miss a call, slow-day promos, or English and Spanish customer inquiries whenever you’re ready. Each one is a flat monthly price. If your extras add up to more than the next plan, we’ll tell you and switch you, so you never pay more than you have to.",
      es: "Sí. Empiece con lo que necesita hoy y agregue extras como mensajes para que vuelvan sus clientes, mensajes automáticos de reseña en Google, recompensas QR, un mensaje cuando pierde una llamada, promociones para días flojos o consultas de clientes en inglés y español cuando quiera. Cada uno tiene un precio mensual fijo. Si sus extras suman más que el siguiente plan, se lo decimos y lo cambiamos, para que nunca pague de más.",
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
      en: "After a visit, happy customers get an automatic text or link to leave a Google review. Steady 5-star reviews help new people pick you and help more customers find you on Google Maps. Local Growth and Revenue Partner include it. On Foundation you can add it for $75 a month. Nobody can promise a ranking, but a steady flow of real reviews is one of the strongest ways to win the next call.",
      es: "Después de una visita, sus clientes contentos reciben un mensaje o enlace automático para dejar una reseña en Google. Un flujo constante de reseñas de 5 estrellas ayuda a que la gente nueva lo elija y a que más clientes lo encuentren en Google Maps. Crecimiento Local y Socio de Ingresos lo incluyen. En Fundación puede agregarlo por $75 al mes. Nadie puede prometer una posición, pero un flujo constante de reseñas reales es una de las formas más fuertes de ganar la siguiente llamada.",
    },
  },
  {
    id: "referral",
    group: "money",
    q: { en: "Do you reward referrals?", es: "¿Dan recompensas por recomendar?" },
    a: {
      en: "Yes. If you’re a SERMA client and you send us a business, they get $100 off their build fee, and once their site goes live and their plan starts, your next month is free. There’s no limit: refer three businesses, get three free months. Just text us their name and number, or tell them to mention you.",
      es: "Sí. Si es cliente de SERMA y nos recomienda un negocio, ese negocio recibe $100 de descuento en su creación y, cuando su sitio esté en línea y empiece su plan, su próximo mes es gratis. No hay límite: recomiende tres negocios y reciba tres meses gratis. Solo mándenos su nombre y número, o dígale que lo mencione.",
    },
  },
  {
    id: "one-time-extras",
    group: "money",
    q: { en: "Can you do my logo and photos too?", es: "¿También pueden hacer mi logo y mis fotos?" },
    a: {
      en: "Yes, as one-time extras: a logo refresh is $249 and a pro photo shoot at your business is $399. Both are paid once, together with your build fee. Real photos of your work and a sharp logo make your new site convert noticeably better than stock photos and an old logo.",
      es: "Sí, como extras de un solo pago: un logo renovado cuesta $249 y una sesión de fotos profesional en su negocio cuesta $399. Ambos se pagan una vez, junto con la creación. Fotos reales de su trabajo y un logo nítido hacen que su nuevo sitio convierta mucho mejor que fotos genéricas y un logo viejo.",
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
      en: "Then you tell us what to change, and we change it. We send you a link to your finished site, you point out anything that reads or looks wrong, and we fix it. If you still don’t love it, you walk away and owe nothing: no first payment, no {term}-month plan, nothing. The {term} months start on the date of your first payment, and that payment is only due when you approve.",
      es: "Entonces nos dice qué cambiar, y lo cambiamos. Le mandamos un enlace a su sitio terminado, nos señala lo que se lee o se ve mal, y lo corregimos. Si aun así no le encanta, se va sin deber nada: ni primer pago, ni plan de {term} meses, nada. Los {term} meses empiezan en la fecha de su primer pago, y ese pago solo se cobra cuando usted aprueba.",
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
      en: "Foundation ({foundation}/mo) is a custom website built for phones, with a form for new jobs and quotes, tap-to-call, Google Business Profile setup, and hosting with monthly updates. Local Growth ({local}/mo) is the one most owners pick: everything in Foundation, plus a site in English and Spanish, automatic Google review texts, one way to bring customers back that fits your business, and a monthly results report. Revenue Partner ({partner}/mo) turns on every follow-up together, and adds slow-day promos, help showing up higher on Google and Apple Maps, weekly photo updates, a phone line that shows the calls coming in, and priority edits. One contractor job, six repeat haircuts, or 15 repeat food orders pays for the month. Each plan also has a one-time build fee sized to your business. Not sure? Request the free preview first and we’ll tell you honestly which one fits.",
      es: "Fundación ({foundation}/mes) es un sitio a medida, pensado para el teléfono, con un formulario para trabajos y cotizaciones, llamada con un toque, configuración de su Perfil de Google, hospedaje y cambios mensuales. Crecimiento Local ({local}/mes) es el que elige la mayoría: todo lo de Fundación, más un sitio en inglés y español, mensajes automáticos de reseña en Google, una forma de hacer volver a sus clientes según su negocio y un informe mensual de resultados. Socio de Ingresos ({partner}/mes) activa todo el seguimiento a la vez, y suma promociones para días flojos, ayuda para aparecer más arriba en Google Maps y Apple Maps, fotos semanales, una línea que muestra las llamadas que llegan y cambios prioritarios. Un trabajo de contratista, seis cortes repetidos o 15 pedidos de comida repetidos pagan el mes. Cada plan lleva además un pago único de creación según su negocio. ¿No está seguro? Pida primero la vista previa gratis y le diremos con honestidad cuál le conviene.",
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
      en: "Your finished site is ready for you to review within 7 days of our 15-minute intro call, once we have your details and photos. If it isn’t, your first month is free. Going live then happens as soon as you say yes.",
      es: "Su sitio terminado está listo para que lo revise a más tardar 7 días después de nuestra llamada de 15 minutos, una vez que tengamos sus datos y fotos. Si no lo está, su primer mes es gratis. Se publica en cuanto usted diga que sí.",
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
      en: "Text or email us what to change. You never log in. Foundation and Local Growth include monthly updates. Revenue Partner includes priority edits. Most owners only need small tweaks, because we start from your call and your photos, not from a template.",
      es: "Mándenos por mensaje o correo lo que hay que cambiar. Usted nunca entra a ningún lado. Fundación y Crecimiento Local incluyen actualizaciones mensuales. Socio de Ingresos incluye cambios prioritarios. La mayoría solo pide ajustes pequeños, porque partimos de su llamada y sus fotos, no de una plantilla.",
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
      en: "No, and you can judge for yourself: look at “Our work”, or get your free preview. Agencies bill for account managers, long meetings and hourly changes, and usually want thousands before launch. We only build for local businesses, with flat packages, and you pay only after you approve the finished site, so you pay for the website, not the overhead.",
      es: "No, y usted mismo puede juzgarlo: vea “Nuestro trabajo” o pida su vista previa gratis. Las agencias cobran por gerentes de cuenta, reuniones largas y cambios por hora, y casi siempre piden miles antes de publicar. Nosotros solo hacemos sitios para negocios locales, con paquetes de precio fijo, y usted paga solo después de aprobar el sitio terminado, así que paga por el sitio web, no por los gastos de la agencia.",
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
      en: "We give you a clear site with your phone number one tap away, and with every package we set up or polish your Google Business Profile, the box people see in Maps. Local Growth and Revenue Partner add automatic Google review texts, and Revenue Partner keeps helping you show up higher on Maps. We won’t promise you the #1 spot, because nobody honest can. We will make sure you look like the best choice when people find you.",
      es: "Le damos un sitio claro, con su teléfono a un toque, y con cada paquete creamos o arreglamos su Perfil de Google Business, el recuadro que la gente ve en Maps. Crecimiento Local y Socio de Ingresos suman mensajes automáticos de reseña en Google, y Socio de Ingresos sigue ayudándole a aparecer más arriba en Maps. No le prometemos el primer lugar, porque nadie honesto puede. Sí nos aseguramos de que usted se vea como la mejor opción cuando lo encuentren.",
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
      en: "Your Google Business Profile is what people see in Google Maps and search, often before they ever visit a website. With every package we create it or clean it up for free: your best photos, correct hours, your services and categories, and a link to your new site, so you stand out next to the shop down the street.",
      es: "Su Perfil de Google Business es lo que la gente ve en Google Maps y en la búsqueda, muchas veces antes de entrar a un sitio web. Con cada paquete lo creamos o lo arreglamos gratis: sus mejores fotos, el horario correcto, sus servicios y categorías, y un enlace a su sitio nuevo, para que destaque frente al negocio de enfrente.",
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
      en: "Yes, that’s where we design it first, because that’s where your customers are. It loads fast on any phone, and a tap-to-call button stays on every screen, so calling you is always one tap away.",
      es: "Sí, ahí lo diseñamos primero, porque ahí están sus clientes. Carga rápido en cualquier teléfono y el botón para llamar está en cada pantalla, así que llamarle siempre está a un toque.",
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
      en: "Just text or email us the change. You never have to log in or learn anything. Foundation and Local Growth include monthly updates. Revenue Partner includes priority edits. If something falls outside your plan, we’ll tell you the price before we do it, never after.",
      es: "Solo mándenos el cambio por mensaje o correo. Nunca tiene que entrar a ningún lado ni aprender nada. Fundación y Crecimiento Local incluyen actualizaciones mensuales. Socio de Ingresos incluye cambios prioritarios. Si algo queda fuera de su plan, le decimos el precio antes de hacerlo, nunca después.",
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
      en: "Photos you give us stay yours. The website, its design and code, and any domain we register for you do not: they stay with Serma Web Design the whole time. Paying the build fee does not change that. You have a license to use the site for your business only while your plan is active. If you cancel or stop paying, that license ends, the site goes offline, and nothing transfers to you, unless a separate written buyout says otherwise.",
      es: "Las fotos que usted nos entrega siguen siendo suyas. El sitio web, su diseño y su código, y cualquier dominio que registremos para usted, no: siguen siendo de Serma Web Design todo el tiempo. Pagar la creación no cambia eso. Usted tiene una licencia para usar el sitio en su negocio solo mientras su plan esté activo. Si cancela o deja de pagar, esa licencia termina, el sitio queda fuera de línea y nada se le transfiere, salvo que una compra por escrito por separado diga otra cosa.",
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
      en: "Yes. Local Growth and Revenue Partner include your whole site in English and Spanish, so Spanish-speaking customers feel just as welcome. Foundation is in English, and you can add English and Spanish customer inquiries.",
      es: "Sí. Crecimiento Local y Socio de Ingresos incluyen su sitio completo en inglés y en español, para que sus clientes que hablan español se sientan igual de bienvenidos. Fundación está en inglés, y puede agregar consultas de clientes en inglés y español.",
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
      en: "Most customers look you up before they call. If they can’t find you, or what they find looks out of date, they call someone else, and you never even know you lost them. A clear, fast site with your number one tap away gives those people a reason to pick you. We can’t promise a number, but we build every page for one job: making your phone ring.",
      es: "La mayoría de los clientes lo buscan antes de llamar. Si no lo encuentran, o lo que encuentran se ve viejo, le llaman a otro, y usted ni se entera de que los perdió. Un sitio claro y rápido, con su número a un toque, les da una razón para elegirlo a usted. No podemos prometer una cifra, pero cada página la construimos para un solo trabajo: que su teléfono suene.",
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
      en: "Because people are searching for what you do today, and every week without a site sends some of them to a competitor. Starting costs you nothing: the preview is free, you pay only when you love the finished site, and it’s ready to review within 7 days. The only thing waiting saves you is the calls you would have gotten.",
      es: "Porque hoy mismo hay gente buscando lo que usted hace, y cada semana sin sitio manda a algunos con la competencia. Empezar no le cuesta nada: la vista previa es gratis, solo paga cuando le encanta el sitio terminado y está listo para revisar en 7 días. Lo único que se ahorra esperando son las llamadas que habría recibido.",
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
      en: "Leave your name and number in the form above (it takes a minute). We call or text you within one business day to set up a relaxed 15-minute chat. No card, no pressure, nothing to prepare. From there, you’ll see your site before you pay a cent.",
      es: "Deje su nombre y número en el formulario de arriba (toma un minuto). Le llamamos o escribimos en un día hábil para agendar una charla tranquila de 15 minutos. Sin tarjeta, sin presión, nada que preparar. A partir de ahí, verá su sitio antes de pagar un centavo.",
    },
  },
];
