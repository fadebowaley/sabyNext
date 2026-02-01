'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';
import UseCaseHeroVariant6 from '@/components/use-cases/hero-variant-6/UseCaseHeroVariant6';
import { E_GOVERNMENT_HERO } from '@/components/use-cases/hero-variant-1/useCaseHero.constants';

export default function EGovernmentPage() {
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
        <UseCaseHeroVariant6 content={E_GOVERNMENT_HERO} />
      </div>

      {/* Additional sections will be added here */}

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
