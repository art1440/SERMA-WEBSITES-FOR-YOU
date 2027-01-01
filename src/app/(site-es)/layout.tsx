import type { ReactNode } from "react";
import { SiteDocument } from "@/components/site/SiteDocument";
import "@/styles/site.css";
import "@/styles/home.css";
import "@/styles/pages.css";

export { siteViewport as viewport } from "@/lib/site/meta";

export default function SpanishSiteLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
