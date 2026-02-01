'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface Step {
  label: string;
}

interface ServiceStepperProps {
  steps: Step[];
  className?: string;
}

export default function ServiceStepper({ steps, className = '' }: ServiceStepperProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.15,
        delayChildren: prefersReducedMotion ? 0 : 0.2,
      },
    },
  };

  const lineVariants = {
    hidden: { scaleX: prefersReducedMotion ? 1 : 0 },
    visible: {
      scaleX: 1,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const dotVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const labelVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      className={`relative ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
    >
      {/* Horizontal line - spans full width */}
      <motion.div
        className="absolute top-3 left-0 right-0 h-[1px] bg-gray-300 origin-left z-0"
        variants={lineVariants}
      />

      {/* Steps container */}
      <div className="relative flex flex-col sm:flex-row sm:justify-between gap-6 sm:gap-0 pt-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-start sm:items-center gap-2 flex-1 relative"
            variants={containerVariants}
          >
            {/* Dot - positioned on the line */}
            <motion.div
              className="w-2 h-2 rounded-full bg-gray-400 relative z-10 -mt-1"
              variants={dotVariants}
            />

            {/* Label */}
            <motion.span
              className="text-sm text-gray-700 font-medium"
              variants={labelVariants}
            >
              {step.label}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
