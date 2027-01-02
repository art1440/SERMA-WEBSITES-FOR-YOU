import { PICTURES } from "./pictures";
import type { Industry } from "./types";

/** Who Serma serves. The payback lines use only the approved figures (1 job, 6 cuts, 15 orders). */
export const INDUSTRIES: Industry[] = [
  {
    slug: "barbershops-salons",
    name: { en: "Barbershops and salons", es: "Barberías y salones" },
    line: { en: "Fuller chairs, more regulars", es: "Sillas llenas y más clientes frecuentes" },
    title: { en: "Keep every chair working.", es: "Que ninguna silla se quede vacía." },
    lead: {
      en: "The phone rings while you're mid-cut. Serma answers by text, asks for the review and brings your regulars back every two weeks.",
      es: "El teléfono suena a mitad de un corte. Serma responde por mensaje, pide la reseña y trae de vuelta a sus clientes cada dos semanas.",
    },
    answer: {
      en: "Serma builds websites and runs follow-up for barbershops, hair salons and nail studios in Austin and Central Texas: missed-call texts, review requests and rebook reminders. Plans start at $149 a month, plus a one-time build fee quoted for your business. You see the finished site before you pay.",
      es: "Serma hace sitios web y el seguimiento para barberías, salones y estudios de uñas en Austin y el centro de Texas: mensajes por llamada perdida, solicitud de reseñas y recordatorios para regresar. Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Usted ve el sitio terminado antes de pagar.",
    },
    description: {
      en: "Website, missed-call texts, reviews and rebook reminders for barbershops, hair salons and nail studios. See your site before you pay.",
      es: "Sitio web, mensajes por llamada perdida, reseñas y recordatorios para barberías, salones y uñas. Vea su sitio antes de pagar.",
    },
    picture: PICTURES.barbershop,
    leaks: [
      {
        title: { en: "Calls that come in mid-cut", es: "Llamadas a mitad de un corte" },
        body: { en: "You can't stop to answer, and the caller tries the next shop. A text reaches them in seconds and asks what day works.", es: "Usted no puede parar a contestar y la persona llama a otra barbería. Un mensaje le llega en segundos y le pregunta qué día le queda bien." },
        system: "missed-call-text-back",
      },
      {
        title: { en: "Regulars who stretch it to five weeks", es: "Clientes que se tardan cinco semanas" },
        body: { en: "They like your work. They just forget. A reminder every two weeks gets them back in the chair.", es: "Les gusta su trabajo, solo se les pasa. Un recordatorio cada dos semanas los sienta otra vez en la silla." },
        system: "repeat-client-reminders",
      },
      {
        title: { en: "Open chairs on a weekday afternoon", es: "Sillas vacías entre semana" },
        body: { en: "Send one offer to people who already know you and fill the gap the same day.", es: "Mande una oferta a quienes ya lo conocen y llene el hueco el mismo día." },
        system: "slow-day-promos",
      },
    ],
    scene: {
      business: "Ironside Barber Co.",
      time: "2:14",
      lines: [
        { kind: "missed", text: { en: "Call not answered", es: "Llamada sin contestar" } },
        { kind: "in", auto: true, text: { en: "Thanks for calling Ironside. Sorry we missed you, we're with a client in the chair. What day and time works for you?", es: "Gracias por llamar a Ironside. Disculpa que no contestamos, estamos con un cliente en la silla. ¿Qué día y hora te queda bien?" } },
        { kind: "out", text: { en: "Can I get a fade this Saturday at 11?", es: "¿Me pueden hacer un fade este sábado a las 11?" } },
        { kind: "in", text: { en: "Saturday at 11 is yours.", es: "El sábado a las 11 es tuyo." } },
      ],
      result: { en: "Saturday 11:00 booked", es: "Sábado 11:00 reservado" },
    },
    payback: { en: "6 repeat haircuts pay for the whole month of Revenue Partner.", es: "Con 6 cortes que se repiten ya pagó el mes completo de Socio de Ingresos." },
    examples: ["barbershop", "salon", "beauty"],
    demo: "barbershop",
    niche: "Barbershops",
    faq: [
      {
        q: { en: "Can Serma build a website for my barbershop in Austin?", es: "¿Serma puede hacer el sitio de mi barbería en Austin?" },
        a: { en: "Yes. Serma builds the site, sets up Google, and can add missed-call texts, review requests and reminders so chairs stay full. You see the finished site before you pay.", es: "Sí. Serma hace el sitio, deja listo Google y puede sumar mensajes por llamada perdida, reseñas y recordatorios para que las sillas no se queden vacías. Usted ve el sitio terminado antes de pagar." },
      },
      {
        q: { en: "What does it cost for a barbershop or salon?", es: "¿Cuánto cuesta para una barbería o un salón?" },
        a: { en: "Plans start at $149 a month, plus a one-time build fee quoted for your shop. Local Growth is $249 a month and Revenue Partner is $399 a month.", es: "Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Crecimiento Local cuesta $249 al mes y Socio de Ingresos $399 al mes." },
      },
      {
        q: { en: "Do you work in English and Spanish?", es: "¿Trabajan en inglés y en español?" },
        a: { en: "Yes. We work with you in the language you prefer. Local Growth and Revenue Partner include the whole client site in English and Spanish.", es: "Sí. Trabajamos con usted en el idioma que prefiera. Crecimiento Local y Socio de Ingresos incluyen el sitio completo para sus clientes en inglés y en español." },
      },
    ],
  },
  {
    slug: "restaurants-food-trucks",
    name: { en: "Restaurants and food trucks", es: "Restaurantes y food trucks" },
    line: { en: "More orders on quiet days", es: "Más pedidos en días tranquilos" },
    title: { en: "Take the order, even in the rush.", es: "Tome el pedido, aun en la hora pico." },
    lead: {
      en: "When both hands are on the grill, a missed call is a missed order. Serma texts the caller back, then gives them reasons to return.",
      es: "Con las dos manos en la plancha, una llamada perdida es un pedido perdido. Serma responde por mensaje y luego les da razones para volver.",
    },
    answer: {
      en: "Serma builds websites and runs follow-up for restaurants and food trucks in Austin and Central Texas: missed-call texts, QR rewards and slow-day offers. Plans start at $149 a month, plus a one-time build fee quoted for your business. You see the finished site before you pay.",
      es: "Serma hace sitios web y el seguimiento para restaurantes y food trucks en Austin y el centro de Texas: mensajes por llamada perdida, recompensas QR y ofertas para días flojos. Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Usted ve el sitio terminado antes de pagar.",
    },
    description: {
      en: "Website, missed-call texts, QR rewards and slow-day offers for restaurants, taco trucks and food trailers. See your site before you pay.",
      es: "Sitio web, mensajes por llamada perdida, recompensas QR y ofertas para restaurantes y food trucks. Vea su sitio antes de pagar.",
    },
    picture: PICTURES.foodTruck,
    leaks: [
      {
        title: { en: "Orders lost while you cook", es: "Pedidos que se pierden mientras cocina" },
        body: { en: "The caller gets a text that asks for the order. You read it when the ticket's up.", es: "La persona recibe un mensaje que le pide su orden. Usted lo lee cuando sale el plato." },
        system: "missed-call-text-back",
      },
      {
        title: { en: "People who eat once and never return", es: "Gente que come una vez y no regresa" },
        body: { en: "A punch card on their phone gives them a reason to choose you again.", es: "Una tarjeta de sellos en su teléfono les da una razón para volver a elegirlo." },
        system: "qr-loyalty-rewards",
      },
      {
        title: { en: "Mondays and Tuesdays", es: "Los lunes y martes" },
        body: { en: "One approved offer goes to past customers and puts people at the window.", es: "Una oferta aprobada por usted llega a clientes anteriores y pone gente en la ventanilla." },
        system: "slow-day-promos",
      },
    ],
    scene: {
      business: "El Jefe Taco Truck",
      time: "12:31",
      lines: [
        { kind: "missed", text: { en: "Call not answered", es: "Llamada sin contestar" } },
        { kind: "in", auto: true, text: { en: "Thanks for calling El Jefe. Sorry we missed you, we're busy on the grill. Text us your order and we'll get right back to you.", es: "Gracias por llamar a El Jefe. Disculpa que no contestamos, estamos en la plancha. Escríbenos tu orden y te respondemos en seguida." } },
        { kind: "out", text: { en: "4 birria tacos and 2 horchatas for pickup in 15 min?", es: "¿4 tacos de birria y 2 horchatas para recoger en 15 min?" } },
        { kind: "in", text: { en: "Got it. Ready at 12:45.", es: "Anotado. Listo a las 12:45." } },
      ],
      result: { en: "Pickup order saved", es: "Pedido para recoger, rescatado" },
    },
    payback: { en: "15 repeat food orders pay for the whole month of Revenue Partner.", es: "Con 15 pedidos que se repiten ya pagó el mes completo de Socio de Ingresos." },
    examples: ["foodtruck", "restaurant"],
    demo: "food-truck",
    niche: "Restaurants",
    faq: [
      {
        q: { en: "Can Serma build a website for my restaurant or food truck in Austin?", es: "¿Serma puede hacer el sitio de mi restaurante o food truck en Austin?" },
        a: { en: "Yes. Serma builds the site and can add missed-call texts, QR rewards and slow-day offers so orders and return visits do not slip away.", es: "Sí. Serma hace el sitio y puede sumar mensajes por llamada perdida, recompensas QR y ofertas para días flojos, para que no se pierdan pedidos ni visitas." },
      },
      {
        q: { en: "What does it cost for a restaurant or food truck?", es: "¿Cuánto cuesta para un restaurante o food truck?" },
        a: { en: "Plans start at $149 a month, plus a one-time build fee quoted for your business. QR rewards and slow-day offers are included in Revenue Partner at $399 a month.", es: "Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Las recompensas QR y las ofertas para días flojos vienen en Socio de Ingresos, a $399 al mes." },
      },
      {
        q: { en: "Do you work in English and Spanish?", es: "¿Trabajan en inglés y en español?" },
        a: { en: "Yes. We work with you in the language you prefer. Local Growth and Revenue Partner include the whole client site in English and Spanish.", es: "Sí. Trabajamos con usted en el idioma que prefiera. Crecimiento Local y Socio de Ingresos incluyen el sitio completo para sus clientes en inglés y en español." },
      },
    ],
  },
  {
    slug: "contractors-construction",
    name: { en: "Contractors and construction", es: "Contratistas y construcción" },
    line: { en: "Quote requests that reach you", es: "Cotizaciones que sí le llegan" },
    title: { en: "Be the first one to answer.", es: "Sea el primero en responder." },
    lead: {
      en: "Homeowners often call more than one contractor. The one who replies first has the better shot. Serma replies for you while you're on the job.",
      es: "El dueño de casa suele llamar a más de un contratista. El que responde primero lleva ventaja. Serma responde por usted mientras está en la obra.",
    },
    answer: {
      en: "Serma builds websites and runs follow-up for contractors and construction businesses in Austin and Central Texas: missed-call texts, quote requests and estimate follow-up. Plans start at $149 a month, plus a one-time build fee quoted for your business. You see the finished site before you pay.",
      es: "Serma hace sitios web y el seguimiento para contratistas y negocios de construcción en Austin y el centro de Texas: mensajes por llamada perdida, solicitudes de cotización y seguimiento de presupuestos. Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Usted ve el sitio terminado antes de pagar.",
    },
    description: {
      en: "Website, instant quote requests, owner alerts and missed-call texts for contractors, remodelers and builders. See your site before you pay.",
      es: "Sitio web, solicitudes de cotización, alertas al dueño y mensajes por llamada perdida para contratistas. Vea su sitio antes de pagar.",
    },
    picture: PICTURES.contractor,
    leaks: [
      {
        title: { en: "Calls you can't take on a ladder", es: "Llamadas que no puede tomar en la escalera" },
        body: { en: "A text goes out in seconds and asks for the project, the address and photos.", es: "En segundos sale un mensaje que pide el proyecto, la dirección y fotos." },
        system: "missed-call-text-back",
      },
      {
        title: { en: "Quote requests that sit in an inbox", es: "Cotizaciones que se quedan en el correo" },
        body: { en: "Every request from your site reaches your phone automatically, so you can be the first to call.", es: "Cada solicitud de su sitio llega a su teléfono en automático, para que usted llame primero." },
        system: "qr-loyalty-rewards",
      },
      {
        title: { en: "Estimates that go quiet", es: "Cotizaciones que quedan en silencio" },
        body: { en: "A follow-up goes out after you send the estimate, so the job doesn't slip away while they think.", es: "Después de mandar la cotización sale un seguimiento, para que el trabajo no se enfríe mientras lo piensan." },
        system: "repeat-client-reminders",
      },
    ],
    scene: {
      business: "Trueframe Builders",
      time: "9:48",
      lines: [
        { kind: "missed", text: { en: "Call not answered", es: "Llamada sin contestar" } },
        { kind: "in", auto: true, text: { en: "Thanks for calling Trueframe. Sorry we missed you, we're on a job site. What's the project, and what's the address or ZIP?", es: "Gracias por llamar a Trueframe. Disculpa que no contestamos, estamos en una obra. ¿Cuál es el proyecto y cuál es la dirección o código postal?" } },
        { kind: "out", text: { en: "Kitchen remodel in 78652. Can someone come this week?", es: "Remodelar mi cocina en 78652. ¿Puede venir alguien esta semana?" } },
        { kind: "in", text: { en: "Yes. Thursday at 4 PM for the walk-through?", es: "Sí. ¿El jueves a las 4 PM para verla?" } },
      ],
      result: { en: "Kitchen quote scheduled", es: "Cotización de cocina agendada" },
    },
    payback: { en: "1 saved contractor job pays for the whole month of Revenue Partner.", es: "Con 1 trabajo rescatado ya pagó el mes completo de Socio de Ingresos." },
    examples: ["contractor"],
    demo: "contractors",
    niche: "Contractors",
    faq: [
      {
        q: { en: "Can Serma build a website for my contracting business in Austin?", es: "¿Serma puede hacer el sitio de mi negocio de contratista en Austin?" },
        a: { en: "Yes. Serma builds the site and can add missed-call texts, quote requests that reach your phone, and follow-up after an estimate.", es: "Sí. Serma hace el sitio y puede sumar mensajes por llamada perdida, cotizaciones que le llegan al teléfono y seguimiento después de un presupuesto." },
      },
      {
        q: { en: "What does it cost for a contractor?", es: "¿Cuánto cuesta para un contratista?" },
        a: { en: "Plans start at $149 a month, plus a one-time build fee quoted for your business. Instant quotes and owner alerts are part of Revenue Partner at $399 a month.", es: "Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Las cotizaciones al instante y las alertas al dueño forman parte de Socio de Ingresos, a $399 al mes." },
      },
      {
        q: { en: "Do you work in English and Spanish?", es: "¿Trabajan en inglés y en español?" },
        a: { en: "Yes. We work with you in the language you prefer. Local Growth and Revenue Partner include the whole client site in English and Spanish.", es: "Sí. Trabajamos con usted en el idioma que prefiera. Crecimiento Local y Socio de Ingresos incluyen el sitio completo para sus clientes en inglés y en español." },
      },
    ],
  },
  {
    slug: "home-services",
    name: { en: "Home services", es: "Servicios del hogar" },
    line: { en: "One-time jobs into standing visits", es: "De un trabajo suelto a visitas fijas" },
    title: { en: "Turn one job into a standing visit.", es: "Convierta un trabajo en visitas fijas." },
    lead: {
      en: "For cleaners, landscapers and home repair. Serma helps neighbors find you, collects the review and reminds them when it's time again.",
      es: "Para limpieza, jardinería y reparaciones. Serma ayuda a que los vecinos lo encuentren, pide la reseña y les recuerda cuándo toca de nuevo.",
    },
    answer: {
      en: "Serma builds websites and runs follow-up for home-service businesses in Austin and Central Texas, including cleaners, landscapers and home repair: Google Maps, reviews and reminders. Plans start at $149 a month, plus a one-time build fee quoted for your business.",
      es: "Serma hace sitios web y el seguimiento para servicios del hogar en Austin y el centro de Texas, como limpieza, jardinería y reparaciones: Google Maps, reseñas y recordatorios. Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio.",
    },
    description: {
      en: "Website, Google Maps, reviews and reminders for cleaning companies, landscapers and home repair. See your site before you pay.",
      es: "Sitio web, Google Maps, reseñas y recordatorios para limpieza, jardinería y reparaciones. Vea su sitio antes de pagar.",
    },
    picture: PICTURES.landscaping,
    leaks: [
      {
        title: { en: "Neighbors who don't know you're nearby", es: "Vecinos que no saben que está cerca" },
        body: { en: "Your Google profile, your site and your service area say the same thing, so Maps can show you to people around the corner.", es: "Su perfil de Google, su sitio y su zona dicen lo mismo, para que Maps lo muestre a la gente de la vuelta." },
        system: "google-maps",
      },
      {
        title: { en: "Good jobs nobody hears about", es: "Buenos trabajos de los que nadie se entera" },
        body: { en: "The review request goes out after the job, while the yard still looks new.", es: "La solicitud de reseña sale después del trabajo, cuando el jardín todavía se ve nuevo." },
        system: "google-reviews",
      },
      {
        title: { en: "Customers who mean to book again", es: "Clientes que quieren repetir y se les olvida" },
        body: { en: "A reminder on your schedule turns “we should call them” into a date.", es: "Un recordatorio con la frecuencia que usted elija convierte el “hay que llamarles” en una fecha." },
        system: "repeat-client-reminders",
      },
    ],
    scene: {
      business: "Brightline Home",
      time: "8:20",
      lines: [
        { kind: "in", auto: true, text: { en: "Hi Chris, it's been two weeks since we cleaned your home. Want the same crew again this Friday? Reply YES.", es: "Hola Chris, ya pasaron dos semanas desde la última limpieza. ¿Quieres al mismo equipo este viernes? Responde SÍ." } },
        { kind: "out", text: { en: "YES. Same time as before please.", es: "SÍ. A la misma hora, por favor." } },
        { kind: "in", text: { en: "Friday at 9 AM. See you then.", es: "Viernes a las 9 AM. Nos vemos." } },
      ],
      result: { en: "Second visit booked", es: "Segunda visita agendada" },
    },
    payback: { en: "Every plan is one monthly price. Use the calculator with your own numbers to see what a missed job costs you.", es: "Cada plan tiene un solo precio mensual. Use la calculadora con sus propios números para ver cuánto le cuesta un trabajo perdido." },
    examples: ["service"],
    niche: "Service Businesses",
    faq: [
      {
        q: { en: "Can Serma help my cleaning, landscaping or repair business in Austin?", es: "¿Serma puede ayudar a mi negocio de limpieza, jardinería o reparaciones en Austin?" },
        a: { en: "Yes. Serma builds the site, sets up Google Maps, asks for the review after the job and reminds customers when it is time to book again.", es: "Sí. Serma hace el sitio, deja listo Google Maps, pide la reseña después del trabajo y les recuerda a sus clientes cuándo toca volver a agendar." },
      },
      {
        q: { en: "What does it cost for a home-service business?", es: "¿Cuánto cuesta para un negocio de servicios del hogar?" },
        a: { en: "Plans start at $149 a month, plus a one-time build fee quoted for your business. Reviews and reminders are included from Local Growth at $249 a month.", es: "Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Las reseñas y los recordatorios vienen desde Crecimiento Local, a $249 al mes." },
      },
      {
        q: { en: "Do you work in English and Spanish?", es: "¿Trabajan en inglés y en español?" },
        a: { en: "Yes. We work with you in the language you prefer. Local Growth and Revenue Partner include the whole client site in English and Spanish.", es: "Sí. Trabajamos con usted en el idioma que prefiera. Crecimiento Local y Socio de Ingresos incluyen el sitio completo para sus clientes en inglés y en español." },
      },
    ],
  },
  {
    slug: "auto-shops",
    name: { en: "Auto shops", es: "Talleres mecánicos" },
    line: { en: "Bays booked, calls covered", es: "Taller lleno, llamadas atendidas" },
    title: { en: "A missed call is a car in someone else's bay.", es: "Una llamada perdida es un carro en otro taller." },
    lead: {
      en: "You're under a hood when the phone rings. Serma texts the driver back and has the problem written down by the time you're done.",
      es: "Usted está bajo un cofre cuando suena el teléfono. Serma le escribe al conductor y, cuando usted termina, el problema ya está anotado.",
    },
    answer: {
      en: "Serma builds websites and runs follow-up for independent auto shops in Austin and Central Texas: Google Maps, missed-call texts and service reminders. Plans start at $149 a month, plus a one-time build fee quoted for your business.",
      es: "Serma hace sitios web y el seguimiento para talleres mecánicos independientes en Austin y el centro de Texas: Google Maps, mensajes por llamada perdida y recordatorios de servicio. Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio.",
    },
    description: {
      en: "Website, Google Maps, missed-call texts and service reminders for independent auto repair shops. See your site before you pay.",
      es: "Sitio web, Google Maps, mensajes por llamada perdida y recordatorios de servicio para talleres. Vea su sitio antes de pagar.",
    },
    picture: PICTURES.autoShop,
    leaks: [
      {
        title: { en: "Drivers who need an answer now", es: "Conductores que necesitan respuesta ya" },
        body: { en: "A car that won't start doesn't wait for a call back. The text reaches them first.", es: "Un carro que no prende no espera a que le devuelvan la llamada. El mensaje llega primero." },
        system: "missed-call-text-back",
      },
      {
        title: { en: "Shoppers who don't know which shop to trust", es: "Gente que no sabe en qué taller confiar" },
        body: { en: "Recent reviews from real customers do that work for you.", es: "Las reseñas recientes de clientes reales hacen ese trabajo por usted." },
        system: "google-reviews",
      },
      {
        title: { en: "Oil changes that go somewhere else", es: "Cambios de aceite que se van a otro lado" },
        body: { en: "A reminder on your schedule brings the car back to you.", es: "Un recordatorio con la frecuencia que usted elija trae el carro de vuelta." },
        system: "repeat-client-reminders",
      },
    ],
    scene: {
      business: "Northgate Auto Repair",
      time: "10:26",
      lines: [
        { kind: "missed", text: { en: "Call not answered", es: "Llamada sin contestar" } },
        { kind: "in", auto: true, text: { en: "Thanks for calling Northgate. Sorry we missed you, we're under a car right now. What's going on with yours?", es: "Gracias por llamar a Northgate. Disculpa que no contestamos, estamos debajo de un carro. ¿Qué le pasa al tuyo?" } },
        { kind: "out", text: { en: "Brakes are grinding. Can you look at it tomorrow?", es: "Rechinan los frenos. ¿Lo pueden ver mañana?" } },
        { kind: "in", text: { en: "Yes, 8:30 AM works. See you then.", es: "Sí, a las 8:30 AM. Aquí te esperamos." } },
      ],
      result: { en: "Brake job booked for tomorrow", es: "Trabajo de frenos para mañana" },
    },
    payback: { en: "Every plan is one monthly price. Use the calculator with your own numbers to see what a missed job costs you.", es: "Cada plan tiene un solo precio mensual. Use la calculadora con sus propios números para ver cuánto le cuesta un trabajo perdido." },
    examples: ["auto"],
    niche: "Service Businesses",
    faq: [
      {
        q: { en: "Can Serma build a website for my auto shop in Austin?", es: "¿Serma puede hacer el sitio de mi taller en Austin?" },
        a: { en: "Yes. Serma builds the site, sets up Google Maps, texts drivers back when you miss a call and can remind them when service is due.", es: "Sí. Serma hace el sitio, deja listo Google Maps, le escribe al conductor cuando usted no puede contestar y puede recordarle cuando toca el servicio." },
      },
      {
        q: { en: "What does it cost for an auto shop?", es: "¿Cuánto cuesta para un taller?" },
        a: { en: "Plans start at $149 a month, plus a one-time build fee quoted for your shop. Missed-call text-back is included in every plan.", es: "Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. El mensaje por llamada perdida viene en todos los planes." },
      },
      {
        q: { en: "Do you work in English and Spanish?", es: "¿Trabajan en inglés y en español?" },
        a: { en: "Yes. We work with you in the language you prefer. Local Growth and Revenue Partner include the whole client site in English and Spanish.", es: "Sí. Trabajamos con usted en el idioma que prefiera. Crecimiento Local y Socio de Ingresos incluyen el sitio completo para sus clientes en inglés y en español." },
      },
    ],
  },
  {
    slug: "coffee-shops-bakeries",
    name: { en: "Coffee shops and bakeries", es: "Cafeterías y panaderías" },
    line: { en: "The morning rush, every morning", es: "La fila de la mañana, todos los días" },
    title: { en: "Make the morning rush a habit.", es: "Que la fila de la mañana se vuelva costumbre." },
    lead: {
      en: "The seventh coffee is on the house and the first six are at your counter. Serma runs the card, the reviews and the afternoon offers.",
      es: "El séptimo café va por la casa y los primeros seis se venden en su mostrador. Serma maneja la tarjeta, las reseñas y las ofertas de la tarde.",
    },
    answer: {
      en: "Serma builds websites and runs follow-up for coffee shops and bakeries in Austin and Central Texas: QR punch cards, reviews and slow-afternoon offers. Plans start at $149 a month, plus a one-time build fee quoted for your business.",
      es: "Serma hace sitios web y el seguimiento para cafeterías y panaderías en Austin y el centro de Texas: tarjeta de sellos QR, reseñas y ofertas para tardes flojas. Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio.",
    },
    description: {
      en: "Website, QR punch cards, reviews and slow-afternoon offers for coffee shops and bakeries. See your site before you pay.",
      es: "Sitio web, tarjeta de sellos QR, reseñas y ofertas para tardes flojas en cafeterías y panaderías. Vea su sitio antes de pagar.",
    },
    picture: PICTURES.bakery,
    leaks: [
      {
        title: { en: "Visitors who come in once", es: "Visitas de una sola vez" },
        body: { en: "The punch card lives on their phone, so it's there the next time they want a coffee.", es: "La tarjeta de sellos vive en su teléfono, así que ahí está la próxima vez que quieran un café." },
        system: "qr-loyalty-rewards",
      },
      {
        title: { en: "Slow afternoons", es: "Tardes flojas" },
        body: { en: "A dollar off between two and five, sent to regulars who said yes to offers.", es: "Un dólar de descuento de dos a cinco, para clientes que aceptaron recibir ofertas." },
        system: "slow-day-promos",
      },
      {
        title: { en: "Visitors choosing from a map", es: "Gente que elige desde el mapa" },
        body: { en: "Right hours, good photos and recent reviews decide where they stop.", es: "El horario correcto, buenas fotos y reseñas recientes deciden dónde se detienen." },
        system: "google-maps",
      },
    ],
    scene: {
      business: "Roast & Ritual Coffee",
      time: "7:52",
      lines: [
        { kind: "missed", text: { en: "Call not answered", es: "Llamada sin contestar" } },
        { kind: "in", auto: true, text: { en: "Thanks for calling Roast & Ritual. Sorry we missed you, it's the morning rush. Text your order and we'll have it ready for pickup.", es: "Gracias por llamar a Roast & Ritual. Disculpa que no contestamos, es la hora pico. Escríbenos tu orden y la tendremos lista." } },
        { kind: "out", text: { en: "2 lattes and a breakfast burrito at 8:15?", es: "¿2 lattes y un burrito de desayuno a las 8:15?" } },
        { kind: "in", text: { en: "On it. See you at 8:15.", es: "Va. Te esperamos a las 8:15." } },
      ],
      result: { en: "Morning order saved", es: "Pedido de la mañana, rescatado" },
    },
    payback: { en: "15 repeat food orders pay for the whole month of Revenue Partner.", es: "Con 15 pedidos que se repiten ya pagó el mes completo de Socio de Ingresos." },
    examples: ["restaurant"],
    demo: "coffee-shop",
    niche: "Restaurants",
    faq: [
      {
        q: { en: "Can Serma build a website for my coffee shop or bakery in Austin?", es: "¿Serma puede hacer el sitio de mi cafetería o panadería en Austin?" },
        a: { en: "Yes. Serma builds the site and can add a QR punch card, review requests and offers for slow afternoons.", es: "Sí. Serma hace el sitio y puede sumar una tarjeta de sellos QR, solicitud de reseñas y ofertas para las tardes flojas." },
      },
      {
        q: { en: "What does it cost for a coffee shop or bakery?", es: "¿Cuánto cuesta para una cafetería o panadería?" },
        a: { en: "Plans start at $149 a month, plus a one-time build fee quoted for your business. QR rewards are included in Revenue Partner at $399 a month.", es: "Los planes empiezan en $149 al mes, más un pago único por hacer el sitio, cotizado según su negocio. Las recompensas QR vienen en Socio de Ingresos, a $399 al mes." },
      },
      {
        q: { en: "Do you work in English and Spanish?", es: "¿Trabajan en inglés y en español?" },
        a: { en: "Yes. We work with you in the language you prefer. Local Growth and Revenue Partner include the whole client site in English and Spanish.", es: "Sí. Trabajamos con usted en el idioma que prefiera. Crecimiento Local y Socio de Ingresos incluyen el sitio completo para sus clientes en inglés y en español." },
      },
    ],
  },
];

/** Slugs come from generateStaticParams, so an unknown one never reaches this. */
export const industry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug)!;
