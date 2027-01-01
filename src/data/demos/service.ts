import { demoImage, heroImage } from "./index";

/**
 * Brightline Home (fictional plumbing, electrical and HVAC company). Every user-facing string on
 * /work/service/ lives here, in US English and in formal ("usted") Spanish. Prices are example
 * starting points in USD. Photos are AI-generated (see README).
 */

const tech = (name: string, en: string, es: string) => demoImage("service", `tech-${name}`, { en, es }, 1120, 1400);

export const service = {
  id: "service" as const,
  business: "Brightline Home",
  phone: "(555) 555-0171",
  address: "Greater Lakeview",
  hours: [
    { days: { en: "Monday – Saturday", es: "Lunes a sábado" }, time: { en: "7am – 9pm", es: "7:00 – 21:00" } },
    { days: { en: "Sunday", es: "Domingo" }, time: { en: "8am – 6pm", es: "8:00 – 18:00" } },
  ],
  nav: {
    broken: { en: "What broke?", es: "¿Qué falló?" },
    job: { en: "A real morning", es: "Una mañana" },
    promise: { en: "Our word", es: "Nuestra palabra" },
    visit: { en: "Area and hours", es: "Zona y horario" },
    book: { en: "Book a tech", es: "Pedir técnico" },
    home: { en: "Brightline Home, top of page", es: "Brightline Home, inicio de la página" },
    primary: { en: "Main", es: "Principal" },
  },
  hero: {
    title: { en: "Back on by tonight.", es: "Esta noche ya funciona." },
    intro: {
      en: "Plumbing, power and heat in Greater Lakeview. Fixed the same day, seven days a week.",
      es: "Plomería, luz y calefacción en Greater Lakeview. El mismo día, los siete días de la semana.",
    },
    cta: { en: "Book a tech for today", es: "Pida un técnico para hoy" },
    switchName: { en: "House power", es: "Luz de la casa" },
    hint: { en: "Go on, flip it", es: "Ande, pruébelo" },
    off: heroImage("service", "house-off", { en: "A white two-storey house at dusk with every window dark", es: "Una casa blanca de dos pisos al anochecer con todas las ventanas apagadas" }, 1600, 900),
    on: heroImage("service", "house-on", { en: "The same house with its porch light and windows glowing warm", es: "La misma casa con la luz del porche y las ventanas encendidas" }, 1600, 900),
  },
  services: {
    title: { en: "What broke?", es: "¿Qué falló?" },
    lead: { en: "Pick one. You get a starting price before you pick up the phone.", es: "Elija una opción. Verá un precio inicial antes de llamar." },
    from: { en: "from", es: "desde" },
    visit: {
      en: "$89 gets a tech to your door with a fixed written price. Go ahead and it comes off the bill.",
      es: "Por $89 va un técnico y le da un precio cerrado por escrito. Si sigue adelante, se descuenta.",
    },
    book: { en: "Send someone", es: "Mándenme a alguien" },
    items: [
      {
        id: "plumbing",
        name: { en: "Plumbing", es: "Plomería" },
        symptom: { en: "Water where it shouldn’t be", es: "Agua donde no debería" },
        now: { en: "Turn the valve under the sink clockwise until it stops. We will take it from there.", es: "Gire a la derecha la llave bajo el fregadero hasta el tope. De ahí seguimos nosotros." },
        image: tech("plumbing", "A plumber with a headlamp kneels at an open sink cabinet, a red bucket beside her", "Una plomera con linterna frontal arrodillada ante un mueble de fregadero abierto, con una cubeta roja al lado"),
        jobs: [
          { name: { en: "Drain clearing", es: "Destape de desagüe" }, from: 149 },
          { name: { en: "Toilet repair", es: "Reparación de inodoro" }, from: 165 },
          { name: { en: "Faucet replacement", es: "Cambio de llave del agua" }, from: 210 },
        ],
      },
      {
        id: "electrical",
        name: { en: "Electrical", es: "Electricidad" },
        symptom: { en: "Half the house is dark", es: "Media casa sin luz" },
        now: { en: "Leave the breaker off if it trips twice. It is doing its job.", es: "Si el interruptor salta dos veces, déjelo apagado. Está haciendo su trabajo." },
        image: tech("electrical", "An electrician lights an open breaker panel with a flashlight in a dark basement", "Un electricista ilumina con linterna un panel eléctrico abierto en un sótano oscuro"),
        jobs: [
          { name: { en: "Outlet or switch", es: "Enchufe o interruptor" }, from: 129 },
          { name: { en: "Ceiling fan install", es: "Instalación de ventilador" }, from: 195 },
          { name: { en: "Panel upgrade", es: "Cambio de panel eléctrico" }, from: 2400 },
        ],
      },
      {
        id: "hvac",
        name: { en: "Heating & cooling", es: "Calefacción y aire" },
        symptom: { en: "We can see our breath", es: "Se nos ve el aliento" },
        now: { en: "Check the filter first. A blocked one shuts a good furnace down.", es: "Revise primero el filtro. Uno tapado apaga una calefacción sana." },
        image: tech("heating", "A heating technician crouches at the open front of a furnace, lit by its burner", "Un técnico de calefacción en cuclillas ante una caldera abierta, iluminado por el quemador"),
        jobs: [
          { name: { en: "Seasonal tune-up", es: "Revisión de temporada" }, from: 119 },
          { name: { en: "Thermostat install", es: "Instalación de termostato" }, from: 185 },
          { name: { en: "AC repair", es: "Reparación de aire" }, from: 229 },
        ],
      },
      {
        id: "water",
        name: { en: "Water heaters", es: "Calentadores de agua" },
        symptom: { en: "The shower went cold", es: "La ducha salió fría" },
        now: { en: "A puddle under the tank means replace it, and we carry the 50-gallon on the truck.", es: "Un charco bajo el tanque significa cambiarlo. Llevamos uno de 50 galones en el camión." },
        image: tech("water", "A technician tightens a copper fitting on top of a white water heater in a dark basement", "Una técnica aprieta una conexión de cobre sobre un calentador blanco en un sótano oscuro"),
        jobs: [
          { name: { en: "Flush and inspection", es: "Purga e inspección" }, from: 139 },
          { name: { en: "Repair", es: "Reparación" }, from: 189 },
          { name: { en: "50-gallon tank, installed", es: "Tanque de 50 galones, instalado" }, from: 1650 },
        ],
      },
    ],
  },
  work: {
    title: { en: "One sink, one morning.", es: "Un fregadero, una mañana." },
    before: demoImage("service", "before", { en: "A rusted, leaking trap under a kitchen sink, with water in the cabinet", es: "Un sifón oxidado y con fuga bajo un fregadero, con agua en el mueble" }, 1024, 688),
    after: demoImage("service", "after", { en: "The same cabinet dry, with new white pipes and a new shut-off valve", es: "El mismo mueble seco, con tubería blanca nueva y una llave de paso nueva" }, 1024, 688),
    labels: { before: { en: "9:52am", es: "9:52" }, after: { en: "11:20am", es: "11:20" } },
    sliderName: { en: "Compare before and after the repair", es: "Comparar antes y después de la reparación" },
    valueText: { en: "{n}% after", es: "{n}% después" },
    hint: { en: "Drag to see the repair", es: "Arrastre para ver la reparación" },
    facts: [
      { at: { en: "9:10am", es: "9:10" }, what: { en: "You call. A person answers.", es: "Usted llama. Contesta una persona." } },
      { at: { en: "9:52am", es: "9:52" }, what: { en: "We are under the sink.", es: "Ya estamos bajo el fregadero." } },
      { at: { en: "11:20am", es: "11:20" }, what: { en: "New trap, new valve, dry cabinet.", es: "Sifón nuevo, llave nueva, mueble seco." } },
      { at: { en: "$385", es: "$385" }, what: { en: "Quoted and paid. Same number.", es: "Cotizado y pagado. La misma cifra." } },
    ],
  },
  promise: {
    title: { en: "Our word", es: "Nuestra palabra" },
    lines: [
      { en: "The price we quote is the price you pay.", es: "El precio que le damos es el que paga." },
      { en: "If it fails within a year, we fix it free.", es: "Si falla antes de un año, lo arreglamos gratis." },
      { en: "You see a name and a face before we knock.", es: "Ve nombre y cara antes de que toquemos la puerta." },
    ],
  },
  reviewsTitle: { en: "From houses that are back on.", es: "De casas que ya funcionan." },
  reviews: [
    {
      quote: { en: "Water was coming through the ceiling at eight. By nine there was a plumber in it.", es: "A las ocho entraba agua por el techo. A las nueve ya había un plomero ahí arriba." },
      name: "Priya S.",
      where: "North Shore",
    },
    {
      quote: { en: "Furnace died the week of the first frost. Heat was back on before dinner.", es: "La calefacción murió la semana de la primera helada. Volvió antes de la cena." },
      name: "Mark & Jo T.",
      where: "Elm Grove",
    },
    {
      quote: { en: "He gave me two options and did the cheaper one properly.", es: "Me dio dos opciones e hizo bien la más barata." },
      name: "Denise O.",
      where: "Westbrook",
    },
  ],
  visit: {
    title: { en: "We’re up.", es: "Estamos despiertos." },
    lead: { en: "Twenty miles around Lakeview. Just outside? Call anyway and we will tell you honestly if we can make it.", es: "Veinte millas alrededor de Lakeview. ¿Vive justo fuera? Llame igual y le diremos con honestidad si llegamos." },
    places: ["Lakeview", "North Shore", "Elm Grove", "Westbrook", "Harbor Heights", "Pine Ridge", "Millbrook", "Cedar Flats"],
  },
  footer: {
    tagline: { en: "Plumbing, power and heat.", es: "Plomería, luz y calefacción." },
    credit: { en: "Example site by Serma", es: "Sitio de ejemplo de Serma" },
  },
};
