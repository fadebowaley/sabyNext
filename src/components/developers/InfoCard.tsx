'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface InfoCardProps {
  title: string;
  description: string;
  className?: string;
  delay?: number;
}

export default function InfoCard({ title, description, className = '', delay = 0 }: InfoCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`bg-gray-800 rounded-lg border border-gray-700 shadow-lg p-6 relative ${className}`}
      whileHover={prefersReducedMotion ? {} : { y: -2, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Icon Badge */}
      <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-white"></div>
      </div>

      {/* Content */}
      <div className="mt-8">
        <h3 className="title-russo-on-dark title-russo-h3 text-white text-h3 max-lg:text-[22px] mb-3">{title}</h3>
        <p className="text-gray-300 text-body max-lg:text-body-sm">{description}</p>
      </div>
    </motion.div>
  );
}
