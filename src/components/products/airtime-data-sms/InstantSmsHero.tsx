'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { INSTANT_SMS_HERO, SMS_STEPS } from './instantSmsHero.constants';

export default function InstantSmsHero() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        duration: 0.6,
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
          {/* Left Column: Image Card */}
          <motion.div variants={fadeUpVariants()} className="order-2 lg:order-1 scale-90 origin-center">
            <div className="relative w-full">
              {/* Image Card with Soft Shadow */}
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
                  {/* Placeholder Image - User holding phone */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-32 h-52 bg-white rounded-2xl mx-auto mb-3 flex items-center justify-center shadow-md relative">
                        {/* Phone mockup */}
                        <div className="w-24 h-44 bg-gray-900 rounded-xl p-2">
                          <div className="w-full h-full bg-white rounded-lg flex items-center justify-center">
                            <svg
                              className="w-10 h-10 text-gray-400"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-500 text-body-sm">Instant SMS Service</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <div className="space-y-4 lg:space-y-5 order-1 lg:order-2">
            {/* Headline */}
            <motion.h2
              variants={fadeUpVariants()}
              className="hero-title-saby"
            >
              {INSTANT_SMS_HERO.headline}
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUpVariants(0.1)}
              className="text-[14px] md:text-[15px] text-gray-700 max-w-[480px] leading-relaxed hero-lead-saby"
            >
              {INSTANT_SMS_HERO.description}
            </motion.p>

            {/* Step Indicator */}
            <motion.div
              variants={fadeUpVariants(0.2)}
              className="py-3"
            >
              <div className="relative">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2" />
                
                {/* Steps */}
                <div className="relative flex items-center justify-between">
                  {SMS_STEPS.map((step, index) => (
                    <div key={step.id} className="flex flex-col items-center gap-1.5 flex-1">
                      {/* Step Circle */}
                      <div
                        className={`relative w-2.5 h-2.5 rounded-full border-2 transition-colors ${
                          step.active
                            ? 'bg-primary border-primary'
                            : 'bg-white border-gray-300'
                        }`}
                      />
                      
                      {/* Step Label */}
                      <span
                        className={`text-[12px] md:text-[13px] font-medium text-center ${
                          step.active ? 'text-gray-900' : 'text-gray-500'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Primary CTA Button */}
            <motion.div variants={fadeUpVariants(0.3)}>
              <Link
                href={INSTANT_SMS_HERO.button.href}
                className={`inline-block px-5 py-2.5 md:py-3 bg-primary hover:bg-primaryHover text-white text-body-sm font-medium rounded-xl transition-all duration-200 hover:shadow-lg leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-0.5' : ''
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}
              >
                {INSTANT_SMS_HERO.button.text}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
