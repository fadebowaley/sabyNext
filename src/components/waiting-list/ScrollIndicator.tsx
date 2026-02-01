'use client';

import { useEffect, useState } from 'react';

export default function ScrollIndicator() {
  const [currentSection, setCurrentSection] = useState('hero-section');

  useEffect(() => {
    const handleScroll = () => {
      // Determine which section is currently in view
      const sections = ['hero-section', 'features-section', 'use-cases-section', 'faqs-section', 'final-cta-section'];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    // Scroll to next section or features if at top
    const sections = ['hero-section', 'features-section', 'use-cases-section', 'faqs-section', 'final-cta-section'];
    const currentIndex = sections.indexOf(currentSection);
    const nextIndex = currentIndex < sections.length - 1 ? currentIndex + 1 : 1; // Loop back to features if at end
    
    const nextSection = document.getElementById(sections[nextIndex]);
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999]"
      onClick={handleClick}
      style={{
        animation: 'float 3s ease-in-out infinite'
      }}
    >
      <div className="flex flex-col items-center cursor-pointer group">
        <div className="relative">
          {/* Mouse - Solid design with black, blue, and white */}
          <div className="w-10 bg-black rounded-full flex justify-center items-start pt-3 group-hover:bg-gray-900 transition-colors shadow-2xl border-2 border-blue-500" style={{ height: '60px' }}>
            {/* Scroll wheel - animated with blue and white */}
            <div 
              className="w-1.5 h-3 bg-gradient-to-b from-blue-500 to-white rounded-full"
              style={{
                animation: 'scroll-wheel 2s ease-in-out infinite'
              }}
            ></div>
          </div>
          
          {/* Animated dots - blue and white */}
          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 flex gap-1.5">
            <div 
              className="w-2 h-2 bg-blue-500 rounded-full border border-white"
              style={{ 
                animation: 'bounce 1.5s ease-in-out infinite',
                animationDelay: '0s'
              }}
            ></div>
            <div 
              className="w-2 h-2 bg-blue-500 rounded-full border border-white"
              style={{ 
                animation: 'bounce 1.5s ease-in-out infinite',
                animationDelay: '0.2s'
              }}
            ></div>
            <div 
              className="w-2 h-2 bg-blue-500 rounded-full border border-white"
              style={{ 
                animation: 'bounce 1.5s ease-in-out infinite',
                animationDelay: '0.4s'
              }}
            ></div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translate(-50%, 0);
          }
          50% {
            transform: translate(-50%, -10px);
          }
        }
        @keyframes scroll-wheel {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(15px);
            opacity: 0.3;
          }
        }
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
