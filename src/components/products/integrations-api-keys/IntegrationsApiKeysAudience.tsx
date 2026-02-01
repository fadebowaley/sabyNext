'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { AUDIENCE_SECTION, AUDIENCE_CARDS } from './integrationsApiKeysAudience.constants';
import { ChevronRight } from 'lucide-react';

export default function IntegrationsApiKeysAudience() {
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
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  });

  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-24">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-10 md:space-y-12"
        >
          {/* Heading */}
          <motion.h2
            variants={fadeUpVariants()}
            className="title-russo-h2 text-h2 max-lg:text-[32px] font-bold text-gray-900 leading-tight"
          >
            {AUDIENCE_SECTION.heading}
          </motion.h2>

          {/* Two-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
            {AUDIENCE_CARDS.map((card, index) => (
              <motion.div
                key={card.id}
                variants={fadeUpVariants(0.1 * (index + 1))}
                className="group"
              >
                {/* Card Container with Shadow Offset */}
                <div className="relative">
                  {/* Offset Shadow Block */}
                  <div
                    className="absolute inset-0 bg-[#0B3442] rounded-2xl"
                    style={{
                      transform: 'translate(10px, 10px)',
                      zIndex: 0,
                    }}
                  />

                  {/* Card Content */}
                  <div className="relative bg-white rounded-2xl border-2 border-[#0B3442] overflow-hidden z-10 transition-transform duration-200 group-hover:-translate-y-1">
                    {/* Image Container */}
                    <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      {/* Placeholder content until images are available */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-8">
                          <div className="w-24 h-24 bg-gray-300 rounded-xl mx-auto mb-4 flex items-center justify-center">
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
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                          </div>
                          <p className="text-gray-500 text-body-sm font-medium">{card.title}</p>
                        </div>
                      </div>
                    </div>

                    {/* Content Below Image */}
                    <div className="p-6 md:p-8 space-y-4">
                      {/* Title */}
                      <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] font-bold text-gray-900">
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p className="text-body-sm text-gray-700 leading-relaxed">
                        {card.description}
                      </p>

                      {/* Pink Underlined Link with Arrow */}
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1 text-primary hover:text-primaryHover underline font-medium text-body-sm transition-colors duration-200 group/link"
                      >
                        <span>Get started with integrations API</span>
                        <ChevronRight
                          className={`w-4 h-4 transition-transform duration-200 ${
                            !prefersReducedMotion ? 'group-hover/link:translate-x-1' : ''
                          }`}
                          strokeWidth={2.5}
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
