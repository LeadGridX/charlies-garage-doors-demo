import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EmergencyStory from "@/components/EmergencyStory";
import DoorTravel from "@/components/DoorTravel";
import { TrustBar, Stats, Services, Pricing, Testimonials } from "@/components/Sections";
import Footer from "@/components/Footer";

/** Single-page demo site. Each section lives in its own component. */
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <EmergencyStory />
        <DoorTravel />
        <Stats />
        <Services />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
