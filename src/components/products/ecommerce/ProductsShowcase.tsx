'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { PRODUCTS_SHOWCASE } from './productsShowcase.constants';
import Image from 'next/image';

export default function ProductsShowcase() {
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
      y: prefersReducedMotion ? 0 : 20,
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
    <section className="w-full bg-white py-10 md:py-14 lg:py-16">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-6 lg:space-y-8"
        >
          {/* Eyebrow - Centered */}
          <motion.p
            variants={fadeUpVariants()}
            className="text-center text-[11px] md:text-[12px] lg:text-[13px] text-gray-600 uppercase tracking-wide font-medium mb-4 lg:mb-6"
          >
            {PRODUCTS_SHOWCASE.eyebrow}
          </motion.p>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
            {/* Left Column: Two Images Side by Side */}
            <div className="relative flex items-start gap-4 lg:gap-5">
              {/* First Image - Physical Products (Vertical, Higher) */}
              <motion.div variants={fadeUpVariants(0.1)} className="relative w-[45%] -mt-6 lg:-mt-10">
                {/* Shadow Base Layer */}
                <div
                  className="absolute inset-0 bg-[#0B3442] rounded-[20px]"
                  style={{
                    transform: 'translate(10px, 10px)',
                    zIndex: 0,
                  }}
                  aria-hidden="true"
                />
                {/* Image Card */}
                <div className="relative bg-white rounded-[20px] overflow-hidden border border-gray-300 z-10">
                  <div className="relative w-full aspect-[3/4] bg-white">
                    {/* Physical products image placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-stone-50 to-neutral-100">
                      <div className="text-center px-2">
                        <div className="text-[10px] md:text-[11px] text-gray-500 font-medium">
                          Physical Products
                        </div>
                        <div className="text-[8px] md:text-[9px] text-gray-400 mt-1">
                          Natural & Eco-friendly Items
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Second Image - Digital Product (Book) (Horizontal, Lower) */}
              <motion.div variants={fadeUpVariants(0.2)} className="relative w-[45%]">
                {/* Shadow Base Layer */}
                <div
                  className="absolute inset-0 bg-[#0B3442] rounded-[20px]"
                  style={{
                    transform: 'translate(10px, 10px)',
                    zIndex: 0,
                  }}
                  aria-hidden="true"
                />
                {/* Image Card */}
                <div className="relative bg-white rounded-[20px] overflow-hidden border border-gray-300 z-10">
                  <div className="relative w-full aspect-[4/3] bg-white">
                    {/* Book/digital product image placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
                      <div className="text-center px-2">
                        <div className="text-[10px] md:text-[11px] text-gray-500 font-medium">
                          Digital Product
                        </div>
                        <div className="text-[8px] md:text-[9px] text-gray-400 mt-1">
                          E-books & Digital Art
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Text Content */}
            <div className="space-y-3 lg:space-y-4 pt-0 lg:pt-6">
              {/* Heading */}
              <motion.h2
                variants={fadeUpVariants(0.1)}
                className="title-russo-h2 text-[24px] md:text-[28px] lg:text-[32px] font-bold text-gray-900 leading-[1.2]"
              >
                {PRODUCTS_SHOWCASE.heading}
              </motion.h2>

              {/* Description */}
              <motion.p
                variants={fadeUpVariants(0.2)}
                className="text-[13px] md:text-[14px] lg:text-[15px] text-gray-700 leading-relaxed max-w-[520px]"
              >
                {PRODUCTS_SHOWCASE.description}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
