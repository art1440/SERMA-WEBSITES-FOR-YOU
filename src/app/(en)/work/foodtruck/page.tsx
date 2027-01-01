import "@/styles/demos/foodtruck.css";
import { truckBody, truckDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { FoodTruckDemo } from "@/components/work/demos/FoodTruckDemo";

export const metadata = demoMetadata("foodtruck");

export default function FoodTruckPage() {
  return (
    <DemoShell id="foodtruck" className={`${truckDisplay.variable} ${truckBody.variable} min-h-screen antialiased`}>
      <FoodTruckDemo />
    </DemoShell>
  );
}
