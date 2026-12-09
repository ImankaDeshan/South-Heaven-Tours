import Navbar from "../Components/Navbar";
import Hero from "./Home/Hero";
import PopularLocations from "./Home/Popularlocations";
import WhyChooseUs from "./Home/WhyChooseUs";
import ServiceCategories from "./Home/ServiceCategories";
import VehiclesSection from "./Home/VehiclesSection";
import AirportTransfer from "./Home/AirportTransfer";
import PlanTrip from "./Home/PlanTrip";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PopularLocations />
        <ServiceCategories />
        <WhyChooseUs />

        <AirportTransfer />
        <VehiclesSection />
        <PlanTrip />
      </main>
    </>
  );
}
