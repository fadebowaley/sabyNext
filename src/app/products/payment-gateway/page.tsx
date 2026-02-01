'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import PaymentGatewayHero from '@/components/products/payment-gateway/PaymentGatewayHero';
import PaymentGatewayBenefits from '@/components/products/payment-gateway/PaymentGatewayBenefits';
import SamplePricingCalculator from '@/components/products/virtual-account/SamplePricingCalculator';
import ApiIntegrationSection from '@/components/developers/ApiIntegrationSection';
import PaymentGatewayFaq from '@/components/products/payment-gateway/PaymentGatewayFaq';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function PaymentGatewayPage() {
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
        <PaymentGatewayHero />
      </div>

      {/* Benefits Section */}
      <PaymentGatewayBenefits />

      {/* Pricing Calculator Section */}
      <SamplePricingCalculator />

      {/* API Developer Section */}
      <ApiIntegrationSection />

      {/* FAQ Section */}
      <PaymentGatewayFaq />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
