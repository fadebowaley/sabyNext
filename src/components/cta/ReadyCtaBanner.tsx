'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { READY_CTA_CONTENT } from './cta.constants';
import CornerPattern from './CornerPattern';

export default function ReadyCtaBanner() {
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
      y: prefersReducedMotion ? 0 : 16,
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
    <section
      aria-labelledby="ready-cta-title"
      className="w-full bg-white py-16 md:py-20 lg:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="relative bg-[#0B3442] rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden"
          style={{ minHeight: '260px' }}
        >
          {/* Corner Patterns */}
          <CornerPattern position="top-left" />
          <CornerPattern position="top-right" />
          <CornerPattern position="bottom-left" />
          <CornerPattern position="bottom-right" />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-6 md:space-y-8">
            {/* Heading */}
            <motion.h2
              id="ready-cta-title"
              variants={fadeUpVariants()}
              className="title-russo-on-dark title-russo-h2 text-white max-w-4xl"
            >
              {READY_CTA_CONTENT.heading}
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUpVariants(0.15)}
              className="text-body max-lg:text-body-sm text-white max-w-2xl mx-auto opacity-90"
            >
              {READY_CTA_CONTENT.description}
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeUpVariants(0.3)}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link
                href={READY_CTA_CONTENT.buttons.primary.href}
                className={`px-8 py-4 bg-primary hover:bg-primaryHover text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg w-full sm:w-auto text-center leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-1' : ''
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-[#0B3442]`}
              >
                {READY_CTA_CONTENT.buttons.primary.text}
              </Link>
              <Link
                href={READY_CTA_CONTENT.buttons.secondary.href}
                className={`px-8 py-4 bg-transparent border-2 border-white/30 hover:border-white text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:bg-white/10 hover:shadow-lg w-full sm:w-auto text-center leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-1' : ''
                } focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B3442]`}
              >
                {READY_CTA_CONTENT.buttons.secondary.text}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
