"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { UseCaseHeroContent } from "../hero-variant-1/useCaseHero.constants";

interface UseCaseHeroVariant4Props {
  content: UseCaseHeroContent;
}

export default function UseCaseHeroVariant4({
  content,
}: UseCaseHeroVariant4Props) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const handleThumbnailHover = (index: number) => {
    setActiveIndex(index);
  };

  const handleFocus = (index: number) => {
    setActiveIndex(index);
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

          {/* Right Column: Split Layout - Thumbnails + Preview */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-4 lg:gap-6 lg:items-start">
            {/* Thumbnails Column */}
            <div className="flex flex-row lg:flex-col gap-3 lg:gap-4">
              {content.cards.map((card, index) => {
                const isActive = activeIndex === index;

                return (
                  <motion.button
                    key={index}
                    className="relative w-full aspect-[4/3] rounded-xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 flex-shrink-0"
                    onMouseEnter={() => handleThumbnailHover(index)}
                    onFocus={() => handleFocus(index)}
                    whileHover={{ scale: 1.02 }}
                    tabIndex={0}
                    aria-label={`Select ${card.title}`}>
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 33vw, 200px"
                    />
                    {/* Progress Indicator Bar */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
                      initial={{ width: "0%" }}
                      animate={{ width: isActive ? "100%" : "0%" }}
                      transition={{
                        duration: isActive ? 3 : 0,
                        ease: "linear",
                      }}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Large Preview Panel - Matches total height of 3 thumbnails + gaps */}
            {/* Height calculation: 3 thumbnails (4:3 aspect) + 2 gaps of 1rem ≈ 8:9.45 aspect for preview (2fr width) - increased by 5% */}
            <div
              className="relative w-full rounded-2xl overflow-hidden"
              style={{
                aspectRatio: "8 / 9.45", // 8:9 increased by 5% = 8:9.45
              }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  className="absolute inset-0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{
                    duration: transitionDuration,
                    ease: transitionEasing,
                  }}>
                  <Image
                    src={content.cards[activeIndex].imageSrc}
                    alt={content.cards[activeIndex].imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 600px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                  {/* Text Overlay Animation */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: transitionDuration,
                      delay: transitionDuration * 0.5,
                      ease: transitionEasing,
                    }}>
                    <p
                      className="text-white font-bold text-h3 lg:text-h2 mb-2"
                      style={{
                        textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
                      }}>
                      {content.cards[activeIndex].title}
                    </p>
                    <p
                      className="text-white text-body-sm opacity-90"
                      style={{
                        textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                      }}>
                      Explore our solutions
                    </p>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
