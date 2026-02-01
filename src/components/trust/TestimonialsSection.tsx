'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { TESTIMONIALS_CONTENT, TESTIMONIALS } from './testimonials.constants';
import TestimonialCard from './TestimonialCard';

export default function TestimonialsSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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

  return (
    <section
      aria-labelledby="testimonials-section-title"
      className="w-full bg-gray-50 py-16 md:py-20 lg:py-24"
    >
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8 md:space-y-12"
        >
          {/* Header Area */}
          <div className="text-center space-y-4">
            <motion.h2
              id="testimonials-section-title"
              variants={fadeUpVariants()}
              className="title-russo-h2 text-gray-900"
            >
              {TESTIMONIALS_CONTENT.heading}
            </motion.h2>

            <motion.p
              variants={fadeUpVariants(0.1)}
              className="text-body max-lg:text-body-sm text-gray-600"
            >
              {TESTIMONIALS_CONTENT.subheading}
            </motion.p>
          </div>

          {/* Testimonials Grid */}
          <motion.div
            variants={fadeUpVariants(0.2)}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
          >
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                name={testimonial.name}
                quote={testimonial.quote}
                avatar={testimonial.avatar}
                delay={0.05 * index}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
