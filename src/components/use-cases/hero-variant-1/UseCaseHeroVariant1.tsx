"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { UseCaseHeroContent } from "./useCaseHero.constants";

interface UseCaseHeroVariant1Props {
  content: UseCaseHeroContent;
}

export default function UseCaseHeroVariant1({
  content,
}: UseCaseHeroVariant1Props) {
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

  const handleCardClick = (index: number) => {
    // On mobile, tap sets active card
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setActiveIndex(activeIndex === index ? null : index);
    }
  };

  const transitionDuration = prefersReducedMotion ? 0.2 : 0.5;
  const transitionEasing = [0.22, 1, 0.36, 1]; // ease-out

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

          {/* Right Column: Interactive Card Stack */}
          <div className="w-full lg:min-h-[420px] flex items-center">
            <div
              className="w-full flex gap-3 lg:gap-4"
              style={{ height: "420px" }}
              role="group"
              aria-label="Interactive image cards">
              {content.cards.map((card, index) => {
                const isActive = activeIndex === index;
                const isDefault = activeIndex === null && index === 0;

                // Flex values: active card gets more space, inactive cards compress
                const flexValue = isActive || isDefault ? 4 : 1;

                return (
                  <motion.div
                    key={index}
                    className="relative rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    style={{
                      flex: flexValue,
                      minWidth: isActive || isDefault ? "200px" : "100px",
                    }}
                    initial={false}
                    animate={{
                      flex: flexValue,
                    }}
                    transition={{
                      duration: transitionDuration,
                      ease: transitionEasing,
                    }}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                    onFocus={() => handleFocus(index)}
                    onBlur={handleBlur}
                    onClick={() => handleCardClick(index)}
                    tabIndex={0}
                    role="button"
                    aria-label={`View ${card.title}`}>
                    {/* Image Container */}
                    <div className="relative w-full h-full">
                      <Image
                        src={card.imageSrc}
                        alt={card.imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                        priority={index === 0}
                      />
                      {/* Overlay gradient for better text readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    </div>

                    {/* Label Overlay - Bottom Left */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-4"
                      initial={false}
                      animate={{
                        opacity: isActive || isDefault ? 1 : 0.8,
                      }}
                      transition={{
                        duration: transitionDuration,
                        ease: transitionEasing,
                      }}>
                      <p
                        className={`text-white font-semibold ${
                          isActive || isDefault
                            ? "text-body-sm lg:text-body truncate"
                            : "text-xs lg:text-body-sm truncate"
                        }`}
                        style={{
                          textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                        }}>
                        {card.title}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
