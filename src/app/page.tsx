import { Header } from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RelaxSection from "@/components/RelaxSection";
import LifeSlider from "@/components/LifeSlider";
import GenplanSection from "@/components/GenplanSection";
import PremiumSection from "@/components/PremiumSection";
import { ArchSection } from "@/components/ArchSection";
import DeveloperSection from "@/components/DeveloperSection";
import LocationSection from "@/components/LocationSection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <RelaxSection />
        <LifeSlider />
        <GenplanSection />
        <PremiumSection />
        <ArchSection />
        <NewsSection />
        <DeveloperSection />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
}
