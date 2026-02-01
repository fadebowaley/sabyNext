'use client';

import PlanCard from './PlanCard';

const planData = [
  {
    id: 1,
    label: 'STRATEGY',
    title: 'Money Momentum',
    description: 'Tract Premium helps you start saver investments insights covering.',
    metric: '3 yrs CAGR',
    value: '7.20%',
    backgroundColor: '#4CAF50',
    labelColor: '#81C784',
    textColor: 'white' as const
  },
  {
    id: 2,
    label: 'PLANS',
    title: 'Long-Term',
    description: 'Create a vision. To get started, imagine your dream life.',
    metric: '25 yrs CAGR',
    value: '14.20%',
    backgroundColor: '#000000',
    labelColor: '#AAAAAA',
    textColor: 'white' as const
  },
  {
    id: 3,
    label: 'STRATEGY',
    title: 'Focussed',
    description: 'Be focused Life planning, however, can serve as a roadmap or guide.',
    metric: '1 yr returns',
    value: '11.20%',
    backgroundColor: '#9C27B0',
    labelColor: '#BA68C8',
    textColor: 'white' as const
  },
  {
    id: 4,
    label: 'PLANS',
    title: 'Fixed Income',
    description: 'Get multiple benefits, and lumpsum option & Guaranteed Returns',
    metric: '5 yrs CAGR',
    value: '8.20%',
    backgroundColor: '#FFEB3B',
    labelColor: '#FFF176',
    textColor: 'black' as const
  }
];

export default function FeaturedPlansSection() {
  return (
    <section id="plans-section" className="px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="title-russo-h2 text-2xl md:text-3xl font-bold text-black">
            Featured Plans
          </h2>
          <a 
            href="#" 
            className="text-black hover:opacity-80 transition-opacity"
          >
            Explore All
          </a>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {planData.map((plan) => (
            <PlanCard key={plan.id} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
