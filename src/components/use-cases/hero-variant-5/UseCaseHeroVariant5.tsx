"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { UseCaseHeroContent } from "../hero-variant-1/useCaseHero.constants";

interface UseCaseHeroVariant5Props {
  content: UseCaseHeroContent;
}

export default function UseCaseHeroVariant5({
  content,
}: UseCaseHeroVariant5Props) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number,
  ) => {
    // Magnetic pull handled via motion whileHover
  };

  const handleMouseLeaveCard = (index: number) => {
    const card = cardRefs.current[index];
    if (card) {
      card.style.transform = "";
    }
    handleMouseLeave();
  };

  const handleFocus = (index: number) => {
    setActiveIndex(index);
  };

  const handleBlur = () => {
    setActiveIndex(null);
  };

  const transitionDuration = prefersReducedMotion ? 0.2 : 0.4;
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

          {/* Right Column: Overlapping Cards with Tilt */}
          <div className="w-full lg:min-h-[450px] flex items-center justify-center relative">
            <div className="relative w-full max-w-[550px] h-[450px]">
              {content.cards.map((card, index) => {
                const isActive = activeIndex === index;
                const baseOffset = index * 40;
                const baseZIndex = content.cards.length - index;

                return (
                  <motion.div
                    key={index}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className="absolute rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transform-gpu"
                    style={{
                      width: "85%",
                      height: "85%",
                      left: `${baseOffset}px`,
                      top: `${baseOffset}px`,
                      zIndex: isActive ? 30 : baseZIndex,
                      boxShadow: isActive
                        ? "0 20px 40px rgba(0, 0, 0, 0.3)"
                        : "0 4px 12px rgba(0, 0, 0, 0.15)",
                    }}
                    initial={false}
                    animate={{
                      rotateX: isActive ? (prefersReducedMotion ? 0 : -8) : 0,
                      rotateY: isActive ? (prefersReducedMotion ? 0 : 8) : 0,
                      scale: isActive ? 1.15 : 1,
                      y: isActive ? -20 : 0,
                      opacity: isActive ? 1 : 0.85,
                    }}
                    whileHover={
                      !prefersReducedMotion
                        ? {
                            scale: 1.2,
                            y: -30,
                            rotateX: -12,
                            rotateY: 12,
                            transition: {
                              type: "spring",
                              stiffness: 300,
                              damping: 20,
                            },
                          }
                        : {}
                    }
                    transition={{
                      duration: transitionDuration,
                      ease: transitionEasing,
                    }}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={() => handleMouseLeaveCard(index)}
                    onFocus={() => handleFocus(index)}
                    onBlur={handleBlur}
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
                        sizes="(max-width: 768px) 100vw, 550px"
                        priority={index === 0}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    </div>

                    {/* Label Overlay */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-4"
                      animate={{
                        opacity: isActive ? 1 : 0.7,
                      }}
                      transition={{
                        duration: transitionDuration,
                        ease: transitionEasing,
                      }}>
                      <p
                        className="text-white font-semibold text-body-sm lg:text-body truncate"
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
