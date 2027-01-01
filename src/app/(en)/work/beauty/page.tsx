import "@/styles/demos/beauty.css";
import { beautyBody, beautyDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { BeautyDemo } from "@/components/work/demos/BeautyDemo";

export const metadata = demoMetadata("beauty");

export default function BeautyPage() {
  return (
    <DemoShell id="beauty" className={`${beautyDisplay.variable} ${beautyBody.variable} min-h-screen antialiased`}>
      <BeautyDemo />
    </DemoShell>
  );
}
