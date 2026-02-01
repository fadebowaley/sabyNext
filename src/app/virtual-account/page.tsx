'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import VirtualAccountHero from '@/components/products/virtual-account/VirtualAccountHero';
import VirtualAccountHowItWorks from '@/components/products/virtual-account/VirtualAccountHowItWorks';
import VirtualAccountBenefits from '@/components/products/virtual-account/VirtualAccountBenefits';
import SamplePricingCalculator from '@/components/products/virtual-account/SamplePricingCalculator';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function VirtualAccountPage() {
  const heroSectionRef = useRef<HTMLDivElement>(null);

  const handleJoinClick = () => {
    heroSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <NavigationBar onJoinClick={handleJoinClick} />
      
      {/* Spacer for fixed navigation */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Hero Section */}
      <div id="hero-section" ref={heroSectionRef}>
        <VirtualAccountHero />
      </div>

      {/* How It Works Section */}
      <section id="how-it-works-section">
        <VirtualAccountHowItWorks />
      </section>

      {/* Benefits Section */}
      <section id="benefits-section">
        <VirtualAccountBenefits />
      </section>

      {/* Pricing Calculator Section */}
      <section id="pricing-calculator-section">
        <SamplePricingCalculator />
      </section>

      {/* Ready CTA Banner */}
      <section id="ready-cta-banner">
        <ReadyCtaBanner />
      </section>

      {/* Newsletter Bar */}
      <section id="newsletter-section">
        <NewsletterBar />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
