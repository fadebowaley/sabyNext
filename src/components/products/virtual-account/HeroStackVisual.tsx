'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { MERCHANT_INFO, VIRTUAL_ACCOUNT_CARD, PAYMENT_RECEIVED_CARD } from './virtualAccountHero.constants';
import Image from 'next/image';

export default function HeroStackVisual() {
  const prefersReducedMotion = useReducedMotion();

  const cardVariants = (delay: number = 0) => ({
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  });

  return (
    <div className="relative w-full">
      <div className="relative lg:min-h-[500px]">
        {/* Main Photo Card */}
        <motion.div
          variants={cardVariants(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden lg:mr-80"
          style={{
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          }}
          whileHover={prefersReducedMotion ? {} : { y: -3, transition: { duration: 0.2 } }}
        >
          {/* Merchant Image */}
          <div className="relative w-full h-64 md:h-80 bg-gray-100">
            <Image
              src={MERCHANT_INFO.image}
              alt={MERCHANT_INFO.business}
              fill
              className="object-cover"
              onError={(e) => {
                // Fallback if image doesn't exist
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
            {/* Fallback gradient if image fails */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300" />
          </div>

          {/* Merchant Info */}
          <div className="p-6">
            <h3 className="title-russo-h3 font-bold text-gray-900 text-h3 max-lg:text-[22px] mb-1">{MERCHANT_INFO.name}</h3>
            <p className="text-gray-700 text-body-sm mb-1">{MERCHANT_INFO.business}</p>
            <p className="text-gray-500 text-meta">{MERCHANT_INFO.role}</p>
          </div>
        </motion.div>

        {/* Stacked Cards Container - Mobile: below, Desktop: absolute positioned */}
        <div className="mt-4 lg:mt-0 lg:absolute lg:top-0 lg:right-0 lg:w-80 space-y-4">
          {/* Virtual Account Card */}
          <motion.div
            variants={cardVariants(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative bg-white rounded-xl border border-gray-200 shadow-lg p-5 z-10"
            style={{
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
            }}
            whileHover={prefersReducedMotion ? {} : { y: -3, transition: { duration: 0.2 } }}
          >
          {/* Share Tooltip */}
          <div className="absolute -top-2 -right-2 bg-teal-500 text-white text-xs px-3 py-1 rounded-full shadow-md whitespace-nowrap z-20">
            {VIRTUAL_ACCOUNT_CARD.shareTooltip}
          </div>

          {/* Badge */}
          <div className="mb-3">
            <span className="inline-block bg-teal-100 text-teal-700 text-xs font-semibold px-2 py-1 rounded">
              {VIRTUAL_ACCOUNT_CARD.badge}
            </span>
          </div>

          {/* Title */}
          <h4 className="title-russo-h4 font-bold text-gray-900 text-h3 max-lg:text-[22px] mb-4">{VIRTUAL_ACCOUNT_CARD.title}</h4>

          {/* Account Number Row */}
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                />
              </svg>
            </div>
            <span className="flex-1 font-mono text-gray-900 text-body-sm">
              {VIRTUAL_ACCOUNT_CARD.accountNumber}
            </span>
            <button
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Copy account number"
            >
              <Copy className="w-4 h-4 text-gray-600" />
            </button>
          </div>

          {/* Helper Text */}
          <p className="text-meta text-gray-500">{VIRTUAL_ACCOUNT_CARD.helperText}</p>
          </motion.div>

          {/* Payment Received Card - Below Virtual Account Card */}
          <motion.div
            variants={cardVariants(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="relative bg-white rounded-xl border border-gray-200 shadow-lg p-5 z-0"
            style={{
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
            }}
            whileHover={prefersReducedMotion ? {} : { y: -3, transition: { duration: 0.2 } }}
          >
            <div className="flex items-center gap-3">
              {/* Check Badge */}
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Check className="w-6 h-6 text-green-600" />
              </div>

              {/* Amount */}
              <div>
                <p className="text-meta text-gray-500 mb-1">{PAYMENT_RECEIVED_CARD.label}</p>
                <p className="font-bold text-gray-900 text-h3 max-lg:text-[22px]">{PAYMENT_RECEIVED_CARD.amount}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
