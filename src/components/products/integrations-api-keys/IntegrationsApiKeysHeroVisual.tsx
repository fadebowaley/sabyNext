'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { INTEGRATION_LOGOS } from './integrationsApiKeysHero.constants';

export default function IntegrationsApiKeysHeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const logoVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
    },
    visible: (index: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        delay: index * 0.02,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="w-full"
    >
      {/* Pink Panel Container */}
      <div className="relative bg-pink-50 rounded-2xl p-6 md:p-8 overflow-hidden">
        {/* Grid Container with slight negative offset for edge cropping */}
        <div className="relative -mx-2">
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {INTEGRATION_LOGOS.map((logo, index) => (
              <motion.div
                key={logo.alt}
                custom={index}
                variants={logoVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                whileHover={prefersReducedMotion ? {} : { y: -2, transition: { duration: 0.2 } }}
                className="aspect-square bg-white rounded-lg shadow-sm flex items-center justify-center p-3 transition-shadow hover:shadow-md"
              >
                <span className="text-body-sm font-semibold text-gray-700 text-center leading-tight">
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
