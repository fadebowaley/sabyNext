"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface BillingInfoProps {
  onBillingInfoChange: (info: BillingInformation) => void;
}

export interface BillingInformation {
  email: string;
  billingAddress: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
  billingCountry: string;
}

export default function BillingInfo({ onBillingInfoChange }: BillingInfoProps) {
  const [billingInfo, setBillingInfo] = useState<BillingInformation>({
    email: "",
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingZip: "",
    billingCountry: "",
  });

  const handleChange = (field: keyof BillingInformation, value: string) => {
    const updated = { ...billingInfo, [field]: value };
    setBillingInfo(updated);
    onBillingInfoChange(updated);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
      <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-6">
        Billing Information
      </h3>

      {/* Email */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
          Email Address
        </label>
        <input
          type="email"
          required
          value={billingInfo.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
          placeholder="you@example.com"
        />
        <p className="text-xs text-[var(--color-text-muted)] mt-1">
          Invoice and receipts will be sent here
        </p>
      </div>

      {/* Billing Address */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
          Billing Address
        </label>
        <input
          type="text"
          required
          value={billingInfo.billingAddress}
          onChange={(e) => handleChange("billingAddress", e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
          placeholder="123 Main Street"
        />
      </div>

      {/* City, State, ZIP */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
            City
          </label>
          <input
            type="text"
            required
            value={billingInfo.billingCity}
            onChange={(e) => handleChange("billingCity", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="New York"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
            State/Province
          </label>
          <input
            type="text"
            value={billingInfo.billingState}
            onChange={(e) => handleChange("billingState", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="NY"
          />
        </div>
      </div>

      {/* ZIP and Country */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
            ZIP Code
          </label>
          <input
            type="text"
            required
            value={billingInfo.billingZip}
            onChange={(e) => handleChange("billingZip", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="10001"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
            Country
          </label>
          <input
            type="text"
            required
            value={billingInfo.billingCountry}
            onChange={(e) => handleChange("billingCountry", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="United States"
          />
        </div>
      </div>
    </motion.div>
  );
}
