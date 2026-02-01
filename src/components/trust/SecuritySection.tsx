'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { SECURITY_CONTENT, SECURITY_CARDS } from './security.constants';
import SecurityCard from './SecurityCard';

export default function SecuritySection() {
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
      aria-labelledby="security-section-title"
      className="w-full bg-white py-16 md:py-20 lg:py-24"
    >
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8 md:space-y-12"
        >
          {/* Header Area */}
          <div className="text-center space-y-4">
            <motion.h2
              id="security-section-title"
              variants={fadeUpVariants()}
              className="title-russo-h2 text-gray-900"
            >
              {SECURITY_CONTENT.heading}
            </motion.h2>

            <motion.p
              variants={fadeUpVariants(0.1)}
              className="text-body max-lg:text-body-sm text-gray-600 max-w-3xl mx-auto"
            >
              {SECURITY_CONTENT.subheading}
            </motion.p>
          </div>

          {/* Cards Grid */}
          <motion.div
            variants={fadeUpVariants(0.2)}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12"
          >
            {SECURITY_CARDS.map((card, index) => (
              <SecurityCard
                key={card.id}
                title={card.title}
                description={card.description}
                icon={card.icon as 'document' | 'shield' | 'lock'}
                delay={0.1 * index}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
