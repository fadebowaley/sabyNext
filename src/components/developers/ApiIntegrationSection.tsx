'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { API_INTEGRATION_CONTENT, INFO_CARDS } from './apiIntegration.constants';
import CodeSnippetCard from './CodeSnippetCard';
import InfoCard from './InfoCard';

export default function ApiIntegrationSection() {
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
      aria-labelledby="api-integration-title"
      className="w-full bg-black py-16 md:py-20 lg:py-24"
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
          <div className="text-center space-y-6">
            <motion.h2
              id="api-integration-title"
              variants={fadeUpVariants()}
              className="title-russo-on-dark title-russo-h2 text-white"
            >
              {API_INTEGRATION_CONTENT.heading}
            </motion.h2>

            <motion.p
              variants={fadeUpVariants(0.1)}
              className="text-body max-lg:text-body-sm text-gray-300 max-w-3xl mx-auto"
            >
              {API_INTEGRATION_CONTENT.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants(0.2)}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <Link
                href={API_INTEGRATION_CONTENT.buttons.primary.href}
                className={`px-6 py-3 md:px-8 md:py-4 bg-pink-500 hover:bg-pink-600 text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-1' : ''
                }`}
              >
                {API_INTEGRATION_CONTENT.buttons.primary.text}
              </Link>
              <Link
                href={API_INTEGRATION_CONTENT.buttons.secondary.href}
                className={`px-6 py-3 md:px-8 md:py-4 bg-transparent border-2 border-white text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:bg-white hover:text-black hover:shadow-lg leading-normal ${
                  !prefersReducedMotion ? 'hover:-translate-y-1' : ''
                }`}
              >
                {API_INTEGRATION_CONTENT.buttons.secondary.text}
              </Link>
            </motion.div>
          </div>

          {/* Lower Content: 2-Column Grid */}
          <motion.div
            variants={fadeUpVariants(0.3)}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-12"
          >
            {/* Left: Code Card */}
            <div className="lg:col-span-1">
              <CodeSnippetCard />
            </div>

            {/* Right: Stacked Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              {INFO_CARDS.map((card, index) => (
                <InfoCard
                  key={card.id}
                  title={card.title}
                  description={card.description}
                  delay={0.1 * index}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
