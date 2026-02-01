'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { HowItWorksStep } from './howItWorks.constants';

interface HowItWorksStepsProps {
  title: string;
  steps: HowItWorksStep[];
  className?: string;
}

export default function HowItWorksSteps({ title, steps, className = '' }: HowItWorksStepsProps) {
  return (
    <div className={className}>
      <motion.h3
        key={title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="title-russo-h3 text-h3 max-lg:text-[22px] text-gray-900 mb-8"
      >
        {title}
      </motion.h3>

      <div className="space-y-8">
        <AnimatePresence mode="wait">
          {steps.map((step, index) => (
            <motion.div
              key={`${title}-${index}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex gap-4"
            >
              {/* Number Circle */}
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-full border-2 border-gray-300 flex items-center justify-center">
                  <span className="text-gray-700 font-semibold text-body-sm">{index + 1}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h4 className="title-russo-h4 text-h3 max-lg:text-[20px] text-gray-900 mb-2">
                  {step.title}
                </h4>
                <p className="text-body max-lg:text-body-sm text-gray-600">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
