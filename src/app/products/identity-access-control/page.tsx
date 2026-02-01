'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import IdentityAccessControlHero from '@/components/products/identity-access-control/IdentityAccessControlHero';
import IdentityAccessControlBenefits from '@/components/products/identity-access-control/IdentityAccessControlBenefits';
import SamplePricingCalculator from '@/components/products/virtual-account/SamplePricingCalculator';
import ApiIntegrationSection from '@/components/developers/ApiIntegrationSection';
import IdentityAccessControlFaq from '@/components/products/identity-access-control/IdentityAccessControlFaq';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function IdentityAccessControlPage() {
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
        <IdentityAccessControlHero />
      </div>

      {/* Benefits Section */}
      <IdentityAccessControlBenefits />

      {/* Pricing Calculator Section */}
      <SamplePricingCalculator />

      {/* API Developer Section */}
      <ApiIntegrationSection />

      {/* FAQ Section */}
      <IdentityAccessControlFaq />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
