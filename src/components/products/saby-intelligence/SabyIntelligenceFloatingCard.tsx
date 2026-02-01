'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FloatingCardData } from './sabyIntelligenceHero.constants';

interface SabyIntelligenceFloatingCardProps {
  card: FloatingCardData;
  className?: string;
}

export default function SabyIntelligenceFloatingCard({ card, className = '' }: SabyIntelligenceFloatingCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const floatAnimation = prefersReducedMotion
    ? {}
    : {
        y: [0, -card.animation.translateY, 0],
        rotate: card.animation.rotation
          ? [0, card.animation.rotation, -card.animation.rotation, 0]
          : 0,
        transition: {
          duration: card.animation.duration,
          delay: card.animation.delay,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      };

  const renderCardContent = () => {
    switch (card.content.type) {
      case 'balance':
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">{card.content.title}</span>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-gray-700">{card.content.currency}</span>
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            <div className="text-h3 max-lg:text-[22px] text-gray-900 mb-4">
              {card.content.amount}
            </div>
            {card.content.transactions && (
              <div className="space-y-2">
                {card.content.transactions.map((transaction, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      {transaction.avatar ? (
                        <img
                          src={transaction.avatar}
                          alt={transaction.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-xs font-medium text-gray-600">
                          {transaction.name.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">{transaction.name}</div>
                    </div>
                    <div className="text-sm font-semibold text-green-600">{transaction.amount}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'payments':
        return (
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">{card.content.title}</span>
              <div className="w-12 h-8 flex items-end gap-0.5">
                {[2, 4, 3, 5, 4].map((height, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-blue-500 rounded-t"
                    style={{ height: `${height * 4}px` }}
                  />
                ))}
              </div>
            </div>
            {card.content.paymentMethods && (
              <div className="space-y-2">
                {card.content.paymentMethods.map((method, index) => (
                  <label key={index} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="analytics-method"
                      className="w-4 h-4 text-blue-600"
                      defaultChecked={index === 0}
                    />
                    <span className="text-sm text-gray-700">{method}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        );

      case 'transaction':
        return (
          <div className="p-4">
            {card.content.transactionDetails && (
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                  {card.content.transactionDetails.image ? (
                    <img
                      src={card.content.transactionDetails.image}
                      alt={card.content.transactionDetails.item}
                      className="w-full h-full rounded-lg object-cover"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-red-200 rounded" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900">
                    {card.content.transactionDetails.name} generated {card.content.transactionDetails.item}
                  </div>
                  <div className="text-sm font-semibold text-green-600 mt-1">
                    {card.content.transactionDetails.amount}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // Responsive width adjustments
  const getCardWidth = () => {
    if (card.content.type === 'transaction') {
      return 'min(280px, 35vw)';
    }
    return 'min(240px, 30vw)';
  };

  return (
    <motion.div
      className={`absolute bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow duration-300 ${className}`}
      style={{
        ...card.position,
        width: getCardWidth(),
        maxWidth: 'calc(100% - 32px)',
        minWidth: '200px',
        zIndex: 20,
      }}
      animate={floatAnimation}
      whileHover={prefersReducedMotion ? {} : { y: -4, scale: 1.02 }}
    >
      {renderCardContent()}
    </motion.div>
  );
}
