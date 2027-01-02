import type { Solution } from "./types";

/**
 * The seven systems, in the order a customer meets them. Prices are never typed here: pages read
 * them from data/pricing through `plan`.
 */
export const SOLUTIONS: Solution[] = [
  {
    slug: "website",
    plan: "foundation",
    name: { en: "Website", es: "Sitio web" },
    line: { en: "Turns searches into calls", es: "Convierte las búsquedas en llamadas" },
    title: { en: "A website that gets people to call.", es: "Un sitio web que hace sonar el teléfono." },
    lead: {
      en: "We design it, write it and keep it updated. You see the finished site before you pay.",
      es: "Lo diseñamos, lo escribimos y lo mantenemos al día. Usted ve el sitio terminado antes de pagar.",
    },
    answer: {
      en: "Serma builds a finished website for local service businesses in Austin and Central Texas, including barbershops, restaurants, food trucks and contractors. It is included in every plan, from $149 a month, plus a one-time build fee quoted for your business. You see the site before you pay.",
      es: "Serma hace un sitio web terminado para negocios locales de Austin y el centro de Texas, como barberías, restaurantes, food trucks y contratistas. Viene en todos los planes, desde $149 al mes, más un pago único por hacerlo, cotizado según su negocio. Usted ve el sitio antes de pagar.",
    },
    description: {
      en: "A finished website for your local business, written, hosted and updated by Serma. See it before you pay. Included in every plan.",
      es: "Un sitio web terminado para su negocio local. Serma lo escribe, lo hospeda y lo actualiza. Véalo antes de pagar. Incluido en todos los planes.",
    },
    scene: {
      business: "Trueframe Builders",
      time: "7:42",
      lines: [
        { kind: "out", text: { en: "Found you on Google. Do you do kitchen remodels?", es: "Los encontré en Google. ¿Hacen remodelación de cocinas?" } },
        { kind: "in", text: { en: "We do. The photos on our site are recent jobs. What's the address?", es: "Sí. Las fotos de nuestro sitio son trabajos recientes. ¿Cuál es la dirección?" } },
        { kind: "out", text: { en: "Those are what sold me. I'll send it over now.", es: "Por esas fotos me decidí. Ahora se la mando." } },
      ],
      result: { en: "Quote request received", es: "Solicitud de cotización recibida" },
    },
    steps: [
      {
        title: { en: "We talk for 15 minutes", es: "Platicamos 15 minutos" },
        body: { en: "Or you send your business name and a few photos. That is enough for us to start.", es: "O nos manda el nombre de su negocio y unas fotos. Con eso podemos empezar." },
      },
      {
        title: { en: "We build the whole site", es: "Hacemos el sitio completo" },
        body: { en: "We write the copy, design the pages and set up your Google Business Profile so the two work together.", es: "Escribimos los textos, diseñamos las páginas y preparamos su perfil de Google para que trabajen juntos." },
      },
      {
        title: { en: "You decide with the finished site in front of you", es: "Usted decide con el sitio terminado enfrente" },
        body: { en: "Your plan starts once you approve it. If you don't love it, you walk away and owe nothing.", es: "Su plan empieza cuando usted lo aprueba. Si no le encanta, se va sin deber nada." },
      },
    ],
    we: [
      { en: "Design and copy", es: "Diseño y textos" },
      { en: "Hosting and security", es: "Hospedaje y seguridad" },
      { en: "Monthly updates", es: "Cambios cada mes" },
      { en: "Google Business Profile setup", es: "Configuración de su perfil de Google" },
    ],
    you: { en: "Answer the calls it brings in.", es: "Contestar las llamadas que le trae." },
    industries: ["contractors-construction", "barbershops-salons", "home-services", "restaurants-food-trucks"],
    faq: [
      {
        q: { en: "How long does it take to launch?", es: "¿Cuánto tarda en estar listo?" },
        a: { en: "Most sites and follow-up systems go live in days, not months.", es: "La mayoría de los sitios y del seguimiento salen en días, no en meses." },
      },
      {
        q: { en: "Do I keep the site?", es: "¿El sitio se queda conmigo?" },
        a: { en: "You can use the site while your plan is active. Hosting, updates and support are part of the plan.", es: "Usted puede usar el sitio mientras su plan esté activo. El hospedaje, los cambios y la ayuda son parte del plan." },
      },
      {
        q: { en: "Why is there a one-time build fee?", es: "¿Por qué hay un pago único por hacer el sitio?" },
        a: { en: "It covers the work of building your site, and it depends on pages, services, photos and extras like booking. We quote it before you commit.", es: "Cubre el trabajo de hacer su sitio, y depende de las páginas, los servicios, las fotos y extras como citas. Se lo cotizamos antes de que se comprometa." },
      },
      {
        q: { en: "What does the website cost?", es: "¿Cuánto cuesta el sitio web?" },
        a: { en: "The website is in every plan. Foundation is $149 a month, Local Growth $249 and Revenue Partner $399, plus a one-time build fee quoted for your business. You pay after you approve the finished site.", es: "El sitio viene en todos los planes. Fundación cuesta $149 al mes, Crecimiento Local $249 y Socio de Ingresos $399, más un pago único por hacer el sitio, cotizado según su negocio. Usted paga después de aprobar el sitio terminado." },
      },
    ],
    next: ["google-maps", "missed-call-text-back"],
  },
  {
    slug: "google-maps",
    plan: "foundation",
    name: { en: "Google, Maps and AI search", es: "Google, Maps y búsquedas con IA" },
    line: { en: "Shows up when neighbors look", es: "Aparece cuando lo buscan cerca" },
    title: { en: "Be there when a neighbor searches.", es: "Que lo encuentren cuando lo buscan cerca." },
    lead: {
      en: "We set up your Google Business Profile and the local details that Google, Maps and AI search read, so nearby customers can find you.",
      es: "Preparamos su perfil de Google y los datos locales que leen Google, Maps y las búsquedas con IA, para que los clientes cercanos lo encuentren.",
    },
    answer: {
      en: "Serma sets up and looks after Google Business Profile, Maps and local search for businesses in Austin and Central Texas. This work is included in every plan, from $149 a month, plus a one-time build fee quoted for your business.",
      es: "Serma configura y atiende el perfil de Google, Maps y la búsqueda local para negocios de Austin y el centro de Texas. Este trabajo viene en todos los planes, desde $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio.",
    },
    description: {
      en: "Google Business Profile, Maps and local search set up and looked after for your business. Included in every plan.",
      es: "Perfil de Google, Maps y búsqueda local, configurados y atendidos para su negocio. Incluido en todos los planes.",
    },
    scene: {
      business: "Brightline Home",
      time: "9:05",
      lines: [
        { kind: "out", text: { en: "Hi, you came up on Maps. Do you clean on Saturdays?", es: "Hola, los vi en Maps. ¿Limpian los sábados?" } },
        { kind: "in", text: { en: "We do. How many bedrooms, and which part of town?", es: "Sí. ¿Cuántas recámaras son y en qué zona?" } },
        { kind: "out", text: { en: "Three bedrooms, near the high school.", es: "Tres recámaras, cerca de la preparatoria." } },
      ],
      result: { en: "New customer from Google Maps", es: "Cliente nuevo desde Google Maps" },
    },
    steps: [
      {
        title: { en: "We put your profile in order", es: "Ponemos su perfil en orden" },
        body: { en: "Name, hours, services, area and photos, set up from scratch or cleaned up if you already have one.", es: "Nombre, horario, servicios, zona y fotos, desde cero o corregido si ya tiene uno." },
      },
      {
        title: { en: "We connect it to your site", es: "Lo conectamos con su sitio" },
        body: { en: "Google, Maps and assistants such as ChatGPT and Gemini look for the same facts in more than one place. We keep them matching.", es: "Google, Maps y asistentes como ChatGPT y Gemini buscan los mismos datos en más de un lugar. Nosotros los mantenemos iguales." },
      },
      {
        title: { en: "We keep it active", es: "Lo mantenemos activo" },
        body: { en: "On Revenue Partner we also publish your job photos each week and list you on Apple Maps, Bing, Yelp and 40+ other sites.", es: "Con Socio de Ingresos también publicamos sus fotos cada semana y lo listamos en Apple Maps, Bing, Yelp y más de 40 sitios." },
      },
    ],
    we: [
      { en: "Google Business Profile setup or cleanup", es: "Configuración o limpieza de su perfil de Google" },
      { en: "Local search setup on your site", es: "Búsqueda local configurada en su sitio" },
      { en: "Matching details across your listings", es: "Los mismos datos en todos sus perfiles" },
    ],
    you: { en: "Tell us when your hours or services change.", es: "Avisarnos cuando cambien su horario o sus servicios." },
    industries: ["home-services", "auto-shops", "contractors-construction", "restaurants-food-trucks"],
    faq: [
      {
        q: { en: "Can you guarantee the first spot on Google?", es: "¿Me garantizan el primer lugar en Google?" },
        a: { en: "No, and be careful with anyone who does. Google decides the order. We do the work that helps: a complete profile, a fast site, steady reviews and details that match everywhere.", es: "No, y desconfíe de quien se lo prometa. Google decide el orden. Nosotros hacemos el trabajo que ayuda: un perfil completo, un sitio rápido, reseñas constantes y datos que coinciden en todas partes." },
      },
      {
        q: { en: "I already have a Google profile. Do I start over?", es: "Ya tengo perfil de Google. ¿Empiezo de cero?" },
        a: { en: "No. We work on the one you have and keep its reviews.", es: "No. Trabajamos sobre el que ya tiene y conserva sus reseñas." },
      },
      {
        q: { en: "What does Google and Maps setup cost?", es: "¿Cuánto cuesta configurar Google y Maps?" },
        a: { en: "It is included in every plan, from $149 a month. Revenue Partner also lists you on Apple Maps, Bing, Yelp and 40+ other sites.", es: "Viene en todos los planes, desde $149 al mes. Socio de Ingresos también lo lista en Apple Maps, Bing, Yelp y más de 40 sitios." },
      },
    ],
    next: ["google-reviews", "website"],
  },
  {
    slug: "missed-call-text-back",
    plan: "foundation",
    name: { en: "Missed-call text-back", es: "Mensaje por llamada perdida" },
    line: { en: "Answers when you can't", es: "Responde cuando usted no puede" },
    title: { en: "Miss the call. Keep the customer.", es: "Pierda la llamada, no al cliente." },
    lead: {
      en: "When you can't pick up, the caller gets a text in seconds, so they book with you instead of calling the next shop.",
      es: "Cuando usted no puede contestar, la persona recibe un mensaje en segundos y agenda con usted en vez de llamar a otro negocio.",
    },
    answer: {
      en: "Missed-call text-back sends an automatic text when a local business cannot answer the phone. Serma sets it up for shops in Austin and Central Texas. It is included in every plan, from $149 a month.",
      es: "El mensaje por llamada perdida le escribe solo a quien llamó cuando un negocio local no puede contestar. Serma lo deja listo para negocios de Austin y el centro de Texas. Viene en todos los planes, desde $149 al mes.",
    },
    description: {
      en: "Callers you miss get a text back in seconds, automatically, so they book with you. Included in every Serma plan.",
      es: "Quien le llama y no lo encuentra recibe un mensaje en segundos, en automático. Incluido en todos los planes de Serma.",
    },
    scene: {
      business: "Northgate Auto Repair",
      time: "10:26",
      lines: [
        { kind: "missed", text: { en: "Call not answered", es: "Llamada sin contestar" } },
        { kind: "in", auto: true, text: { en: "Thanks for calling Northgate Auto Repair. Sorry we missed you, we're under a car right now. What's going on with yours?", es: "Gracias por llamar a Northgate Auto Repair. Disculpa que no contestamos, estamos debajo de un carro. ¿Qué le pasa al tuyo?" } },
        { kind: "out", text: { en: "Brakes are grinding. Can you look at it tomorrow?", es: "Rechinan los frenos. ¿Lo pueden ver mañana?" } },
        { kind: "in", text: { en: "Yes, 8:30 AM works. See you then.", es: "Sí, a las 8:30 AM. Aquí te esperamos." } },
      ],
      result: { en: "Brake job booked for tomorrow", es: "Trabajo de frenos agendado para mañana" },
    },
    steps: [
      {
        title: { en: "A call comes in and your hands are full", es: "Entra una llamada y usted está ocupado" },
        body: { en: "You are with a customer, on a ladder or in the middle of the rush. The phone rings out.", es: "Está con un cliente, en una escalera o en plena hora pico. El teléfono suena y nadie contesta." },
      },
      {
        title: { en: "A text goes out in seconds", es: "Sale un mensaje en segundos" },
        body: { en: "It carries your business name, says you're busy and asks how you can help. You don't touch anything.", es: "Lleva el nombre de su negocio, explica que está ocupado y pregunta en qué puede ayudar. Usted no toca nada." },
      },
      {
        title: { en: "The caller replies and you pick it up", es: "La persona responde y usted sigue la plática" },
        body: { en: "Their answer is waiting when you're free, with the day, the job or the order already written down.", es: "Cuando se desocupa, la respuesta ya lo espera con el día, el trabajo o el pedido por escrito." },
      },
    ],
    we: [
      { en: "Setup and wording for your trade", es: "Configuración y textos para su oficio" },
      { en: "The automatic text, every time you miss a call", es: "El mensaje automático, cada vez que pierde una llamada" },
      { en: "Changes to the message when you ask", es: "Cambios al mensaje cuando usted los pida" },
    ],
    you: { en: "Reply when you're free.", es: "Responder cuando se desocupe." },
    industries: ["auto-shops", "contractors-construction", "barbershops-salons", "restaurants-food-trucks"],
    faq: [
      {
        q: { en: "Do I have to manage any software?", es: "¿Tengo que manejar algún programa?" },
        a: { en: "No. It runs automatically once we set it up.", es: "No. Corre en automático una vez que lo dejamos listo." },
      },
      {
        q: { en: "Can I see what the texts look like?", es: "¿Puedo ver cómo son los mensajes?" },
        a: { en: "Yes. The live demo sends an example conversation for your trade, step by step.", es: "Sí. La demostración en vivo le muestra una conversación de ejemplo para su oficio, paso a paso." },
      },
      {
        q: { en: "What does missed-call text-back cost?", es: "¿Cuánto cuesta el mensaje por llamada perdida?" },
        a: { en: "It is included in every plan, starting at $149 a month, plus a one-time build fee quoted for your business.", es: "Viene en todos los planes, desde $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio." },
      },
    ],
    next: ["google-reviews", "website"],
  },
  {
    slug: "google-reviews",
    plan: "local",
    name: { en: "5-star Google reviews", es: "Reseñas de 5 estrellas en Google" },
    line: { en: "Asks after every visit", es: "Las pide después de cada visita" },
    title: { en: "Ask every customer, every time.", es: "Pida la reseña siempre, a cada cliente." },
    lead: {
      en: "After each visit, the customer gets a text with a link to your Google review page. You never have to remember to ask.",
      es: "Después de cada visita, el cliente recibe un mensaje con el enlace para dejar su reseña en Google. Usted no tiene que acordarse de pedirla.",
    },
    answer: {
      en: "Serma sends an automatic review request after each visit, with a link to the business's Google page. It is for local service businesses in Austin and Central Texas. Included from Local Growth at $249 a month; Foundation can add it for $75 a month.",
      es: "Serma manda una solicitud de reseña automática después de cada visita, con el enlace a la página de Google del negocio. Es para negocios locales de Austin y el centro de Texas. Viene desde Crecimiento Local, a $249 al mes; en Fundación se puede agregar por $75 al mes.",
    },
    description: {
      en: "Automatic review requests by text after every visit, with a direct link to your Google page. Included from the Local Growth plan.",
      es: "Solicitudes de reseña automáticas por mensaje después de cada visita, con enlace directo a Google. Incluidas desde el plan Crecimiento Local.",
    },
    scene: {
      business: "Ironside Barber Co.",
      time: "5:18",
      lines: [
        { kind: "in", auto: true, text: { en: "Thanks for coming in to Ironside Barber Co. today. Would you leave us a quick Google review? It takes less than a minute.", es: "Gracias por venir hoy a Ironside Barber Co. ¿Nos dejarías una reseña rápida en Google? Toma menos de un minuto." } },
        { kind: "out", text: { en: "Done. Best fade I've had in a long time.", es: "Listo. El mejor fade que me han hecho en mucho tiempo." } },
        { kind: "in", text: { en: "Thank you, that helps us a lot. See you in two weeks.", es: "Gracias, nos ayuda mucho. Nos vemos en dos semanas." } },
      ],
      result: { en: "New Google review", es: "Reseña nueva en Google" },
    },
    steps: [
      {
        title: { en: "The visit ends", es: "Termina la visita" },
        body: { en: "A cut, a meal, a finished job. The customer leaves with it fresh in mind.", es: "Un corte, una comida, un trabajo terminado. El cliente se va con la experiencia fresca." },
      },
      {
        title: { en: "The request sends itself", es: "La solicitud se manda sola" },
        body: { en: "A short text, with the link that opens your Google review page directly.", es: "Un mensaje corto, con el enlace que abre directamente su página de reseñas en Google." },
      },
      {
        title: { en: "Your profile gets stronger", es: "Su perfil se fortalece" },
        body: { en: "The next person comparing shops on Maps sees recent reviews from real customers.", es: "La siguiente persona que compara negocios en Maps ve reseñas recientes de clientes reales." },
      },
    ],
    we: [
      { en: "The message and its timing", es: "El mensaje y el momento de mandarlo" },
      { en: "The direct link to your Google page", es: "El enlace directo a su página de Google" },
      { en: "A review request after each visit", es: "Una solicitud después de cada visita" },
    ],
    you: { en: "Do good work. The text goes out on its own.", es: "Hacer un buen trabajo. El mensaje sale solo." },
    industries: ["barbershops-salons", "home-services", "contractors-construction", "coffee-shops-bakeries"],
    faq: [
      {
        q: { en: "Do you only ask customers who were happy?", es: "¿Solo le piden reseña a los clientes contentos?" },
        a: { en: "No. Every customer gets the same link. Google doesn't allow filtering who gets asked, and an honest profile is worth more.", es: "No. Todos los clientes reciben el mismo enlace. Google no permite elegir a quién se le pide, y un perfil honesto vale más." },
      },
      {
        q: { en: "Do you write or buy reviews?", es: "¿Ustedes escriben o compran reseñas?" },
        a: { en: "Never. Only your customers write them.", es: "Nunca. Solo sus clientes las escriben." },
      },
      {
        q: { en: "What do automatic Google reviews cost?", es: "¿Cuánto cuestan las reseñas automáticas de Google?" },
        a: { en: "They are included in Local Growth ($249 a month) and Revenue Partner ($399 a month). Foundation can add them for $75 a month.", es: "Vienen en Crecimiento Local ($249 al mes) y en Socio de Ingresos ($399 al mes). En Fundación se pueden agregar por $75 al mes." },
      },
    ],
    next: ["repeat-client-reminders", "google-maps"],
  },
  {
    slug: "repeat-client-reminders",
    plan: "local",
    name: { en: "Rebook reminders", es: "Recordatorios para regresar" },
    line: { en: "Brings regulars back on time", es: "Sus clientes regresan a tiempo" },
    title: { en: "Regulars who come back on time.", es: "Clientes que regresan a tiempo." },
    lead: {
      en: "A friendly text goes out every two weeks, or on the schedule you choose, so customers book their next visit.",
      es: "Un mensaje amable sale cada dos semanas, o con la frecuencia que usted elija, para que sus clientes agenden su próxima visita.",
    },
    answer: {
      en: "Rebook reminders are automatic texts that bring past customers back on a schedule you choose. Serma runs them for local businesses in Austin and Central Texas. Included from Local Growth at $249 a month; Foundation can add them for $75 a month.",
      es: "Los recordatorios para regresar son mensajes automáticos que traen de vuelta a sus clientes con la frecuencia que usted elija. Serma los maneja para negocios locales de Austin y el centro de Texas. Vienen desde Crecimiento Local, a $249 al mes; en Fundación se pueden agregar por $75 al mes.",
    },
    description: {
      en: "Automatic reminder texts that bring past customers back every two weeks or on your schedule. Included from the Local Growth plan.",
      es: "Recordatorios automáticos que traen de vuelta a sus clientes cada dos semanas o con la frecuencia que usted elija. Desde el plan Crecimiento Local.",
    },
    scene: {
      business: "Velvet Room",
      time: "11:03",
      lines: [
        { kind: "in", auto: true, text: { en: "Hi Dana, it's been three weeks since your last visit to Velvet Room. Want us to save your usual spot? Reply BOOK.", es: "Hola Dana, ya pasaron tres semanas desde tu última visita a Velvet Room. ¿Te apartamos tu lugar de siempre? Responde RESERVAR." } },
        { kind: "out", text: { en: "BOOK. Thursday after 4 if you can.", es: "RESERVAR. El jueves después de las 4, si se puede." } },
        { kind: "in", text: { en: "Thursday 4:30 is yours. See you then.", es: "El jueves a las 4:30 es tuyo. Te esperamos." } },
      ],
      result: { en: "Repeat visit booked", es: "Visita repetida agendada" },
    },
    steps: [
      {
        title: { en: "You choose the rhythm", es: "Usted elige la frecuencia" },
        body: { en: "Every two weeks for a barbershop, three for nails, a check-in after an estimate for a contractor.", es: "Cada dos semanas en una barbería, tres en uñas, un seguimiento después de cotizar para un contratista." },
      },
      {
        title: { en: "The reminder goes out by itself", es: "El recordatorio sale solo" },
        body: { en: "It uses your business name and asks for one simple reply.", es: "Lleva el nombre de su negocio y pide una respuesta sencilla." },
      },
      {
        title: { en: "They book the next visit", es: "Agendan su próxima visita" },
        body: { en: "Your calendar fills with people who already know your work.", es: "Su agenda se llena con personas que ya conocen su trabajo." },
      },
    ],
    we: [
      { en: "The schedule for your trade", es: "La frecuencia adecuada para su oficio" },
      { en: "The messages, sent automatically", es: "Los mensajes, enviados en automático" },
      { en: "A monthly check-in on calls and repeat clients", es: "Una revisión mensual de llamadas y clientes que regresan" },
    ],
    you: { en: "Take the bookings.", es: "Atender las citas." },
    industries: ["barbershops-salons", "home-services", "auto-shops", "contractors-construction"],
    faq: [
      {
        q: { en: "Will my customers feel spammed?", es: "¿Mis clientes van a sentir que es spam?" },
        a: { en: "The message is short, comes from your business and arrives when they're due for a visit. They can opt out at any time.", es: "El mensaje es corto, viene de su negocio y llega cuando ya les toca regresar. Pueden dejar de recibirlos cuando quieran." },
      },
      {
        q: { en: "Can I change how often they go out?", es: "¿Puedo cambiar cada cuánto salen?" },
        a: { en: "Yes. Tell us the schedule and we set it.", es: "Sí. Díganos la frecuencia y nosotros la configuramos." },
      },
      {
        q: { en: "What do rebook reminders cost?", es: "¿Cuánto cuestan los recordatorios para regresar?" },
        a: { en: "They are included in Local Growth ($249 a month) and Revenue Partner ($399 a month). Foundation can add them for $75 a month.", es: "Vienen en Crecimiento Local ($249 al mes) y en Socio de Ingresos ($399 al mes). En Fundación se pueden agregar por $75 al mes." },
      },
    ],
    next: ["slow-day-promos", "qr-loyalty-rewards"],
  },
  {
    slug: "slow-day-promos",
    plan: "partner",
    name: { en: "Slow-day offers", es: "Ofertas para días flojos" },
    line: { en: "Fills quiet days by text", es: "Llena los días flojos por mensaje" },
    title: { en: "Fill a quiet day with one text.", es: "Llene un día flojo con un mensaje." },
    lead: {
      en: "You approve the offer with one tap. Serma sends it to past customers who said yes to hearing from you.",
      es: "Usted aprueba la oferta con un toque. Serma la manda a los clientes anteriores que aceptaron recibir sus mensajes.",
    },
    answer: {
      en: "Slow-day offers are texts to past customers who agreed to hear from the business, sent only after the owner approves. Serma runs them for local businesses in Austin and Central Texas. Included in Revenue Partner at $399 a month; other plans can add them for $60 a month.",
      es: "Las ofertas para días flojos son mensajes a clientes anteriores que aceptaron saber de su negocio, y solo salen cuando el dueño las aprueba. Serma las maneja para negocios locales de Austin y el centro de Texas. Vienen en Socio de Ingresos, a $399 al mes; en los otros planes se pueden agregar por $60 al mes.",
    },
    description: {
      en: "Text offers to past customers that fill empty chairs, tables and slots on slow days. Included in the Revenue Partner plan.",
      es: "Ofertas por mensaje a clientes anteriores para llenar sillas, mesas y horarios en días flojos. Incluidas en el plan Socio de Ingresos.",
    },
    scene: {
      business: "Ember & Oak",
      time: "3:12",
      lines: [
        { kind: "in", auto: true, text: { en: "Tuesday night at Ember & Oak: dessert is on us with any two entrées, 5 to 8 PM. Reply TABLE to reserve.", es: "Martes por la noche en Ember & Oak: el postre va por nuestra cuenta en la compra de dos platos fuertes, de 5 a 8 PM. Responde MESA para reservar." } },
        { kind: "out", text: { en: "TABLE for 4 at 6:30", es: "MESA para 4 a las 6:30" } },
        { kind: "in", text: { en: "Done. Table for 4, tonight at 6:30.", es: "Listo. Mesa para 4, hoy a las 6:30." } },
      ],
      result: { en: "Table for 4 on a slow Tuesday", es: "Mesa para 4 en un martes flojo" },
    },
    steps: [
      {
        title: { en: "You see a slow day coming", es: "Usted ve venir un día flojo" },
        body: { en: "Rain in the forecast, a quiet Tuesday, two open chairs this afternoon.", es: "Pronóstico de lluvia, un martes tranquilo, dos sillas libres esta tarde." },
      },
      {
        title: { en: "You approve the offer", es: "Usted aprueba la oferta" },
        body: { en: "We write it. You read it and tap once.", es: "Nosotros la escribimos. Usted la lee y toca una vez." },
      },
      {
        title: { en: "Past customers hear about it", es: "Sus clientes anteriores se enteran" },
        body: { en: "The text goes to people who already know you, on the same day.", es: "El mensaje llega el mismo día a personas que ya lo conocen." },
      },
    ],
    we: [
      { en: "Writing the offer", es: "Escribir la oferta" },
      { en: "Sending it to customers who opted in", es: "Mandarla a los clientes que aceptaron" },
      { en: "Handling opt-outs", es: "Atender a quienes ya no quieren mensajes" },
    ],
    you: { en: "Approve it with one tap.", es: "Aprobarla con un toque." },
    industries: ["restaurants-food-trucks", "barbershops-salons", "coffee-shops-bakeries", "auto-shops"],
    faq: [
      {
        q: { en: "Who gets the offer?", es: "¿Quién recibe la oferta?" },
        a: { en: "Only past customers who agreed to receive offers from your business.", es: "Solo los clientes anteriores que aceptaron recibir ofertas de su negocio." },
      },
      {
        q: { en: "Does anything go out without my approval?", es: "¿Se manda algo sin mi aprobación?" },
        a: { en: "No. You approve each offer first.", es: "No. Usted aprueba cada oferta primero." },
      },
      {
        q: { en: "What do slow-day offers cost?", es: "¿Cuánto cuestan las ofertas para días flojos?" },
        a: { en: "They are included in Revenue Partner at $399 a month. Foundation and Local Growth can add them for $60 a month.", es: "Vienen en Socio de Ingresos, a $399 al mes. En Fundación y Crecimiento Local se pueden agregar por $60 al mes." },
      },
    ],
    next: ["qr-loyalty-rewards", "repeat-client-reminders"],
  },
  {
    slug: "qr-loyalty-rewards",
    plan: "partner",
    name: { en: "QR rewards", es: "Recompensas QR" },
    line: { en: "Turns first visits into regulars", es: "Convierte visitas nuevas en frecuentes" },
    title: { en: "Give first-timers a reason to return.", es: "Déle a cada visita una razón para volver." },
    lead: {
      en: "Customers scan the code at your counter, collect a punch each visit and earn a reward. Contractors get instant quotes and owner alerts instead.",
      es: "Sus clientes escanean el código en el mostrador, juntan un sello por visita y ganan una recompensa. Los contratistas reciben cotizaciones al instante y alertas al dueño.",
    },
    answer: {
      en: "QR rewards are a punch card on the customer's phone, scanned at the counter, that turns first visits into regulars. Contractors get an instant quote form and owner alerts instead. For local businesses in Austin and Central Texas. Included in Revenue Partner at $399 a month; other plans can add QR rewards for $85 a month.",
      es: "Las recompensas QR son una tarjeta de sellos en el teléfono del cliente, que se escanea en el mostrador y convierte visitas nuevas en clientes frecuentes. Los contratistas reciben un formulario de cotización y alertas al dueño. Para negocios locales de Austin y el centro de Texas. Vienen en Socio de Ingresos, a $399 al mes; en los otros planes se pueden agregar por $85 al mes.",
    },
    description: {
      en: "A QR punch card at your counter that turns first-time visitors into regulars, or instant quotes and owner alerts for contractors. Included in Revenue Partner.",
      es: "Una tarjeta QR en su mostrador que convierte visitas nuevas en clientes frecuentes, o cotizaciones y alertas para contratistas. Incluida en Socio de Ingresos.",
    },
    scene: {
      business: "Roast & Ritual Coffee",
      time: "8:09",
      lines: [
        { kind: "in", auto: true, text: { en: "Punch 5 of 7 added at Roast & Ritual Coffee. Two more and your next coffee is free.", es: "Sello 5 de 7 en Roast & Ritual Coffee. Con dos más, tu próximo café es gratis." } },
        { kind: "out", text: { en: "See you tomorrow then.", es: "Entonces nos vemos mañana." } },
        { kind: "in", text: { en: "We'll have your oat latte ready.", es: "Te tendremos listo tu latte de avena." } },
      ],
      result: { en: "A first-timer on visit five", es: "Una visita nueva que ya va en la quinta" },
    },
    steps: [
      {
        title: { en: "They scan at the counter", es: "Escanean en el mostrador" },
        body: { en: "We design the stand with your brand. The customer opens the card on their own phone.", es: "Diseñamos el letrero con su marca. El cliente abre la tarjeta en su propio teléfono." },
      },
      {
        title: { en: "Your staff adds the visit", es: "Su equipo suma la visita" },
        body: { en: "It takes seconds, with a staff PIN, so nobody can punch their own card.", es: "Toma unos segundos y pide el PIN del equipo, así nadie se pone sellos por su cuenta." },
      },
      {
        title: { en: "The reward brings them back", es: "La recompensa los trae de vuelta" },
        body: { en: "You choose what it is: the seventh coffee, a line-up, a free side.", es: "Usted decide cuál es: el séptimo café, un perfilado, una guarnición." },
      },
    ],
    we: [
      { en: "The branded QR stand", es: "El letrero QR con su marca" },
      { en: "The digital punch card", es: "La tarjeta digital de sellos" },
      { en: "Protection against fake visits", es: "Protección contra visitas falsas" },
      { en: "For contractors: quote form and owner alert", es: "Para contratistas: formulario de cotización y alerta al dueño" },
    ],
    you: { en: "Your staff adds each visit in seconds.", es: "Su equipo suma cada visita en segundos." },
    industries: ["coffee-shops-bakeries", "restaurants-food-trucks", "barbershops-salons", "contractors-construction"],
    faq: [
      {
        q: { en: "What do contractors get?", es: "¿Qué reciben los contratistas?" },
        a: { en: "An instant quote form on the site and an alert on the owner's phone each time a request comes in.", es: "Un formulario de cotización en el sitio y una alerta en el teléfono del dueño cada vez que llega una solicitud." },
      },
      {
        q: { en: "Can I choose the reward?", es: "¿Puedo elegir la recompensa?" },
        a: { en: "Yes. You set the reward and how many visits it takes.", es: "Sí. Usted define la recompensa y cuántas visitas se necesitan." },
      },
      {
        q: { en: "What do QR rewards cost?", es: "¿Cuánto cuestan las recompensas QR?" },
        a: { en: "They are included in Revenue Partner at $399 a month. Foundation and Local Growth can add them for $85 a month.", es: "Vienen en Socio de Ingresos, a $399 al mes. En Fundación y Crecimiento Local se pueden agregar por $85 al mes." },
      },
    ],
    next: ["repeat-client-reminders", "slow-day-promos"],
  },
];

/** Slugs come from generateStaticParams, so an unknown one never reaches this. */
export const solution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug)!;
