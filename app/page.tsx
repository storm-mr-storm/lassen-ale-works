import Hero from "@/components/sections/Hero";
import FeaturedBrews from "@/components/sections/FeaturedBrews";
import FromTheKitchen from "@/components/sections/FromTheKitchen";
import Events from "@/components/sections/Events";
import Locations from "@/components/sections/Locations";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedBrews />
      <FromTheKitchen />
      <Events />
      <Locations />
    </>
  );
}
