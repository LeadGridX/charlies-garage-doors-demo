import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import { TrustBar, Services, Pricing, Reviews, ServiceArea } from "@/components/Sections";
import Footer from "@/components/Footer";

/** Single page: 3D door opening → walk-through service story → services, free quote, reviews, area, contact. */
export default function Page() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Story />
        <TrustBar />
        <Services />
        <Pricing />
        <Reviews />
        <ServiceArea />
      </main>
      <Footer />
    </>
  );
}
