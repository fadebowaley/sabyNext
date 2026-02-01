'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { PRICING_CONTENT } from './pricing.constants';
import PricingCard from './PricingCard';
import { PricingTab } from './pricing.constants';
import Image from 'next/image';

export default function SamplePricingCalculator() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<PricingTab>('payment-links');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeUpVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={fadeUpVariants} className="text-center space-y-4">
            <h2 className="title-russo-h2 text-h2 max-lg:text-[32px] text-gray-900">
              {PRICING_CONTENT.title}
            </h2>
            <p className="text-body max-lg:text-body-sm text-gray-600 max-w-3xl mx-auto">
              {PRICING_CONTENT.subtext}
            </p>
          </motion.div>

          {/* Notice Bar */}
          <motion.div variants={fadeUpVariants}>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 md:p-5 text-center">
              <p className="text-body-sm text-gray-700">
                {PRICING_CONTENT.notice.text}{' '}
                <Link
                  href={PRICING_CONTENT.notice.linkHref}
                  className="text-pink-500 hover:text-pink-600 font-medium underline transition-colors"
                >
                  {PRICING_CONTENT.notice.linkText}
                </Link>
              </p>
            </div>
          </motion.div>

          {/* Two-Column Layout */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start"
          >
            {/* Left: Calculator Card */}
            <div className="w-full">
              <PricingCard activeTab={activeTab} onTabChange={setActiveTab} />
            </div>

            {/* Right: Image Card */}
            <div className="w-full">
              <motion.div
                whileHover={prefersReducedMotion ? {} : { y: -4, transition: { duration: 0.2 } }}
                className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-lg"
              >
                <div className="relative w-full h-96 md:h-[500px] bg-gradient-to-br from-gray-100 to-gray-200">
                  {/* Placeholder for image - replace with actual image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 bg-gray-300 rounded-xl mx-auto mb-4 flex items-center justify-center">
                        <svg
                          className="w-16 h-16 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-500 text-sm">Calculator Preview Image</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
