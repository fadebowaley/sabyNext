'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

interface TestimonialCardProps {
  name: string;
  quote: string;
  avatar?: string;
  className?: string;
  delay?: number;
}

export default function TestimonialCard({
  name,
  quote,
  avatar,
  className = '',
  delay = 0,
}: TestimonialCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <motion.div
      className={`bg-white rounded-lg border border-gray-200 p-6 shadow-sm ${className}`}
      whileHover={prefersReducedMotion ? {} : { y: -2, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Avatar and Name */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
          {avatar && !imageError ? (
            <img
              src={avatar}
              alt={name}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-gray-500 font-semibold text-sm">{initials}</span>
          )}
        </div>
        <h4 className="title-russo-h4 font-bold text-gray-900 text-body-sm">{name}</h4>
      </div>

      {/* Quote */}
      <p className="text-gray-600 text-body-sm">
        &ldquo;{quote}&rdquo;
      </p>
    </motion.div>
  );
}
