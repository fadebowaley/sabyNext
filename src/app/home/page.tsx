'use client';

import { useRef } from 'react';
import NavigationBar from '@/components/waiting-list/NavigationBar';
import Hero from '@/components/hero/Hero';

export default function HomePage() {
  const heroSectionRef = useRef<HTMLDivElement>(null);

  const handleJoinClick = () => {
    heroSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar onJoinClick={handleJoinClick} />
      {/* Spacer for fixed navigation */}
      <div className="h-16 lg:h-20"></div>
      
      {/* Hero Section */}
      <div id="hero-section" ref={heroSectionRef}>
        <Hero />
      </div>
    </div>
  );
}
