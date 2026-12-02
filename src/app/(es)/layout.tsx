import type { ReactNode } from "react";
import { RootDocument } from "@/components/layout/RootDocument";
import "../globals.css";
import "../motion.css";
import "../boot-loader.css";

export { metadata, viewport } from "../root-meta";

/** Spanish routes. The server sends <html lang="es">; the language provider keeps it in sync. */
export default function SpanishLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="es">{children}</RootDocument>;
}
