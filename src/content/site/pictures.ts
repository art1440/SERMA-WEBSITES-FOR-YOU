import type { Picture } from "./types";

/**
 * Photography. Every picture here is an AI-generated illustration (see README, "Site photography"),
 * not a photo of a client, an employee or the founders. Do not caption them as if they were.
 */
const W = [2400, 1600, 960, 640];
const M = [1600, 960, 640];

/** In the file names. /media is cached for a year, so a changed picture needs the next number. */
export const PICTURE_VERSION = "v2";

export const PICTURES = {
  barbershop: { name: "barbershop", widths: W, ratio: 2720 / 1536, focus: "34% 40%", alt: { en: "A barber with tattooed arms running clippers up the side of a customer's fade in a dark shop.", es: "Un barbero con los brazos tatuados pasa la máquina por el fade de un cliente en un local a media luz." } },
  foodTruck: { name: "food-truck", widths: W, ratio: 2720 / 1536, focus: "26% 40%", alt: { en: "A cook turning meat and tortillas on the griddle of a pink taco truck while a line waits outside.", es: "Un taquero voltea carne y tortillas en la plancha de un food truck rosa mientras la fila espera afuera." } },
  contractor: { name: "contractor", widths: W, ratio: 2720 / 1536, focus: "22% 40%", alt: { en: "A carpenter cutting a board with a circular saw inside a framed house, dust lit by the low sun.", es: "Un carpintero corta una tabla con sierra circular dentro de una casa en obra, con el polvo a contraluz." } },
  autoShop: { name: "auto-shop", widths: W, ratio: 2720 / 1536, focus: "34% 40%", alt: { en: "A mechanic working a ratchet under a raised hood, lit by a hanging work light.", es: "Un mecánico aprieta un perno bajo el cofre abierto, alumbrado por una lámpara de taller." } },
  landscaping: { name: "landscaping", widths: M, ratio: 2352 / 1760, focus: "40% 40%", alt: { en: "A man in a straw hat mowing a front lawn in low evening sun.", es: "Un hombre con sombrero de paja corta el pasto de una casa con el sol de la tarde." } },
  bakery: { name: "bakery", widths: M, ratio: 2336 / 1752, alt: { en: "Two hands setting down a warm tray of conchas and croissants beside a cup of coffee.", es: "Dos manos ponen sobre la mesa una charola de conchas y croissants recién hechos junto a un café." } },
  street: { name: "main-street", widths: [2800, 1920, 1280, 768], ratio: 6122 / 2624, focus: "80% 50%", alt: { en: "A wet main street before sunrise with one shop already lit.", es: "Una calle comercial mojada antes del amanecer, con un solo negocio ya encendido." } },
  dusk: { name: "corner-shop", widths: W, ratio: 2720 / 1530, focus: "75% 50%", alt: { en: "A brick corner shop with warm windows on a quiet street at night.", es: "Un negocio de esquina en ladrillo con las ventanas encendidas en una calle tranquila de noche." } },
} satisfies Record<string, Picture>;
