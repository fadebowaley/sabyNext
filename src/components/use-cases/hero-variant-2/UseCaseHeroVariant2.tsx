"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { UseCaseHeroContent } from "../hero-variant-1/useCaseHero.constants";

interface UseCaseHeroVariant2Props {
  content: UseCaseHeroContent;
}

export default function UseCaseHeroVariant2({
  content,
}: UseCaseHeroVariant2Props) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  const handleFocus = (index: number) => {
    setActiveIndex(index);
  };

  const handleBlur = () => {
    setActiveIndex(null);
  };

  const transitionDuration = prefersReducedMotion ? 0.2 : 0.5;
  const transitionEasing = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Static Content */}
          <div className="space-y-6">
            {/* Category Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: transitionEasing }}>
              <span className="inline-block px-4 py-2 border-2 border-gray-300 rounded-full text-body-sm font-medium text-gray-700 bg-white">
                {content.category}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: transitionEasing }}
              className="hero-title-saby text-display max-lg:text-[40px] max-lg:leading-[1.1] text-[#0b1a2b] leading-tight">
              {content.headline}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: transitionEasing }}
              className="text-body max-lg:text-body-sm text-gray-700 max-w-xl leading-relaxed">
              {content.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: transitionEasing }}
              className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link
                href={content.buttons.primary.href}
                target={
                  content.buttons.primary.href.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                className="flex items-center justify-center px-8 py-4 bg-primary hover:bg-primaryHover text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg text-center leading-normal focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                {content.buttons.primary.text}
              </Link>
              <Link
                href={content.buttons.secondary.href}
                className="flex items-center justify-center px-8 py-4 bg-white border-2 border-[#0b1a2b] text-[#0b1a2b] hover:bg-[#0b1a2b] hover:text-white text-body-sm font-medium rounded-lg transition-all duration-200 hover:shadow-lg text-center leading-normal focus:outline-none focus:ring-2 focus:ring-[#0b1a2b] focus:ring-offset-2">
                {content.buttons.secondary.text}
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Image-Focused Layout */}
          <div className="w-full lg:min-h-[500px] flex items-center justify-center">
            <div className="relative w-full max-w-[600px] grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 h-full lg:h-[500px]">
              {/* Dominant Image - Left (60% width) */}
              <motion.div
                className="relative w-full h-full rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2,
                  ease: transitionEasing,
                }}
                whileHover={
                  !prefersReducedMotion
                    ? {
                        scale: 1.02,
                        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
                        transition: { duration: 0.25, ease: "easeOut" },
                      }
                    : {}
                }
                onMouseEnter={() => handleMouseEnter(0)}
                onMouseLeave={handleMouseLeave}
                onFocus={() => handleFocus(0)}
                onBlur={handleBlur}
                tabIndex={0}
                role="img"
                aria-label={content.cards[0].imageAlt}>
                <Image
                  src={content.cards[0].imageSrc}
                  alt={content.cards[0].imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                />
              </motion.div>
              {/* Supporting Images - Right Column (40% width, stacked) */}
              <div className="flex flex-col gap-4 h-full">
                <motion.div
                  className="relative flex-1 rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3,
                    ease: transitionEasing,
                  }}
                  whileHover={
                    !prefersReducedMotion
                      ? {
                          scale: 1.02,
                          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
                          transition: { duration: 0.25, ease: "easeOut" },
                        }
                      : {}
                  }
                  onMouseEnter={() => handleMouseEnter(1)}
                  onMouseLeave={handleMouseLeave}
                  onFocus={() => handleFocus(1)}
                  onBlur={handleBlur}
                  tabIndex={0}
                  role="img"
                  aria-label={content.cards[1].imageAlt}>
                  <Image
                    src={content.cards[1].imageSrc}
                    alt={content.cards[1].imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority
                  />
                </motion.div>
                <motion.div
                  className="relative flex-1 rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.4,
                    ease: transitionEasing,
                  }}
                  whileHover={
                    !prefersReducedMotion
                      ? {
                          scale: 1.02,
                          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
                          transition: { duration: 0.25, ease: "easeOut" },
                        }
                      : {}
                  }
                  onMouseEnter={() => handleMouseEnter(2)}
                  onMouseLeave={handleMouseLeave}
                  onFocus={() => handleFocus(2)}
                  onBlur={handleBlur}
                  tabIndex={0}
                  role="img"
                  aria-label={content.cards[2].imageAlt}>
                  <Image
                    src={content.cards[2].imageSrc}
                    alt={content.cards[2].imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                    priority
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
