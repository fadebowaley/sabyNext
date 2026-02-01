"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { UseCaseHeroContent } from "../hero-variant-1/useCaseHero.constants";

interface UseCaseHeroVariant6Props {
  content: UseCaseHeroContent;
}

export default function UseCaseHeroVariant6({
  content,
}: UseCaseHeroVariant6Props) {
  const prefersReducedMotion = useReducedMotion();
  const [currentStep, setCurrentStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Calculate step based on scroll progress
  useEffect(() => {
    if (prefersReducedMotion) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const step = Math.floor(latest * content.cards.length);
      const clampedStep = Math.min(step, content.cards.length - 1);
      setCurrentStep(clampedStep);
    });

    return () => unsubscribe();
  }, [scrollYProgress, content.cards.length, prefersReducedMotion]);

  const transitionDuration = prefersReducedMotion ? 0.2 : 0.6;
  const transitionEasing = [0.22, 1, 0.36, 1];

  // Generate story steps with badges
  const storySteps = content.cards.map((card, index) => ({
    ...card,
    badge: `Step ${index + 1}`,
    description: `Discover ${card.title.toLowerCase()} solutions`,
  }));

  return (
    <section
      ref={sectionRef}
      className="w-full bg-white py-12 md:py-16 lg:py-24 min-h-[600px] lg:min-h-[700px]">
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

            {/* Step Indicators */}
            <div className="flex gap-2 pt-4">
              {storySteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                    index === currentStep ? "bg-primary" : "bg-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Scroll-Locked Story Frame */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
            {storySteps.map((step, index) => {
              const isActive = currentStep === index;

              return (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.95,
                  }}
                  transition={{
                    duration: transitionDuration,
                    ease: transitionEasing,
                  }}>
                  <Image
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 600px"
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                  {/* Animated Badge */}
                  <motion.div
                    className="absolute top-4 left-4"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : -10,
                    }}
                    transition={{
                      duration: transitionDuration,
                      delay: transitionDuration * 0.3,
                      ease: transitionEasing,
                    }}>
                    <span className="inline-block px-3 py-1 bg-primary text-white text-body-sm font-semibold rounded-full">
                      {step.badge}
                    </span>
                  </motion.div>

                  {/* Animated Label */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 p-6"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : 20,
                    }}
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
                      {step.title}
                    </p>
                    <p
                      className="text-white text-body-sm opacity-90"
                      style={{
                        textShadow: "0 2px 4px rgba(0, 0, 0, 0.5)",
                      }}>
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
