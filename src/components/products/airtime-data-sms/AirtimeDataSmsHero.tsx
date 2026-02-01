'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { AIRTIME_DATA_SMS_HERO, OVERLAY_CARDS } from './airtimeDataSmsHero.constants';
import { CheckCircle2 } from 'lucide-react';

export default function AirtimeDataSmsHero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const fadeUpVariants = (delay: number = 0) => ({
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  });

  return (
    <section className="w-full bg-gray-50 py-8 md:py-10 lg:py-14">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center"
        >
          {/* Left Column: Copy + CTA */}
          <div className="space-y-4 lg:space-y-5">
            {/* H1 Headline */}
            <motion.h2
              variants={fadeUpVariants()}
              className="hero-title-saby"
            >
              <span className="block">{AIRTIME_DATA_SMS_HERO.headline.line1}</span>
              <span className="block">{AIRTIME_DATA_SMS_HERO.headline.line2}</span>
              <span className="block">{AIRTIME_DATA_SMS_HERO.headline.line3}</span>
            </motion.h2>

            {/* Supporting Paragraph */}
            <motion.p
              variants={fadeUpVariants(0.1)}
              className="text-[14px] md:text-[15px] text-gray-700 max-w-[480px] leading-relaxed hero-lead-saby"
            >
              {AIRTIME_DATA_SMS_HERO.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants(0.2)}
              className="flex flex-col sm:flex-row gap-3 pt-1"
            >
              <Link
                href={AIRTIME_DATA_SMS_HERO.buttons.primary.href}
                className={`px-5 py-3 bg-primary hover:bg-primaryHover text-white text-body-sm font-medium rounded-xl transition-all duration-200 hover:shadow-lg text-center leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-1' : ''
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
              >
                {AIRTIME_DATA_SMS_HERO.buttons.primary.text}
              </Link>
              <Link
                href={AIRTIME_DATA_SMS_HERO.buttons.secondary.href}
                className={`px-5 py-3 bg-white border-2 border-primary text-primary hover:bg-primary/5 text-body-sm font-medium rounded-xl transition-all duration-200 hover:shadow-lg text-center leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-1' : ''
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
              >
                {AIRTIME_DATA_SMS_HERO.buttons.secondary.text}
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Image Card + Overlays */}
          <motion.div
            variants={fadeUpVariants(0.2)}
            className="relative w-full lg:min-h-[450px] scale-90 origin-center"
          >
            {/* Base Image Card with Teal Offset Shadow */}
            <div className="relative">
              {/* Teal Offset Shadow Backing */}
              <div
                className="absolute inset-0 bg-[#0B3442] rounded-[26px]"
                style={{
                  transform: 'translate(12px, 12px)',
                  zIndex: 0,
                }}
                aria-hidden="true"
              />

              {/* Image Card */}
              <div className="relative bg-white rounded-[26px] border-2 border-[#0B3442] overflow-hidden z-10 shadow-sm">
                <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
                  {/* Placeholder Image Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-24 h-24 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-lg">
                        <svg
                          className="w-12 h-12 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-gray-600 text-body-sm font-medium">Airtime & Data Services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlay Card 1: SMS (Top-left) */}
            <div
              className="absolute -top-3 -left-3 lg:-left-6 z-20 bg-white rounded-xl border border-gray-200 shadow-md p-3 min-w-[180px] max-w-[200px]"
              aria-hidden="true"
            >
              {/* Connector Stem */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-[#0B3442] opacity-30" />
              
              <h3 className="text-body-sm font-bold text-gray-900 mb-2">
                {OVERLAY_CARDS.sms.title}
              </h3>
              <div className="flex -space-x-2 mb-2">
                {OVERLAY_CARDS.sms.avatars.map((avatar, index) => (
                  <div
                    key={index}
                    className={`w-7 h-7 ${avatar.color} rounded-full flex items-center justify-center text-white text-meta font-semibold border-2 border-white`}
                  >
                    {avatar.initial}
                  </div>
                ))}
              </div>
              <div className={`h-1 ${OVERLAY_CARDS.sms.accentColor} rounded-full`} />
            </div>

            {/* Overlay Card 2: Network Providers (Top-right) */}
            <div
              className="absolute -top-3 -right-3 lg:-right-6 z-20 bg-white rounded-xl border border-gray-200 shadow-md p-3 min-w-[160px] max-w-[180px]"
              aria-hidden="true"
            >
              {/* Connector Stem */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-16 bg-[#0B3442] opacity-30" />
              
              <h3 className="text-body-sm font-bold text-gray-900 mb-2">
                {OVERLAY_CARDS.providers.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {OVERLAY_CARDS.providers.providers.map((provider, index) => (
                  <div
                    key={index}
                    className="px-2 py-1 bg-gray-100 rounded-full text-meta font-medium text-gray-700"
                  >
                    {provider}
                  </div>
                ))}
              </div>
            </div>

            {/* Overlay Card 3: Transactions (Left-mid/bottom) */}
            <div
              className="absolute left-0 bottom-6 lg:bottom-8 -translate-x-1/2 lg:-translate-x-1/3 z-20 bg-white rounded-xl border border-gray-200 shadow-md p-3 min-w-[200px] max-w-[220px]"
              aria-hidden="true"
            >
              {/* Connector Stem */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-0.5 h-12 bg-[#0B3442] opacity-30" />
              
              <h3 className="text-body-sm font-bold text-gray-900 mb-2 pb-1.5 border-b border-gray-200">
                {OVERLAY_CARDS.transactions.title}
              </h3>
              <div className="space-y-2">
                {OVERLAY_CARDS.transactions.items.map((item, index) => (
                  <div key={index} className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="text-body-sm font-medium text-gray-900">{item.label}</div>
                      <div className="text-body-sm text-gray-600">{item.value}</div>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span className="text-meta font-medium">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
