import "@/styles/demos/service.css";
import { serviceBody, serviceDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { ServiceDemo } from "@/components/work/demos/ServiceDemo";

export const metadata = demoMetadata("service");

export default function ServicePage() {
  return (
    <DemoShell id="service" className={`${serviceDisplay.variable} ${serviceBody.variable} min-h-screen antialiased`}>
      <ServiceDemo />
    </DemoShell>
  );
}
