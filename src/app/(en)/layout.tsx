import type { ReactNode } from "react";
import { RootDocument } from "@/components/layout/RootDocument";
import "../globals.css";
import "../motion.css";
import "../boot-loader.css";

export { metadata, viewport } from "../root-meta";

/** English routes. `lang` is on the server HTML, not patched in the browser. */
export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
