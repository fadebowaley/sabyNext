"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { UseCaseHeroContent } from "../hero-variant-1/useCaseHero.constants";

interface UseCaseHeroVariant3Props {
  content: UseCaseHeroContent;
}

export default function UseCaseHeroVariant3({
  content,
}: UseCaseHeroVariant3Props) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll marquee effect
  useEffect(() => {
    if (prefersReducedMotion || isPaused || activeIndex !== null) return;

    const container = scrollContainerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const currentScroll = container.scrollLeft;
      const newPosition = currentScroll + 1;

      if (newPosition >= maxScroll) {
        container.scrollLeft = 0;
      } else {
        container.scrollLeft = newPosition;
      }
    }, 20);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, isPaused, activeIndex]);

  // Duplicate cards for seamless loop
  const duplicatedCards = [
    ...content.cards,
    ...content.cards,
    ...content.cards,
  ];

  const handleMouseEnter = (index: number) => {
    setIsPaused(true);
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setActiveIndex(null);
  };

  const handleFocus = (index: number) => {
    setIsPaused(true);
    setActiveIndex(index);
  };

  const handleBlur = () => {
    setIsPaused(false);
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

          {/* Right Column: Marquee Strip + Preview */}
          <div className="w-full space-y-4">
            {/* Preview Frame (shows active card) */}
            {activeIndex !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative w-full h-[300px] rounded-2xl overflow-hidden mb-4">
                <Image
                  src={content.cards[activeIndex].imageSrc}
                  alt={content.cards[activeIndex].imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 600px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p
                    className="text-white font-semibold text-body-lg truncate"
                    style={{
                      textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                    }}>
                    {content.cards[activeIndex].title}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Marquee Strip */}
            <div
              ref={scrollContainerRef}
              className="w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              style={{
                scrollBehavior: "smooth",
              }}>
              <div className="flex gap-4" style={{ width: "max-content" }}>
                {duplicatedCards.map((card, index) => {
                  const originalIndex = index % content.cards.length;
                  const isActive = activeIndex === originalIndex;

                  return (
                    <motion.div
                      key={`${originalIndex}-${index}`}
                      className="relative w-[200px] h-[150px] rounded-xl overflow-hidden cursor-pointer flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                      whileHover={{ scale: 1.05 }}
                      onMouseEnter={() => handleMouseEnter(originalIndex)}
                      onMouseLeave={handleMouseLeave}
                      onFocus={() => handleFocus(originalIndex)}
                      onBlur={handleBlur}
                      tabIndex={0}
                      role="button"
                      aria-label={`View ${card.title}`}>
                      <Image
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        fill
                        className="object-cover"
                        sizes="200px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p
                          className="text-white font-semibold text-body-sm truncate"
                          style={{
                            textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                          }}>
                          {card.title}
                        </p>
                      </div>
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 border-2 border-primary"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
