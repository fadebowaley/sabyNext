'use client';

import { useState } from 'react';

interface VIPAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  onSubmit: (data: {
    email: string;
    name: string;
    industry: string;
    designation: string;
    needsDemo: boolean;
  }) => void;
}

const industries = [
  'Fintech',
  'Energy',
  'Non-Profit',
  'Education',
  'Healthcare',
  'Technology',
  'Manufacturing',
  'Retail',
  'Real Estate',
  'Other'
];

const designations = [
  'Tech Entrepreneur',
  'CEO / Founder',
  'CTO',
  'CIO',
  'VP of Engineering',
  'VP of Product',
  'Head of Data',
  'Product Manager',
  'Engineering Manager',
  'Data Scientist',
  'Software Engineer',
  'Business Analyst',
  'Consultant',
  'Investor',
  'Other'
];

export default function VIPAccessModal({ isOpen, onClose, email, onSubmit }: VIPAccessModalProps) {
  const [name, setName] = useState('');
  const [industry, setIndustry] = useState(industries[0]);
  const [designation, setDesignation] = useState(designations[0]);
  const [needsDemo, setNeedsDemo] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await onSubmit({
      email,
      name,
      industry,
      designation,
      needsDemo
    });
    
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl">
        {/* VIP Access Card */}
        <div 
          className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-3xl shadow-2xl border-2 border-blue-400/50 overflow-hidden"
          style={{
            boxShadow: '0 0 60px rgba(56, 189, 248, 0.4), 0 20px 80px rgba(0, 0, 0, 0.8)'
          }}
        >
          {/* Premium Pattern Overlay */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)'
            }}
          />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Card Content */}
          <div className="relative p-8 md:p-12">
            {/* VIP Badge */}
            <div className="flex items-center justify-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg shadow-blue-500/50">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-white font-bold text-sm uppercase tracking-wider">VIP Early Access</span>
              </div>
            </div>

            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="title-russo-on-dark title-russo-h2 text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
                Special Early Access
              </h2>
              <div className="inline-block px-4 py-2 bg-white/10 rounded-lg border border-blue-400/30">
                <p className="text-blue-400 font-medium">{email}</p>
              </div>
              <p className="text-gray-300 mt-4 text-sm">
                Complete your profile to secure your exclusive access
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  required
                />
              </div>

              {/* Industry Dropdown */}
              <div>
                <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                  Industry
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-gray-900">Select your industry</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind} className="bg-gray-900">
                      {ind}
                    </option>
                  ))}
                </select>
              </div>

              {/* Designation Dropdown */}
              <div>
                <label className="block text-white font-semibold mb-2 text-sm uppercase tracking-wide">
                  Your Role
                </label>
                <select
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                  required
                >
                  <option value="" className="bg-gray-900">Select your role</option>
                  {designations.map((des) => (
                    <option key={des} value={des} className="bg-gray-900">
                      {des}
                    </option>
                  ))}
                </select>
              </div>

              {/* Need Demo Checkbox */}
              <div className="flex items-center gap-3 bg-white/5 p-4 rounded-lg border border-gray-700">
                <input
                  type="checkbox"
                  id="needsDemo"
                  checked={needsDemo}
                  onChange={(e) => setNeedsDemo(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-600 text-blue-500 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="needsDemo" className="text-white font-medium cursor-pointer flex-1">
                  I'd like to schedule a demo
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl hover:from-blue-400 hover:to-blue-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-500/60 transform hover:scale-105 duration-200 uppercase tracking-wider"
              >
                {isSubmitting ? 'Securing Your Access...' : 'Confirm VIP Access'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

