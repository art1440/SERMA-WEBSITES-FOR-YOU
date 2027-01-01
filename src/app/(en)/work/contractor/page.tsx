import "@/styles/demos/contractor.css";
import { contractorBody, contractorDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { ContractorDemo } from "@/components/work/demos/ContractorDemo";

export const metadata = demoMetadata("contractor");

export default function ContractorPage() {
  return (
    <DemoShell id="contractor" className={`${contractorDisplay.variable} ${contractorBody.variable} min-h-screen antialiased`}>
      <ContractorDemo />
    </DemoShell>
  );
}
