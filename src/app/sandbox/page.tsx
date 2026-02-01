'use client';

import { useRef, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ThemeProvider } from '@/contexts/ThemeContext';
import DocumentationHeader from '@/components/documentation/DocumentationHeader';
import SandboxHero from '@/components/sandbox/SandboxHero';
import { SANDBOX_HERO_IMAGES } from '@/components/sandbox/sandbox.constants';
import Footer from '@/components/footer/Footer';

function SandboxContent() {
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();
  const [isSignup, setIsSignup] = useState(searchParams.get('mode') === 'signup');

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col transition-colors duration-200">
      {/* Documentation Header */}
      <DocumentationHeader />

      {/* Hero Background Banner with Code Pattern */}
      <div className="relative w-full h-64 lg:h-80 bg-[#0a1929] overflow-hidden mt-16 lg:mt-20">
        {/* Code Pattern Overlay - Grid Lines */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 20 0 L 0 0 0 20' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grid)'/%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px'
          }}
        ></div>
        {/* Code Pattern Overlay - Code-like Lines */}
        <div 
          className="absolute inset-0 opacity-8"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5' opacity='0.3'%3E%3Cline x1='0' y1='20' x2='200' y2='20'/%3E%3Cline x1='0' y1='40' x2='180' y2='40'/%3E%3Cline x1='0' y1='60' x2='160' y2='60'/%3E%3Cline x1='0' y1='80' x2='200' y2='80'/%3E%3Cline x1='0' y1='100' x2='140' y2='100'/%3E%3Cline x1='0' y1='120' x2='190' y2='120'/%3E%3Cline x1='0' y1='140' x2='170' y2='140'/%3E%3Cline x1='0' y1='160' x2='200' y2='160'/%3E%3Cline x1='0' y1='180' x2='150' y2='180'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px'
          }}
        ></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1929]/95 to-[#0a1929]/85"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 -mt-64 lg:-mt-80 relative z-10">
        {/* Hero Section with Login/Signup Form */}
        <div id="hero-section" ref={heroSectionRef}>
          <SandboxHero images={SANDBOX_HERO_IMAGES} isSignup={isSignup} onToggleMode={() => setIsSignup(!isSignup)} />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function SandboxPage() {
  return (
    <ThemeProvider>
      <Suspense fallback={
        <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
          <div className="text-body text-gray-600 dark:text-gray-400">Loading...</div>
        </div>
      }>
        <SandboxContent />
      </Suspense>
    </ThemeProvider>
  );
}
