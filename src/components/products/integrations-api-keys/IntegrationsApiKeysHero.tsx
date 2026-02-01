"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { INTEGRATIONS_API_KEYS_HERO } from "./integrationsApiKeysHero.constants";
import IntegrationsApiKeysHeroVisual from "./IntegrationsApiKeysHeroVisual";

export default function IntegrationsApiKeysHero() {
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
    <section className="w-full bg-white py-12 md:py-16 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column: Text Block */}
          <div className="space-y-6">
            {/* Product Pill */}
            <motion.div variants={fadeUpVariants()}>
              <span className="inline-block px-4 py-2 border-2 border-gray-300 rounded-full text-body-sm font-medium text-gray-700 bg-white">
                {INTEGRATIONS_API_KEYS_HERO.badge}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUpVariants(0.1)}
              className="hero-title-saby text-display max-lg:text-[40px] max-lg:leading-[1.1] text-[#0B3442] leading-tight">
              {INTEGRATIONS_API_KEYS_HERO.heading}
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUpVariants(0.2)}
              className="text-body max-lg:text-body-sm text-gray-700 max-w-xl leading-relaxed">
              {INTEGRATIONS_API_KEYS_HERO.description}
            </motion.p>

            {/* CTA Buttons Row */}
            <motion.div
              variants={fadeUpVariants(0.3)}
              className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href={INTEGRATIONS_API_KEYS_HERO.buttons.primary.href}
                className={`px-8 py-4 bg-primary hover:bg-primaryHover text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg text-center leading-normal ${
                  !prefersReducedMotion ? "hover:-translate-y-1" : ""
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}>
                {INTEGRATIONS_API_KEYS_HERO.buttons.primary.text}
              </Link>
              <Link
                href={INTEGRATIONS_API_KEYS_HERO.buttons.secondary.href}
                className={`px-8 py-4 bg-white border-2 border-primary text-primary hover:bg-primary/5 text-body-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg text-center leading-normal ${
                  !prefersReducedMotion ? "hover:-translate-y-1" : ""
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}>
                {INTEGRATIONS_API_KEYS_HERO.buttons.secondary.text}
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Visual Panel */}
          <motion.div
            variants={fadeUpVariants(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="w-full">
            <IntegrationsApiKeysHeroVisual />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
