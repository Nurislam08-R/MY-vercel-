import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { UIGallerySection } from "./components/UIGallerySection";
import { VenuesSection } from "./components/VenuesSection";
import { WhyToiAppSection } from "./components/WhyToiAppSection";
import { PromoBannersSection } from "./components/PromoBannersSection";
import { DownloadSection } from "./components/DownloadSection";
import { Footer } from "./components/Footer";

// Kyrgyz Ethno Modern Landing Page - Main Application Component
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <UIGallerySection />
      <VenuesSection />
      <WhyToiAppSection />
      <PromoBannersSection />
      <DownloadSection />
      <Footer />
    </div>
  );
}
