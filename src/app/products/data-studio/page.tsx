'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import DataStudioHero from '@/components/products/data-studio/DataStudioHero';
import InstantFormHero from '@/components/products/data-studio/InstantFormHero';
import ModulePipelineStepper from '@/components/products/data-studio/ModulePipelineStepper';
import BuildModulesFeatures from '@/components/products/data-studio/BuildModulesFeatures';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function DataStudioPage() {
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
        <DataStudioHero />
      </div>

      {/* Module Pipeline Stepper Section */}
      <ModulePipelineStepper />

      {/* Instant Form Hero Section */}
      <InstantFormHero />

      {/* Build Modules Features Section */}
      <BuildModulesFeatures />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
