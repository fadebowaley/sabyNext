'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import DataHubHero from '@/components/products/data-hub/DataHubHero';
import DataHubCapabilitiesSection from '@/components/products/data-hub/DataHubCapabilitiesSection';
import SubmissionsShowcase from '@/components/products/data-hub/SubmissionsShowcase';
import ReportsShowcase from '@/components/products/data-hub/ReportsShowcase';
import TrackEverywhereSlider from '@/components/products/data-hub/track-everywhere/TrackEverywhereSlider';
import { TRACK_EVERYWHERE_SLIDER } from '@/components/products/data-hub/track-everywhere/trackEverywhere.constants';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function DataHubPage() {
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
        <DataHubHero />
      </div>

      {/* Data Hub Capabilities Section */}
      <DataHubCapabilitiesSection />

      {/* Submissions Showcase Section */}
      <SubmissionsShowcase />

      {/* Reports Showcase Section */}
      <ReportsShowcase />

      {/* Track Everywhere Slider Section */}
      <TrackEverywhereSlider
        title={TRACK_EVERYWHERE_SLIDER.title}
        subtitle={TRACK_EVERYWHERE_SLIDER.subtitle}
        images={TRACK_EVERYWHERE_SLIDER.images}
      />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
