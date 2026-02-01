'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import IntegrationsApiKeysHero from '@/components/products/integrations-api-keys/IntegrationsApiKeysHero';
import ApiIntegrationSection from '@/components/developers/ApiIntegrationSection';
import IntegrationsApiKeysAudience from '@/components/products/integrations-api-keys/IntegrationsApiKeysAudience';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function IntegrationsApiKeysPage() {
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
        <IntegrationsApiKeysHero />
      </div>

      {/* API Developer Section */}
      <ApiIntegrationSection />

      {/* Audience Section */}
      <IntegrationsApiKeysAudience />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
