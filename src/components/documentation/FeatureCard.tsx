'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  illustration: ReactNode;
  delay?: number;
}

export default function FeatureCard({ title, description, illustration, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:border-primary hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Decorative gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Illustration */}
      <div className="relative mb-5 h-48 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-xl overflow-hidden group-hover:shadow-md transition-shadow duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative z-10 transform group-hover:scale-105 transition-transform duration-300">
          {illustration}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-1 h-6 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
          <h3 className="title-russo-h3 text-h3 text-[#0b1a2b] dark:text-gray-100 font-bold">{title}</h3>
        </div>
        <p className="text-body text-gray-700 dark:text-gray-300 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
