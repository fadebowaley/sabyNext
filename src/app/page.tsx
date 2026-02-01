'use client';

import { useState, useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Hero from '@/components/hero/Hero';
import FeatureShowcase from '@/components/marketing/FeatureShowcase';
import UseCasesSection from '@/components/waiting-list/UseCasesSection';
import FAQsSection from '@/components/waiting-list/FAQsSection';
import Footer from '@/components/footer/Footer';
import VIPAccessModal from '@/components/waiting-list/VIPAccessModal';
import SuccessModal from '@/components/waiting-list/SuccessModal';
import ScrollIndicator from '@/components/waiting-list/ScrollIndicator';
import MoreServicesHeader from '@/components/services/MoreServicesHeader';
import InvoiceSection from '@/components/services/InvoiceSection';
import SettlementsSection from '@/components/services/SettlementsSection';
import ApiIntegrationSection from '@/components/developers/ApiIntegrationSection';
import SecuritySection from '@/components/trust/SecuritySection';
import TestimonialsSection from '@/components/trust/TestimonialsSection';
import ReadyCtaBanner from '@/components/cta/ReadyCtaBanner';
import NewsletterBar from '@/components/newsletter/NewsletterBar';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const heroSectionRef = useRef<HTMLDivElement>(null);

  const handleEmailSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      console.log('Submitting waitlist data:', data);
      
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result: any = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to join waitlist');
      }

      console.log('Waitlist submission successful:', result);
      
      setSubmittedEmail(data.email);
      setIsModalOpen(false);
      setIsSuccessModalOpen(true);
      setEmail('');
    } catch (error: any) {
      console.error('Error submitting waitlist data:', error);
      alert(error.message || 'Oops! Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleJoinClick = () => {
    heroSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <NavigationBar onJoinClick={handleJoinClick} />
      
      {/* Spacer for fixed navigation */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Scroll Indicator */}
      <ScrollIndicator />
      
      {/* Hero Section */}
      <div id="hero-section" ref={heroSectionRef}>
        <Hero />
      </div>

      {/* Features at a Glance */}
      <section id="features-at-a-glance" className="poppins-body">
        <FeatureShowcase />
      </section>

      {/* More Services Section - Invoice */}
      <section id="more-services-section" className="bg-white poppins-body">
        <div className="max-w-[1241px] mx-auto px-4 md:px-8 pt-16 md:pt-20">
          <MoreServicesHeader />
        </div>
        <InvoiceSection />
      </section>

      {/* Settlements Section */}
      <section id="settlements-section" className="bg-white poppins-body">
        <SettlementsSection />
      </section>

      {/* API Integration Section */}
      <section id="api-integration-section" className="poppins-body">
        <ApiIntegrationSection />
      </section>

      {/* Security Section */}
      <section id="security-section" className="poppins-body">
        <SecuritySection />
      </section>

      {/* Testimonials Section */}
      <section id="testimonials-section" className="poppins-body">
        <TestimonialsSection />
      </section>

      {/* Use Cases Section */}
      <section id="use-cases-section" className="poppins-body">
        <UseCasesSection />
      </section>

      {/* FAQ Section */}
      <section id="faqs-section" className="bg-gray-50 poppins-body">
        <FAQsSection />
      </section>

      {/* Ready CTA Banner */}
      <section id="ready-cta-banner" className="poppins-body">
        <ReadyCtaBanner />
      </section>

      {/* Newsletter Bar */}
      <section id="newsletter-section" className="poppins-body">
        <NewsletterBar />
      </section>

      {/* Footer */}
      <div className="poppins-body">
        <Footer />
      </div>

      {/* VIP Access Modal */}
      <VIPAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        email={email}
        onSubmit={handleEmailSubmit}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        email={submittedEmail}
      />
    </div>
  );
}
