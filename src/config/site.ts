/**
 * Business details used across the site and legal pages.
 */
export const siteConfig = {
  name: "SermaWebDesign",
  /** Public service area. No street address is published. */
  serviceArea: {
    en: "Austin and Central Texas",
    es: "Austin y el centro de Texas",
  },
  /** Registered legal name of the business (e.g. "SermaWebDesign LLC"). */
  legalEntity: "SermaWebDesign",
  /**
   * Where "Book a Live System Demo" sends people (mailto:) and the privacy/legal contact.
   */
  contactEmail: "serma.support@gmail.com",
  /** Optional "Call us" button. Leave null to hide it. Example: { display: "(312) 555-0100", e164: "+13125550100" } */
  contactPhone: { display: "(512) 774-0374", e164: "+15127740374" } as { display: string; e164: string } | null,
  /**
   * Pre-filled "Text us" body. Keep `?&body=` so the same href opens Messages on iOS and Android.
   */
  smsPreviewBody: {
    en: "Hey! I'm interested in getting more clients for my business — can you show me a free preview?",
    es: "¡Hola! Me interesa conseguir más clientes para mi negocio — ¿me pueden mostrar una vista previa gratis?",
  },
  /** The email "Contact us" opens, already written. The customer fills in what they like and presses send. */
  previewEmail: {
    en: {
      subject: "Free website preview for my business",
      body: "Hi Serma,\n\nI'd like to see a free preview of a website for my business.\n\nBusiness name: \nType of business: \nCity: \nBest phone number: \n\nYou can reply to this email or call me.\n\nThank you!",
    },
    es: {
      subject: "Vista previa gratis para mi negocio",
      body: "Hola, Serma:\n\nMe gustaría ver una vista previa gratis de un sitio web para mi negocio.\n\nNombre del negocio: \nTipo de negocio: \nCiudad: \nTeléfono: \n\nPueden responder a este correo o llamarme.\n\n¡Gracias!",
    },
  },
  /** State whose law governs the Terms of Service. */
  governingLaw: {
    en: "the State of Texas, United States",
    es: "el Estado de Texas, Estados Unidos",
  },
  /** Bump this whenever the legal pages change. */
  legalLastUpdated: "2026-12-25",
} as const;

/** Extra encode for characters some SMS apps mishandle even after encodeURIComponent. */
function encodeSmsBody(body: string): string {
  return encodeURIComponent(body).replace(/[!'()*]/g, (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`);
}

/** sms: href with a locale-specific preview request. `?&body=` works on iOS and Android. */
export function smsPreviewHref(locale: "en" | "es"): string | null {
  if (!siteConfig.contactPhone) return null;
  return `sms:${siteConfig.contactPhone.e164}?&body=${encodeSmsBody(siteConfig.smsPreviewBody[locale])}`;
}

/** mailto: href with the preview request already written. Line breaks are CRLF, as mail apps expect. */
export function mailPreviewHref(locale: "en" | "es"): string {
  const { subject, body } = siteConfig.previewEmail[locale];
  const q = (v: string) => encodeURIComponent(v.replace(/\n/g, "\r\n"));
  return `mailto:${siteConfig.contactEmail}?subject=${q(subject)}&body=${q(body)}`;
}
