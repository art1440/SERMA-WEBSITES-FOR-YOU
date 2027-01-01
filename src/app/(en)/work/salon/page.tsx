import "@/styles/demos/salon.css";
import { salonBody, salonDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { SalonDemo } from "@/components/work/demos/SalonDemo";

export const metadata = demoMetadata("salon");

export default function SalonPage() {
  return (
    <DemoShell id="salon" className={`${salonDisplay.variable} ${salonBody.variable} min-h-screen antialiased`}>
      <SalonDemo />
    </DemoShell>
  );
}
