'use client';

import { PricingTab } from './pricing.constants';

interface PricingTabsProps {
  activeTab: PricingTab;
  onTabChange: (tab: PricingTab) => void;
  tabs: { key: PricingTab; label: string }[];
}

export default function PricingTabs({ activeTab, onTabChange, tabs }: PricingTabsProps) {
  return (
    <div className="flex items-center gap-6 border-b border-gray-600 pb-4">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onTabChange(tab.key)}
          className={`relative pb-2 text-body-sm font-medium transition-colors ${
            activeTab === tab.key
              ? 'text-pink-500'
              : 'text-gray-400 hover:text-gray-300'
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
  );
}
