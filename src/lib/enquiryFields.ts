/**
 * Field limits (also enforced in the browser with maxLength). `need` has to hold the longest plan the
 * builder can write (about 1,050 characters in Spanish) plus whatever the visitor adds to it.
 */
export const MAX = { name: 80, business: 120, phone: 25, need: 2000 } as const;
/** A real person takes longer than this to fill the boxes; faster submissions are bots. */
export const MIN_FILL_MS = 3000;

/**
 * Plain text only: strips control characters, angle brackets (no HTML or script can
 * ride along into the inbox or the Netlify dashboard), collapses runs of spaces and
 * caps the length. Line breaks are kept only where asked (the "what do you need" box).
 */
export function clean(value: FormDataEntryValue | null, max: number, keepLines = false) {
  let v = String(value ?? "")
    .normalize("NFKC")
    .replace(keepLines ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "");
  v = keepLines ? v.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : v.replace(/\s+/g, " ");
  return v.trim().slice(0, max);
}
