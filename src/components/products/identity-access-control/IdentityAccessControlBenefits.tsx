'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BENEFITS_SECTION, BENEFITS } from './identityAccessControlBenefits.constants';
import AccessControlCard from './AccessControlCard';

export default function IdentityAccessControlBenefits() {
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
    <section className="w-full bg-white py-12 md:py-16 lg:py-20">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-10"
        >
          {/* Heading */}
          <motion.h2
            variants={fadeUpVariants}
            className="title-russo-h2 text-h2 max-lg:text-[32px] font-bold text-gray-900 leading-tight"
          >
            {BENEFITS_SECTION.heading}
          </motion.h2>

          {/* Grid Layout - Asymmetric 2-row layout */}
          {/* Row 1: Large card (2 cols) + Tall card (1 col, 2 rows) */}
          {/* Row 2: Three small cards (1 col each) */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
            style={{
              gridAutoRows: 'minmax(240px, auto)',
            }}
          >
            {BENEFITS.map((benefit, index) => {
              // Explicitly set grid position for proper layout
              // Layout structure:
              // Row 1: [Large (cols 1-2)] [Tall (col 3, visually tall but only row 1)]
              // Row 2: [Small (col 1)] [Small (col 2)] [Small (col 3)]
              let gridClasses = '';
              if (benefit.size === 'large') {
                // First card: spans 2 columns in row 1, columns 1-2
                gridClasses = 'lg:col-span-2 lg:row-start-1 lg:col-start-1';
              } else if (benefit.size === 'tall') {
                // Second card: column 3, row 1 (visually tall via min-height, but doesn't span rows)
                gridClasses = 'lg:col-span-1 lg:row-start-1 lg:col-start-3';
              } else {
                // Small cards: placed in row 2, columns 1, 2, 3
                if (index === 2) {
                  // First small card: row 2, column 1
                  gridClasses = 'lg:col-span-1 lg:row-start-2 lg:col-start-1';
                } else if (index === 3) {
                  // Second small card: row 2, column 2
                  gridClasses = 'lg:col-span-1 lg:row-start-2 lg:col-start-2';
                } else if (index === 4) {
                  // Third small card: row 2, column 3
                  gridClasses = 'lg:col-span-1 lg:row-start-2 lg:col-start-3';
                }
              }
              
              return (
                <AccessControlCard
                  key={benefit.id}
                  benefit={benefit}
                  delay={index * 0.1}
                  index={index}
                  gridClasses={gridClasses}
                />
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
