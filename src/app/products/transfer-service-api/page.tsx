'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import TransferServiceHero from '@/components/products/transfer-service-api/TransferServiceHero';
import ApiIntegrationSection from '@/components/developers/ApiIntegrationSection';
import TransferServiceAudience from '@/components/products/transfer-service-api/TransferServiceAudience';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function TransferServiceApiPage() {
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
        <TransferServiceHero />
      </div>

      {/* API Developer Section */}
      <ApiIntegrationSection />

      {/* Audience Section */}
      <TransferServiceAudience />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
