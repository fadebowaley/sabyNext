'use client';

import { useState } from 'react';
import FAQsHeader from './FAQsHeader';
import FAQsSidebar from './FAQsSidebar';
import FAQsContent from './FAQsContent';
import FAQsFooter from './FAQsFooter';

export default function FAQsSection() {
  const [activeCategory, setActiveCategory] = useState('PRODUCT');
  const [expandedQuestions, setExpandedQuestions] = useState<string[]>([]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setExpandedQuestions([]); // Reset expanded questions when switching categories
  };

  const handleQuestionToggle = (questionId: string) => {
    setExpandedQuestions(prev => 
      prev.includes(questionId) 
        ? prev.filter(id => id !== questionId)
        : [...prev, questionId]
    );
  };

  return (
    <section id="faqs-section" className="py-20 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* FAQs Container */}
        <div className="bg-white rounded-2xl overflow-hidden">
          {/* FAQs Header */}
          <FAQsHeader />
          
          {/* Main Content */}
          <div className="flex flex-col lg:flex-row">
            {/* Left Sidebar */}
            <FAQsSidebar 
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
            
            {/* Right Content */}
            <FAQsContent 
              activeCategory={activeCategory}
              expandedQuestions={expandedQuestions}
              onQuestionToggle={handleQuestionToggle}
            />
          </div>
          
          {/* FAQs Footer */}
          <FAQsFooter />
        </div>
      </div>
    </section>
  );
}
