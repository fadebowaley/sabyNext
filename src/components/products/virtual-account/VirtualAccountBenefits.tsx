'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BENEFITS_CONTENT, BENEFITS } from './benefits.constants';
import BenefitItem from './BenefitItem';
import { Sprout } from 'lucide-react';

export default function VirtualAccountBenefits() {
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
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          {/* Top Row: Heading + Icon */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: Heading and Subtext */}
            <motion.div variants={fadeUpVariants} className="space-y-4">
              <h2 className="title-russo-h2 text-h2 max-lg:text-[32px] text-gray-900">
                {BENEFITS_CONTENT.heading}
              </h2>
              <p className="text-body max-lg:text-body-sm text-gray-600">
                {BENEFITS_CONTENT.subtext}
              </p>
            </motion.div>

            {/* Right: Small Illustration Icon */}
            <motion.div
              variants={fadeUpVariants}
              className="flex justify-center lg:justify-end"
            >
              <div className="w-24 h-24 md:w-32 md:h-32 bg-green-50 rounded-2xl flex items-center justify-center">
                <Sprout className="w-12 h-12 md:w-16 md:h-16 text-green-600" />
              </div>
            </motion.div>
          </div>

          {/* Divider Line */}
          <motion.div variants={fadeUpVariants} className="w-full h-px bg-gray-300" />

          {/* Benefits Grid */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
          >
            {BENEFITS.map((benefit, index) => (
              <BenefitItem
                key={benefit.id}
                title={benefit.title}
                description={benefit.description}
                icon={benefit.icon}
                delay={index * 0.1}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
