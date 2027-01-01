import "@/styles/demos/auto.css";
import { autoBody, autoDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { AutoDemo } from "@/components/work/demos/AutoDemo";

export const metadata = demoMetadata("auto");

export default function AutoPage() {
  return (
    <DemoShell id="auto" className={`${autoDisplay.variable} ${autoBody.variable} min-h-screen antialiased`}>
      <AutoDemo />
    </DemoShell>
  );
}
