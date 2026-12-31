import type { Picture } from "./types";

/**
 * Photography. Every picture here is an AI-generated illustration (see README, "Site photography"),
 * not a photo of a client, an employee or the founders. Do not caption them as if they were.
 */
const W = [2400, 1600, 960, 640];
const M = [1600, 960, 640];

export const PICTURES = {
  barbershop: { name: "barbershop", widths: W, ratio: 16 / 9, focus: "34% 40%", alt: { en: "A barber in a blue shirt trimming a customer's hair beside the shop window.", es: "Un barbero con camisa azul le corta el cabello a un cliente junto a la ventana." } },
  foodTruck: { name: "food-truck", widths: W, ratio: 16 / 9, focus: "30% 40%", alt: { en: "A cook in a blue apron working the grill inside a food truck while a line waits outside.", es: "Una cocinera con delantal azul trabaja la plancha en un food truck mientras la fila espera afuera." } },
  contractor: { name: "contractor", widths: W, ratio: 16 / 9, focus: "30% 40%", alt: { en: "A builder in a blue shirt cutting plywood in front of a framed house.", es: "Un contratista con camisa azul corta madera frente a una casa en construcción." } },
  autoShop: { name: "auto-shop", widths: W, ratio: 16 / 9, focus: "34% 40%", alt: { en: "A mechanic in blue coveralls working under the hood of a car.", es: "Una mecánica con overol azul trabaja bajo el cofre de un carro." } },
  salon: { name: "salon", widths: M, ratio: 2352 / 1760, alt: { en: "A stylist in blue sectioning a client's hair beside a mirror.", es: "Una estilista vestida de azul separa el cabello de una clienta junto al espejo." } },
  restaurant: { name: "restaurant", widths: M, ratio: 2352 / 1760, alt: { en: "A cook in a blue shirt setting two hot plates on the kitchen pass.", es: "Un cocinero con camisa azul pone dos platos calientes en la barra de la cocina." } },
  landscaping: { name: "landscaping", widths: M, ratio: 2352 / 1760, alt: { en: "A landscaper in blue trimming a hedge in front of a home.", es: "Un jardinero vestido de azul recorta un arbusto frente a una casa." } },
  bakery: { name: "bakery", widths: M, ratio: 2352 / 1760, alt: { en: "A baker in a blue apron sliding a tray of fresh rolls into the display case.", es: "Una panadera con delantal azul acomoda una charola de pan en la vitrina." } },
  cleaning: { name: "cleaning", widths: M, ratio: 2352 / 1760, alt: { en: "A cleaner in a blue shirt wiping down a kitchen counter.", es: "Una persona de limpieza con camisa azul limpia la barra de una cocina." } },
  counter: { name: "counter", widths: M, ratio: 2352 / 1760, alt: { en: "Two people going over an open notebook on a shop counter.", es: "Dos personas revisan un cuaderno abierto en el mostrador de un negocio." } },
  street: { name: "main-street", widths: [2800, 1920, 1280, 768], ratio: 3061 / 1312, focus: "60% 50%", alt: { en: "A main street at dawn, with one shop owner lifting the shutter to open.", es: "Una calle comercial al amanecer, con un dueño levantando la cortina de su negocio." } },
  dusk: { name: "corner-shop", widths: W, ratio: 16 / 9, focus: "75% 50%", alt: { en: "A corner shop with a blue awning and warm windows at dusk.", es: "Un negocio de esquina con toldo azul y ventanas iluminadas al anochecer." } },
} satisfies Record<string, Picture>;
