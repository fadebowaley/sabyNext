"use client";

import { motion } from "framer-motion";
import { Container, Section } from "@/components/ui";

export default function PricingPageHero() {
  return (
    <Section className="py-16 md:py-20 lg:py-24 bg-white">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2
            className="hero-title-saby mb-6 text-pretty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            Simple, Transparent Pricing For Every Stage
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-[var(--color-text-muted)] mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}>
            Choose a plan that scales with your organization. From spreadsheet
            replacements to enterprise operations, we have the right tier for
            you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center gap-4">
            <a
              href="#pricing-grid"
              className="inline-block px-8 py-3 bg-[var(--color-primary)] text-white rounded-lg font-semibold hover:bg-[var(--color-primary-hover)] transition-colors">
              View Plans
            </a>
            <a
              href="#pricing-calculator"
              className="inline-block px-8 py-3 border border-[var(--color-text-muted)] text-[var(--color-text-primary)] rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Customize Plan
            </a>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
