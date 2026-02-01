"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface CardFormProps {
  onSubmit: (cardData: any) => void;
  isLoading?: boolean;
}

export default function CardForm({
  onSubmit,
  isLoading = false,
}: CardFormProps) {
  const [formData, setFormData] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
    billingAddress: "",
    billingCity: "",
    billingZip: "",
    billingCountry: "",
    saveCard: false,
  });

  const [cardType, setCardType] = useState<
    "visa" | "mastercard" | "amex" | null
  >(null);

  const detectCardType = (number: string) => {
    const num = number.replace(/\s/g, "");
    if (/^4[0-9]{12}(?:[0-9]{3})?$/.test(num)) return "visa";
    if (/^5[1-5][0-9]{14}$/.test(num)) return "mastercard";
    if (/^3[47][0-9]{13}$/.test(num)) return "amex";
    return null;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s/g, "");
    if (value.length > 19) value = value.slice(0, 19);
    const formatted = value.match(/.{1,4}/g)?.join(" ") || value;
    setFormData({ ...formData, cardNumber: formatted });
    setCardType(detectCardType(value));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length >= 2) {
      value = value.slice(0, 2) + "/" + value.slice(2, 4);
    }
    setFormData({ ...formData, expiryDate: value });
  };

  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setFormData({ ...formData, cvc: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
      <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-6">
        Add Payment Method
      </h3>

      {/* Cardholder Name */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
          Cardholder Name
        </label>
        <input
          type="text"
          required
          value={formData.cardholderName}
          onChange={(e) =>
            setFormData({ ...formData, cardholderName: e.target.value })
          }
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
          placeholder="John Doe"
        />
      </div>

      {/* Card Number */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2 flex items-center justify-between">
          <span>Card Number</span>
          {cardType && (
            <span className="text-xs font-normal text-[var(--color-primary)] capitalize">
              {cardType}
            </span>
          )}
        </label>
        <input
          type="text"
          required
          value={formData.cardNumber}
          onChange={handleCardNumberChange}
          maxLength={19}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
          placeholder="4242 4242 4242 4242"
        />
      </div>

      {/* Expiry & CVC */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
            Expiry Date
          </label>
          <input
            type="text"
            required
            value={formData.expiryDate}
            onChange={handleExpiryChange}
            maxLength={5}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="MM/YY"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
            CVC
          </label>
          <input
            type="text"
            required
            value={formData.cvc}
            onChange={handleCvcChange}
            maxLength={4}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="123"
          />
        </div>
      </div>

      {/* Billing Address */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-2">
          Billing Address
        </label>
        <input
          type="text"
          required
          value={formData.billingAddress}
          onChange={(e) =>
            setFormData({ ...formData, billingAddress: e.target.value })
          }
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors mb-3"
          placeholder="123 Main Street"
        />
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={formData.billingCity}
            onChange={(e) =>
              setFormData({ ...formData, billingCity: e.target.value })
            }
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="City"
          />
          <input
            type="text"
            required
            value={formData.billingZip}
            onChange={(e) =>
              setFormData({ ...formData, billingZip: e.target.value })
            }
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
            placeholder="ZIP Code"
          />
        </div>
      </div>

      {/* Save Card Checkbox */}
      <label className="flex items-center gap-3 mb-6 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.saveCard}
          onChange={(e) =>
            setFormData({ ...formData, saveCard: e.target.checked })
          }
          className="w-4 h-4 cursor-pointer accent-[var(--color-primary)]"
        />
        <span className="text-sm text-[var(--color-text-primary)]">
          Save this card for future payments
        </span>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-all">
        {isLoading ? "Adding Card..." : "Add Card"}
      </button>

      {/* Security Info */}
      <p className="text-xs text-[var(--color-text-muted)] text-center mt-4">
        🔒 Your card information is secure and encrypted
      </p>
    </motion.form>
  );
}
