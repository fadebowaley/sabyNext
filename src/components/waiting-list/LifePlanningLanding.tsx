'use client';

import { useState, useRef } from 'react';
import NavigationBar from './NavigationBar';
import HeroSection from './HeroSection';
import ScrollIndicator from './ScrollIndicator';
import ProblemSolutionSection from './ProblemSolutionSection';
import FeaturesSection from './FeaturesSection';
import UseCasesSection from './UseCasesSection';
import StatisticsSection from './StatisticsSection';
import TestimonialsSection from './TestimonialsSection';
import FAQsSection from './FAQsSection';
import FinalCTASection from './FinalCTASection';
import FooterSection from './FooterSection';
import VIPAccessModal from './VIPAccessModal';
import SuccessModal from './SuccessModal';

export default function LifePlanningLanding() {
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
      
      // Call the Next.js API route which will forward to backend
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
      // Reset form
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
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-white">
      {/* Main white container */}
      <div className="bg-white min-h-screen">
        <NavigationBar onJoinClick={handleJoinClick} />
        {/* Spacer for fixed navigation */}
        <div className="h-16 lg:h-20"></div>
        
        {/* Scroll Indicator */}
        <ScrollIndicator />
        
        {/* Hero Section */}
        <div id="hero-section" ref={heroSectionRef}>
          <HeroSection 
            email={email}
            setEmail={setEmail}
            onSubmit={handleEmailSubmit}
            isSubmitting={isSubmitting}
          />
        </div>

        {/* Problem/Solution Section */}
        <ProblemSolutionSection />

        {/* Features Section */}
        <div id="features-section" className="bg-white">
          <FeaturesSection />
        </div>

        {/* Use Cases Section */}
        <div id="use-cases-section">
          <UseCasesSection />
        </div>

        {/* Statistics Section */}
        <StatisticsSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* FAQ Section */}
        <div id="faqs-section" className="bg-gray-50">
          <FAQsSection />
        </div>

        {/* Final CTA Section */}
        <FinalCTASection
          email={email}
          setEmail={setEmail}
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) {
              setIsModalOpen(true);
            }
          }}
          isSubmitting={isSubmitting}
        />

        {/* Footer */}
        <FooterSection />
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
