'use client';

const featuresData = [
  {
    id: 1,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Think Smarter. Act Faster.',
    description: 'AI Agents that understand your business. SABY turns raw data into actionable intelligence—automatically finding insights, patterns, and opportunities that help you lead smarter.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 2,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Built for Developers, Loved by Teams',
    description: 'Create, connect, and control your own agents. From SDKs to APIs, SABY gives developers the freedom to design intelligent agents that automate workflows, clean data, and power insight dashboards in minutes.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 3,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Your Business, Unified.',
    description: 'One intelligent dashboard. Zero blind spots. Bring together CRM, finance, operations, and compliance data into one command center—so every decision is backed by real-time intelligence.',
    color: 'bg-indigo-50 text-indigo-600',
  },
  {
    id: 4,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Workflow Automation that Works for You',
    description: 'No more manual reporting or guessing. SABY automatically delivers email and Slack alerts, investor-ready summaries, and performance snapshots—so you stay focused on growth.',
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 5,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Insight That Speaks Human',
    description: 'Ask questions, get answers instantly. Just type: "Show me my top-performing sales channel this week," and SABY\'s Co-Pilot responds with rich analytics and a clear explanation—like a business partner, not a bot.',
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    id: 6,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Trust, Transparency, and Control',
    description: 'Data privacy meets explainable AI. Every insight SABY generates comes with context—why it matters, how it was derived, and what action it recommends.',
    color: 'bg-red-50 text-red-600',
  },
  {
    id: 7,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Collaboration Without Barriers',
    description: 'Empower your entire team. Share dashboards, annotate reports, and make decisions together in real time—whether you\'re in the boardroom or remote.',
    color: 'bg-teal-50 text-teal-600',
  },
  {
    id: 8,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Always Learning. Always Ahead.',
    description: 'Your AI agents evolve with your business. SABY continuously improves its understanding of your goals, so your insights get sharper, forecasts get smarter, and results get faster.',
    color: 'bg-pink-50 text-pink-600',
  },
  {
    id: 9,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Plug. Play. Perform.',
    description: 'Connect your favorite tools. SABY integrates seamlessly with Google Sheets, Notion, Slack, Salesforce, and your internal databases. Instant setup. Zero code.',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    id: 10,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Cross-Industry Intelligence Framework',
    description: 'Built to scale across 7 industries. From fintech and energy to non-profits and education, SABY adapts its agents to each sector\'s unique data and compliance needs — making it a universal AI backbone for insight and automation.',
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    id: 11,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
      </svg>
    ),
    title: 'Explainable Insights Engine',
    description: 'Every insight comes with evidence. SABY traces each recommendation back to the data source and reasoning chain — giving decision-makers confidence, accountability, and trust in every action.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    id: 12,
    icon: (
      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: 'Agentic Co-Creation Studio',
    description: 'Design AI agents with natural language. Developers and analysts can describe what they need — "Build a compliance report agent" — and SABY generates the workflow, schema, and logic automatically. From idea to deployment in minutes.',
    color: 'bg-violet-50 text-violet-600',
  }
];

export default function FeaturesSection() {
  return (
    <section id="features-section" className="py-20 md:py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="title-russo-h2 text-h2 max-lg:text-[32px] text-black mb-4">
            Powerful Features for Modern Organizations
          </h2>
          <p className="text-body max-lg:text-body-sm text-gray-600 max-w-2xl mx-auto">
            Everything you need to transform your data into actionable intelligence
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-xl p-6 border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex flex-col h-full">
                {/* Icon */}
                <div className={`mb-4 ${feature.color} rounded-lg p-4 w-fit group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] text-black mb-2">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

