import "@/styles/demos/barbershop.css";
import { barberBody, barberDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { BarbershopDemo } from "@/components/work/demos/BarbershopDemo";

export const metadata = demoMetadata("barbershop");

export default function BarbershopPage() {
  return (
    <DemoShell
      id="barbershop"
      className={`${barberDisplay.variable} ${barberBody.variable} min-h-screen antialiased`}
    >
      <BarbershopDemo />
    </DemoShell>
  );
}
