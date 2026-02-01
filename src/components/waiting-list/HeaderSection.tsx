'use client';

import { useState } from 'react';

export default function HeaderSection() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="px-6 py-6">
      <div className="flex items-center justify-between">
        {/* Email */}
        <div className="flex items-center">
          <span className="text-[#666666] text-sm">hello@saby.ai</span>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-4">
          
         
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-b border-gray-200">
          <div className="flex flex-col gap-3">
          </div>
        </div>
      )}
    </header>
  );
}
