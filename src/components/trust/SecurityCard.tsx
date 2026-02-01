'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Shield, Lock, FileCheck } from 'lucide-react';

interface SecurityCardProps {
  title: string;
  description: string;
  icon: 'document' | 'shield' | 'lock';
  className?: string;
  delay?: number;
}

const iconMap = {
  document: FileCheck,
  shield: Shield,
  lock: Lock,
};

export default function SecurityCard({
  title,
  description,
  icon,
  className = '',
  delay = 0,
}: SecurityCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const IconComponent = iconMap[icon];

  return (
    <motion.div
      className={`bg-white rounded-2xl border border-gray-300 p-8 text-center relative overflow-visible ${className}`}
      whileHover={prefersReducedMotion ? {} : { y: -3, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Shadow Base Effect - Thick colored block shadow (teal/navy) */}
      <div
        className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl -z-10"
        style={{
          background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.25) 0%, rgba(15, 118, 110, 0.3) 100%)',
        }}
      />

      {/* Icon Badge */}
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 rounded-xl bg-green-100 flex items-center justify-center">
          <IconComponent className="w-8 h-8 text-green-600" />
        </div>
      </div>

      {/* Title */}
      <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] text-gray-900 mb-4">{title}</h3>

      {/* Description */}
      <p className="text-body max-lg:text-body-sm text-gray-600">{description}</p>
    </motion.div>
  );
}
