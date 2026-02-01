"use client";

import { useRef } from "react";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import Footer from "@/components/footer/Footer";
import NewsletterBar from "@/components/newsletter/NewsletterBar";
import ReadyCtaBanner from "@/components/cta/ReadyCtaBanner";
import PricingPageHero from "@/components/pricing/PricingPageHero";
import { PricingTiersSection } from "@/components/pricing/SabyPricingSections";
import PricingCalculator from "@/components/pricing/PricingCalculator";

export default function PricingPage() {
  const heroSectionRef = useRef<HTMLDivElement>(null);

  const handleJoinClick = () => {
    heroSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar onJoinClick={handleJoinClick} />

      <div className="h-16 lg:h-20" />

      <div id="hero-section" ref={heroSectionRef}>
        <PricingPageHero />
      </div>

      <div id="pricing-grid">
        <PricingTiersSection />
      </div>

      <PricingCalculator />

      <ReadyCtaBanner />
      <NewsletterBar />
      <Footer />
    </div>
  );
}
