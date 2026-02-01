'use client';

import FeatureCard from './FeatureCard';

// Illustrations as SVG components
const AcceptPaymentsIllustration = () => (
  <svg width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Phone */}
    <rect x="60" y="20" width="80" height="110" rx="8" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2"/>
    <rect x="70" y="30" width="60" height="90" rx="4" fill="#FFFFFF"/>
    {/* Credit Card */}
    <rect x="75" y="50" width="50" height="30" rx="4" fill="#3B82F6"/>
    <rect x="80" y="55" width="40" height="4" rx="2" fill="#FFFFFF" opacity="0.7"/>
    <rect x="80" y="65" width="25" height="4" rx="2" fill="#FFFFFF" opacity="0.7"/>
    {/* Checkmark */}
    <circle cx="140" cy="40" r="12" fill="#10B981"/>
    <path d="M135 40L138 43L145 36" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    {/* Dollar Sign */}
    <circle cx="160" cy="70" r="12" fill="#F59E0B"/>
    <text x="160" y="76" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">$</text>
    {/* Coins */}
    <circle cx="170" cy="100" r="8" fill="#FCD34D"/>
    <circle cx="175" cy="95" r="8" fill="#FCD34D"/>
    <circle cx="180" cy="100" r="8" fill="#FCD34D"/>
  </svg>
);

const TransfersIllustration = () => (
  <svg width="200" height="150" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Left Phone */}
    <rect x="20" y="30" width="60" height="90" rx="8" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2"/>
    <rect x="25" y="40" width="50" height="70" rx="4" fill="#FFFFFF"/>
    <text x="50" y="75" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="bold">PAYMENT</text>
    <path d="M50 85L45 90M50 85L55 90" stroke="#EF4444" strokeWidth="2" strokeLinecap="round"/>
    
    {/* Arrow */}
    <path d="M90 75L110 75" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round"/>
    <path d="M105 70L110 75L105 80" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    
    {/* Right Phone */}
    <rect x="120" y="30" width="60" height="90" rx="8" fill="#E5E7EB" stroke="#9CA3AF" strokeWidth="2"/>
    <rect x="125" y="40" width="50" height="70" rx="4" fill="#FFFFFF"/>
    <text x="150" y="75" textAnchor="middle" fill="#10B981" fontSize="12" fontWeight="bold">RECEIVED</text>
    {/* Checkmark */}
    <circle cx="150" cy="90" r="10" fill="#10B981"/>
    <path d="M146 90L149 93L154 88" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function GettingStartedSection() {
  const features = [
    {
      title: 'Accept Payments',
      description:
        'Accept local and international payments using our payment services, such as virtual accounts, USSD, payment links, and Bank account debit. Our payment gateway modal comprises four payment channels: card, transfer, USSD, and bank.',
      illustration: <AcceptPaymentsIllustration />,
    },
    {
      title: 'Transfers',
      description:
        'Transfer funds from your Saby account to any beneficiary in Nigeria. Our transfer API enables seamless money movement with real-time processing and comprehensive transaction tracking.',
      illustration: <TransfersIllustration />,
    },
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center gap-4 mb-10">
        <div className="flex items-center gap-3">
          <div className="w-2 h-12 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
          <h2 className="title-russo-h2 text-h1 max-lg:text-h2 text-[#0b1a2b] dark:text-gray-100 font-bold">Getting Started</h2>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            illustration={feature.illustration}
            delay={index * 0.1}
          />
        ))}
      </div>
    </section>
  );
}
