'use client';

import { HowItWorksTabKey } from './howItWorks.constants';

interface HowItWorksTabsProps {
  activeTab: HowItWorksTabKey;
  onTabChange: (tab: HowItWorksTabKey) => void;
  tabs: { key: HowItWorksTabKey; label: string }[];
}

export default function HowItWorksTabs({ activeTab, onTabChange, tabs }: HowItWorksTabsProps) {
  return (
    <div className="w-full">
      {/* Tabs Row */}
      <div className="flex items-center gap-6 md:gap-8 overflow-x-auto pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`relative pb-4 text-body-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab.key
                ? 'text-pink-500'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab.label}
            {/* Active Indicator */}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-pink-500" />
            )}
          </button>
        ))}
      </div>

      {/* Divider Line */}
      <div className="w-full h-px bg-gray-300" />
    </div>
  );
}
