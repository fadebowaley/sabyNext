'use client';

const useCases = [
  {
    industry: 'Fintech',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    useCase: 'Payment Analytics & Fraud Detection',
    description: 'Real-time transaction monitoring, anomaly detection, and automated compliance reporting.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    industry: 'Energy',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    useCase: 'Grid Optimization & Demand Forecasting',
    description: 'Predict energy demand, optimize distribution, and automate maintenance scheduling.',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    industry: 'Education',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    useCase: 'Student Performance Analytics',
    description: 'Track learning outcomes, predict at-risk students, and personalize learning paths.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    industry: 'Healthcare',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    useCase: 'Patient Care Optimization',
    description: 'Monitor patient outcomes, optimize resource allocation, and automate administrative tasks.',
    color: 'bg-red-50 text-red-600',
  },
  {
    industry: 'Non-Profits',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    useCase: 'Impact Measurement & Reporting',
    description: 'Track program effectiveness, automate donor reporting, and optimize resource allocation.',
    color: 'bg-green-50 text-green-600',
  },
  {
    industry: 'Retail',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    useCase: 'Inventory & Demand Forecasting',
    description: 'Predict demand, optimize stock levels, and automate reordering processes.',
    color: 'bg-indigo-50 text-indigo-600',
  },
];

export default function UseCasesSection() {
  return (
    <section className="py-20 md:py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="title-russo-h2 text-black mb-4">
            Built for Every Industry
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            SABY adapts to your sector's unique needs, from fintech to healthcare
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex flex-col h-full">
                {/* Icon */}
                <div className={`mb-4 ${useCase.color} rounded-lg p-4 w-fit group-hover:scale-110 transition-transform duration-300`}>
                  {useCase.icon}
                </div>

                {/* Industry */}
                <h3 className="title-russo-h3 text-black mb-2">
                  {useCase.industry}
                </h3>

                {/* Use Case */}
                <h4 className="title-russo-h4 text-gray-800 mb-3">
                  {useCase.useCase}
                </h4>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                  {useCase.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Don't see your industry? SABY is flexible enough to adapt.
          </p>
          <button
            onClick={() => {
              const heroSection = document.getElementById('hero-section');
              heroSection?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center gap-2 transition-colors"
          >
            Request a Custom Demo
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
