'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionItemProps {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({ id, question, answer, isOpen, onToggle }: AccordionItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>('0px');

  useEffect(() => {
    if (contentRef.current) {
      if (isOpen) {
        setMaxHeight(`${contentRef.current.scrollHeight}px`);
      } else {
        setMaxHeight('0px');
      }
    }
  }, [isOpen]);

  return (
    <div className="relative">
      {/* Thick shadow base - dark teal shadow offset downward, creating floating effect */}
      <div
        className="absolute inset-0 bg-[#0B3442] rounded-xl"
        style={{
          transform: 'translateY(10px) scale(0.98)',
          opacity: 0.8,
          zIndex: 0,
        }}
      />
      
      {/* White card floating above shadow */}
      <div className="relative bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-200 hover:border-gray-300 z-10">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`accordion-content-${id}`}
          className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 transition-colors hover:bg-gray-50"
        >
          <span className="text-body-sm md:text-body font-semibold text-gray-900 pr-4 flex-1">
            {question}
          </span>
          <div className="flex-shrink-0">
            <div
              className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-all duration-300 ${
                isOpen ? 'rotate-180 bg-gray-200' : ''
              }`}
            >
              <ChevronDown
                className="w-4 h-4 text-gray-600"
                strokeWidth={2.5}
              />
            </div>
          </div>
        </button>

        {/* Answer content */}
        <div
          id={`accordion-content-${id}`}
          ref={contentRef}
          className="overflow-hidden transition-all duration-300 ease-in-out"
          style={{
            maxHeight,
            opacity: isOpen ? 1 : 0,
          }}
        >
          <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0 border-t border-gray-100">
            <p className="text-body max-lg:text-body-sm text-gray-700 leading-relaxed pt-4">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AccordionProps {
  items: Array<{
    id: string;
    question: string;
    answer: string;
  }>;
  allowMultiple?: boolean;
}

export default function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const handleToggle = (id: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        if (!allowMultiple) {
          newSet.clear();
        }
        newSet.add(id);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-4 md:space-y-5">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          id={item.id}
          question={item.question}
          answer={item.answer}
          isOpen={openItems.has(item.id)}
          onToggle={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
}
