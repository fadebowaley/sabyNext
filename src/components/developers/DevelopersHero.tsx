'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function DevelopersHero() {
  const transitionEasing = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8 md:py-12 lg:py-16">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          {/* Category Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: transitionEasing }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-full text-body-sm font-medium text-primary">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              Developers
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: transitionEasing }}
            className="hero-title-saby"
          >
            Build with Saby
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: transitionEasing }}
            className="text-body max-lg:text-body-sm text-gray-700 max-w-2xl mx-auto leading-relaxed"
          >
            Access powerful APIs, comprehensive documentation, and developer tools to integrate Saby into your applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: transitionEasing }}
            className="flex flex-col sm:flex-row gap-4 pt-2 justify-center"
          >
            <Link
              href="/documentation"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primaryHover text-white text-body-sm font-medium rounded-xl transition-all duration-200 hover:shadow-xl text-center leading-normal focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <span>View Documentation</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/sandbox"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-[#0b1a2b] text-[#0b1a2b] hover:bg-[#0b1a2b] hover:text-white text-body-sm font-medium rounded-xl transition-all duration-200 hover:shadow-xl text-center leading-normal focus:outline-none focus:ring-2 focus:ring-[#0b1a2b] focus:ring-offset-2"
            >
              <span>Try Sandbox</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
