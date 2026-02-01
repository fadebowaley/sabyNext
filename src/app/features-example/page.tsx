'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import FeatureShowcase from '@/components/marketing/FeatureShowcase';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

/**
 * Example page demonstrating the FeatureShowcase component
 * 
 * This page shows how to use the FeatureShowcase component with:
 * - Default features from the data file
 * - Custom configuration (optional)
 * - Full page layout with navigation and footer
 */
export default function FeaturesExamplePage() {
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
      
      {/* Feature Showcase Section */}
      <div id="features-section" ref={heroSectionRef}>
        <FeatureShowcase />
      </div>

      {/* Optional: You can also customize the component */}
      {/* 
      <FeatureShowcase
        eyebrow="Custom eyebrow text"
        headline="Custom Headline"
        subheadline="Custom subheadline text"
        features={customFeaturesArray}
      />
      */}

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
