'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface HighlightWordProps {
  word: string;
  className?: string;
}

export default function HighlightWord({ word, className = '' }: HighlightWordProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      className={`inline-block bg-[#ff00a6] text-white font-bold px-2.5 py-1 rounded-md border-2 border-[#0b1a2b] shadow-[0_2px_4px_rgba(0,0,0,0.15)] ${className}`}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {word}
    </motion.span>
  );
}
