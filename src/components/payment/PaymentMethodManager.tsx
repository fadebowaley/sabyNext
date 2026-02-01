"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import CardForm from "./CardForm";

export interface SavedCard {
  id: string;
  last4: string;
  brand: "visa" | "mastercard" | "amex";
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}

interface PaymentMethodManagerProps {
  savedCards?: SavedCard[];
  onCardSelect: (cardId: string) => void;
  onCardAdd?: (cardData: any) => void;
  selectedCardId?: string;
}

const mockCards: SavedCard[] = [
  {
    id: "card_1",
    last4: "4242",
    brand: "visa",
    expiryMonth: 12,
    expiryYear: 2025,
    isDefault: true,
  },
];

const brandIcons: Record<string, string> = {
  visa: "💳",
  mastercard: "💳",
  amex: "💳",
};

export default function PaymentMethodManager({
  savedCards = mockCards,
  onCardSelect,
  onCardAdd,
  selectedCardId = savedCards[0]?.id,
}: PaymentMethodManagerProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddCard = async (cardData: any) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate API call
      onCardAdd?.(cardData);
      setShowAddForm(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)]">
        Payment Method
      </h3>

      {/* Saved Cards */}
      {savedCards.length > 0 && (
        <div className="space-y-2">
          {savedCards.map((card, index) => (
            <motion.label
              key={card.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="payment-method"
                checked={selectedCardId === card.id}
                onChange={() => onCardSelect(card.id)}
                className="w-4 h-4 cursor-pointer accent-[var(--color-primary)]"
              />
              <span className="text-2xl">{brandIcons[card.brand]}</span>
              <div className="flex-1">
                <p className="font-semibold text-[var(--color-text-primary)]">
                  {card.brand.charAt(0).toUpperCase() + card.brand.slice(1)}{" "}
                  ending in {card.last4}
                </p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Expires {card.expiryMonth.toString().padStart(2, "0")}/
                  {card.expiryYear}
                </p>
              </div>
              {card.isDefault && (
                <span className="text-xs font-semibold text-[var(--color-primary)] bg-blue-50 px-2.5 py-1 rounded">
                  Default
                </span>
              )}
            </motion.label>
          ))}
        </div>
      )}

      {/* Add New Card */}
      {!showAddForm ? (
        <motion.button
          onClick={() => setShowAddForm(true)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors font-semibold">
          + Add New Card
        </motion.button>
      ) : (
        <CardForm onSubmit={handleAddCard} isLoading={isLoading} />
      )}
    </div>
  );
}
