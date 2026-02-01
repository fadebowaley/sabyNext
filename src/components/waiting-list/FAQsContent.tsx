'use client';

interface FAQsContentProps {
  activeCategory: string;
  expandedQuestions: string[];
  onQuestionToggle: (questionId: string) => void;
}

export default function FAQsContent({ activeCategory, expandedQuestions, onQuestionToggle }: FAQsContentProps) {
  const faqData = {
    PRODUCT: [
      {
        id: 'product-1',
        question: 'What exactly is SABY?',
        answer: 'SABY (System for Agentic Business Intelligence) is an agentic data analysis and automation platform that ingests, understands, and interprets business data across multiple industries — enabling decision-makers to act faster with explainable, AI-driven insights.'
      },
      {
        id: 'product-2',
        question: 'How does SABY\'s agentic system work?',
        answer: 'Each "agent" in SABY is a specialized AI unit trained for a particular task — from fraud detection to compliance monitoring. These agents communicate, reason, and collaborate autonomously to produce unified intelligence from fragmented data sources.'
      },
      {
        id: 'product-3',
        question: 'What makes SABY different from other AI analytics platforms?',
        answer: 'Unlike traditional BI tools, SABY is agentic: it doesn\'t just analyze — it learns, adapts, and takes initiative. It connects data ingestion, reasoning, and action layers to continuously improve operational and strategic decisions.'
      },
      {
        id: 'product-4',
        question: 'Can SABY integrate with my existing systems?',
        answer: 'Yes. SABY connects seamlessly with databases, CRMs, APIs, IoT devices, and even unstructured data like documents and spreadsheets. Integration is simplified through our Agentic API and schema-based ingestion adapters.'
      },
      {
        id: 'product-5',
        question: 'Is my data secure?',
        answer: 'Absolutely. SABY employs enterprise-grade encryption, data isolation by tenant, and agent-level access control. It complies with GDPR, HIPAA, and other regional standards for privacy and ethical AI governance.'
      }
    ],
    BUSINESS: [
      {
        id: 'business-1',
        question: 'Who is SABY built for?',
        answer: 'SABY serves businesses, nonprofits, and public organizations that need unified, intelligent insights from complex or siloed data — across industries like fintech, energy, education, and more.'
      },
      {
        id: 'business-2',
        question: 'How much does SABY cost?',
        answer: 'We offer flexible pricing models — from startup-friendly tiers to enterprise-grade subscriptions. Pricing is based on the number of active agents, data ingestion volume, and industry use cases.'
      },
      {
        id: 'business-3',
        question: 'How long does onboarding take?',
        answer: 'Depending on your organization\'s size, onboarding typically takes between 1–4 weeks. SABY\'s plug-and-play architecture means you can start small with one agent and scale effortlessly.'
      },
      {
        id: 'business-4',
        question: 'What kind of ROI can businesses expect?',
        answer: 'Organizations using SABY have seen up to 40% faster decision-making, 25% lower operational costs, and improved compliance accuracy — thanks to automation, data alignment, and continuous learning.'
      },
      {
        id: 'business-5',
        question: 'Does SABY support nonprofits or mission-driven organizations?',
        answer: 'Yes! We actively partner with nonprofits, faith-based institutions, and NGOs. SABY helps them optimize donor management, program impact tracking, and reporting — often with subsidized pricing.'
      }
    ],
    VISION: [
      {
        id: 'vision-1',
        question: 'What inspired SABY\'s creation?',
        answer: 'SABY was born from a vision to empower organizations — especially in Africa and emerging markets — to make smarter, data-backed decisions without needing a massive data science team.'
      },
      {
        id: 'vision-2',
        question: 'Who are the people behind SABY?',
        answer: 'The founding team includes data engineers, product designers, and AI researchers led by Ademola Adebowale — with a shared mission to democratize access to intelligent business systems.'
      },
      {
        id: 'vision-3',
        question: 'What\'s next for SABY?',
        answer: 'We\'re evolving toward full-scale agentic ecosystems — where SABY becomes the operational "brain" for enterprises, managing end-to-end intelligence from ingestion to decision automation.'
      },
      {
        id: 'vision-4',
        question: 'How can I join the waiting list or become a partner?',
        answer: 'Simply visit saby.ai and join the waiting list. Investors and partners can reach us directly via partners@saby.ai or team@saby.ai for tailored onboarding.'
      },
      {
        id: 'vision-5',
        question: 'How does SABY align with global AI ethics and innovation goals?',
        answer: 'SABY is committed to ethical, transparent, and inclusive AI. Our agent design follows explainability-by-default principles, ensuring AI decisions remain auditable and human-centered.'
      }
    ]
  };

  const currentFAQs = faqData[activeCategory as keyof typeof faqData] || [];

  return (
    <div className="lg:w-2/3 px-8 py-6">
      <div className="space-y-0">
        {currentFAQs.map((faq, index) => (
          <div key={faq.id}>
            <button
              onClick={() => onQuestionToggle(faq.id)}
              className="w-full flex items-center justify-between py-4 text-left hover:bg-[#F0F0F0] transition-colors"
            >
              <span className="text-[#333333] font-bold text-base md:text-lg">
                {faq.question}
              </span>
              <div className="ml-4 flex-shrink-0">
                <svg 
                  className={`w-6 h-6 text-[#333333] transition-transform ${
                    expandedQuestions.includes(faq.id) ? 'rotate-45' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
            </button>
            
            {/* Answer */}
            {expandedQuestions.includes(faq.id) && (
              <div className="pb-4 pl-0">
                <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            )}
            
            {/* Spacing between questions */}
            {index < currentFAQs.length - 1 && (
              <div className="h-4"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
