import Hero from "./components/Hero";
import ProductShowcase from "./components/Showcase";
import Pricing from "./components/Pricing";
import UseCases from "./components/UseCases";
import PageMotion from "./components/PageMotion";
import DeveloperSection from "./components/DeveloperSection";
import GlobeSection from "./components/GlobeSection";
import { FAQSection, FinalCTA, Footer } from "./components/ClosingSections";

export default function Home() {
  return (
    <>
      <PageMotion />
      <main id="main-content">
      <Hero />
      <ProductShowcase />
      <Pricing />
      <UseCases />
      <GlobeSection />
      <DeveloperSection />
      <FAQSection />
      {/* <FinalCTA /> */}
      </main>
      <Footer />
    </>
  );
}
