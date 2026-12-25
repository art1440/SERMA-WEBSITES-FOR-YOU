/**
 * Business details used across the site and legal pages.
 */
export const siteConfig = {
  name: "SermaWebDesign",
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
