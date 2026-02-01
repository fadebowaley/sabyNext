'use client';

interface FAQsSidebarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FAQsSidebar({ activeCategory, onCategoryChange }: FAQsSidebarProps) {
  const categories = [
    {
      id: 'PRODUCT',
      name: 'Product & Technology',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      id: 'BUSINESS',
      name: 'Business, Pricing & Onboarding',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'VISION',
      name: 'Vision, Team & Future',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="lg:w-1/3 px-8 py-6">
      <nav className="space-y-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeCategory === category.id
                ? 'text-[#333333] bg-[#E8E8E8]'
                : 'text-[#666666] hover:text-[#333333] hover:bg-[#F0F0F0]'
            }`}
          >
            <span className={`${activeCategory === category.id ? 'text-[#333333]' : 'text-[#666666]'}`}>
              {category.icon}
            </span>
            <span className="font-semibold text-base">
              {category.name}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
