import "@/styles/demos/restaurant.css";
import { restaurantBody, restaurantDisplay } from "../fonts";
import { demoMetadata } from "../demo-metadata";
import { DemoShell } from "@/components/work/DemoShell";
import { RestaurantDemo } from "@/components/work/demos/RestaurantDemo";

export const metadata = demoMetadata("restaurant");

export default function RestaurantPage() {
  return (
    <DemoShell id="restaurant" className={`${restaurantDisplay.variable} ${restaurantBody.variable} min-h-screen antialiased`}>
      <RestaurantDemo />
    </DemoShell>
  );
}
