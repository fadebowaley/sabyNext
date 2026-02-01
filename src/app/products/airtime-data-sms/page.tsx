'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Footer from '@/components/footer/Footer';
import AirtimeDataSmsHero from '@/components/products/airtime-data-sms/AirtimeDataSmsHero';
import InstantSmsHero from '@/components/products/airtime-data-sms/InstantSmsHero';
import BulkSmsStepper from '@/components/products/airtime-data-sms/BulkSmsStepper';
import StayConnectedFeatures from '@/components/products/airtime-data-sms/StayConnectedFeatures';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function AirtimeDataSmsPage() {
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
        <AirtimeDataSmsHero />
      </div>

      {/* Bulk SMS Stepper Section */}
      <BulkSmsStepper />

      {/* Instant SMS Hero Section */}
      <InstantSmsHero />

      {/* Stay Connected Features Section */}
      <StayConnectedFeatures />

      {/* CTA Banner */}
      <ReadyCtaBanner />

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
