'use client';

const problemsAndSolutions = [
  {
    problem: 'Data Silos',
    solution: 'Unified Intelligence',
    description: 'Break down barriers between departments with a single source of truth.',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    backgroundColor: '#E8F4F8',
    borderColor: '#60A5FA',
  },
  {
    problem: 'Manual Reporting',
    solution: 'Automated Insights',
    description: 'Let AI agents generate reports, alerts, and summaries automatically.',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    backgroundColor: '#F0F0F0',
    borderColor: '#D1D5DB',
  },
  {
    problem: 'Slow Decisions',
    solution: 'Real-time Intelligence',
    description: 'Get instant answers and insights when you need them most.',
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    backgroundColor: '#FFFFFF',
    borderColor: '#000000',
  },
];

export default function ProblemSolutionSection() {
  return (
    <section className="py-20 md:py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="title-russo-h2 text-h2 max-lg:text-[32px] text-black mb-4">
            From Problems to Solutions
          </h2>
          <p className="text-body max-lg:text-body-sm text-gray-600 max-w-2xl mx-auto">
            SABY transforms your biggest challenges into competitive advantages
          </p>
        </div>

        {/* Problems and Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {problemsAndSolutions.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300"
              style={{
                border: `2px solid ${item.borderColor}`,
              }}
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon with background - matching Features style */}
                <div 
                  className="mb-6 rounded-xl p-4"
                  style={{
                    backgroundColor: item.backgroundColor,
                    color: item.borderColor,
                  }}
                >
                  {item.icon}
                </div>

                {/* Problem */}
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full mb-3">
                    <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-sm font-semibold text-red-700">{item.problem}?</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="mb-4">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* Solution */}
                <div className="mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full mb-3">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm font-semibold text-green-700">{item.solution}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
