'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { FAQ_ITEMS } from './identityAccessControlFaq.constants';
import Accordion from '@/components/shared/Accordion';

export default function IdentityAccessControlFaq() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        duration: 0.4,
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
            className="title-russo-h2 text-h2 max-lg:text-[32px] font-bold text-gray-900 leading-tight text-center"
          >
            Frequently Asked Questions
          </motion.h2>

          {/* Accordion */}
          <motion.div variants={fadeUpVariants}>
            <Accordion items={FAQ_ITEMS} allowMultiple={false} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
