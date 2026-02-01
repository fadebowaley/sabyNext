'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import HighlightWord from './HighlightWord';

interface ServiceFeatureSectionProps {
  headline: {
    parts: string[];
    highlightIndex: number;
    highlightWord: string;
    highlightOnOwnLine?: boolean;
  };
  description: string;
  image: {
    src: string;
    alt: string;
  };
  layout?: 'text-left' | 'text-right';
  className?: string;
  children?: React.ReactNode; // For additional content like stepper
}

export default function ServiceFeatureSection({
  headline,
  description,
  image,
  layout = 'text-left',
  className = '',
  children,
}: ServiceFeatureSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeUpVariants = (delay: number = 0) => ({
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  });

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const isTextLeft = layout === 'text-left';

  return (
    <section
      className={`py-16 md:py-20 lg:py-24 bg-white ${className}`}
      aria-labelledby={`service-heading-${layout}`}
    >
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center ${
            !isTextLeft ? 'lg:grid-flow-dense' : ''
          }`}
        >
          {/* Text Content */}
          <motion.div
            className={`${!isTextLeft ? 'lg:col-start-2' : ''}`}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {/* Headline */}
            <motion.h2
              id={`service-heading-${layout}`}
              className="title-russo-h2 text-center text-mainGreen text-pretty md:text-left text-[#0b1a2b] mb-6"
              variants={fadeUpVariants(0)}
            >
              {headline.parts.map((part, index) => {
                if (index === headline.highlightIndex) {
                  // Check if highlight should be on its own line or inline
                  const isOwnLine = headline.highlightOnOwnLine;
                  if (isOwnLine) {
                    return (
                      <span key={index} className="block">
                        <HighlightWord word={headline.highlightWord} />
                      </span>
                    );
                  }
                  return (
                    <span key={index} className="inline-block">
                      {' '}
                      <HighlightWord word={headline.highlightWord} />{' '}
                    </span>
                  );
                }
                return <span key={index}>{part}</span>;
              })}
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-body max-lg:text-body-sm text-gray-700 max-w-[520px] mb-6"
              variants={fadeUpVariants(0.1)}
            >
              {description}
            </motion.p>

            {/* Additional content (e.g., stepper) */}
            {children && (
              <motion.div variants={fadeUpVariants(0.2)}>{children}</motion.div>
            )}
          </motion.div>

          {/* Image */}
          <motion.div
            className={`relative ${!isTextLeft ? 'lg:col-start-1 lg:row-start-1' : ''}`}
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="relative w-full aspect-[4/3] rounded-xl border-2 border-[#0b1a2b] shadow-lg group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
