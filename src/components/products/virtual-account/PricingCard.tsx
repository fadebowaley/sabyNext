'use client';

import { useState, useEffect, useRef } from 'react';
import { PricingTab, FEE_RATES, CURRENCIES } from './pricing.constants';
import { calculatePricing, formatCurrency, parseAmount } from './pricing.utils';
import PricingTabs from './PricingTabs';

interface PricingCardProps {
  activeTab: PricingTab;
  onTabChange: (tab: PricingTab) => void;
}

export default function PricingCard({ activeTab, onTabChange }: PricingCardProps) {
  const [amount, setAmount] = useState<string>('500');
  const [calculated, setCalculated] = useState(calculatePricing(500, FEE_RATES[activeTab]));
  const [selectedCurrency] = useState(CURRENCIES[0]);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);

  // Calculate immediately on mount
  useEffect(() => {
    const parsedAmount = parseAmount(amount);
    const feeRate = FEE_RATES[activeTab];
    setCalculated(calculatePricing(parsedAmount, feeRate));
  }, [activeTab]);

  // Debounced calculation for amount changes
  useEffect(() => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      const parsedAmount = parseAmount(amount);
      const feeRate = FEE_RATES[activeTab];
      setCalculated(calculatePricing(parsedAmount, feeRate));
    }, 150);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [amount, activeTab]);

  // Recalculate when tab changes
  useEffect(() => {
    const parsedAmount = parseAmount(amount);
    const feeRate = FEE_RATES[activeTab];
    setCalculated(calculatePricing(parsedAmount, feeRate));
  }, [activeTab, amount]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow only numbers and decimal point
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const feeRate = FEE_RATES[activeTab];
  const feeRatePercent = (feeRate * 100).toFixed(2);

  return (
    <div className="bg-gray-900 rounded-2xl p-6 md:p-8 shadow-xl">
      {/* Tabs */}
      <PricingTabs
        activeTab={activeTab}
        onTabChange={onTabChange}
        tabs={[
          { key: 'payment-links', label: 'Payment Links' },
          { key: 'virtual-account', label: 'Virtual Account' },
        ]}
      />

      <div className="mt-8 space-y-8">
        {/* Block 1: IF YOUR CUSTOMER PAYS */}
        <div>
          <label className="block text-gray-400 text-sm font-medium mb-3">
            IF YOUR CUSTOMER PAYS
          </label>
          <div className="flex items-center gap-3">
            {/* Currency Dropdown */}
            <select
              className="bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              value={selectedCurrency.code}
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code}
                </option>
              ))}
            </select>

            {/* Amount Input */}
            <input
              type="text"
              value={amount}
              onChange={handleAmountChange}
              placeholder="0"
              className="flex-1 bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 text-body font-semibold focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Block 2: WE WILL SETTLE YOU */}
        <div className="space-y-6">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">
              WE WILL SETTLE YOU
            </label>
            <div className="text-h2 max-lg:text-[32px] font-bold text-white">
              {formatCurrency(calculated.settlement, selectedCurrency.code)}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400 text-body-sm font-medium">
                SQUAD FEES ({feeRatePercent}%)
              </span>
              <span className="text-h3 max-lg:text-[22px] font-bold text-white">
                {formatCurrency(calculated.fee, selectedCurrency.code)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
