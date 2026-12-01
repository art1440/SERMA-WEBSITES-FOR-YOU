"use client";

import dynamic from "next/dynamic";
import { HeroChapter } from "@/components/chapters/HeroChapter";
import { Navbar } from "@/components/layout/Navbar";
import { StickyCta } from "@/components/layout/StickyCta";
import { TabPanels } from "@/components/layout/TabPanels";
import { Stage } from "@/components/three/Stage";
import { DocumentTitle } from "@/components/ui/DocumentTitle";
import { useLanguage } from "@/context/LanguageContext";
import { NicheProvider } from "@/context/NicheContext";
import { SceneProvider } from "@/context/SceneContext";
import { TabsProvider } from "@/context/TabsContext";

/**
 * Below the hero. Split out of the first script so the hero can hydrate without
 * waiting on the gallery, the comparison, pricing, or the footer.
 * They are still rendered on the server, so the HTML and the layout do not change.
 */
const InclusionsList = dynamic(() => import("@/components/sections/InclusionsList").then((m) => m.InclusionsList));
const WorkGallery = dynamic(() => import("@/components/sections/work/WorkGallery").then((m) => m.WorkGallery));
const ComparisonMatrix = dynamic(() => import("@/components/sections/ComparisonMatrix").then((m) => m.ComparisonMatrix));
const PricingSection = dynamic(() => import("@/components/sections/PricingSection").then((m) => m.PricingSection));
const Footer = dynamic(() => import("@/components/layout/Footer").then((m) => m.Footer));

/**
 * One page: every section stacked in order; the navbar scrolls between them.
 * Transparent sections (the pricing finale) reveal the fixed 3D <Stage>;
 * opaque sections cover it. Each keeps its own scroll choreography.
 */
export default function HomePage() {
  const { t } = useLanguage();
  return (
    <SceneProvider>
      <NicheProvider>
        <TabsProvider>
          <DocumentTitle title={t.meta.title} />
          <span id="top" aria-hidden="true" />
          <Stage />
          <Navbar overHeroAtTop />
          <StickyCta />
          <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
            <TabPanels
              panels={[
                { id: "home", node: <HeroChapter /> },
                { id: "included", node: <InclusionsList /> },
                { id: "work", node: <WorkGallery /> },
                { id: "compare", node: <ComparisonMatrix /> },
                { id: "pricing", node: <PricingSection /> },
              ]}
            />
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
        </TabsProvider>
      </NicheProvider>
    </SceneProvider>
  );
}
