"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Shield, Play } from "lucide-react";
import {
  SABY_INTELLIGENCE_HERO_CONTENT,
  FLOATING_CARDS,
  ANIMATION_DURATIONS,
} from "./sabyIntelligenceHero.constants";
import SabyIntelligenceFloatingCard from "./SabyIntelligenceFloatingCard";
import VideoModal from "@/components/modals/VideoModal";
import { useVideoModal } from "@/hooks/useVideoModal";

export default function SabyIntelligenceHero() {
  const prefersReducedMotion = useReducedMotion();
  const { isOpen, openModal, closeModal } = useVideoModal();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: ANIMATION_DURATIONS.stagger,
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

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.98,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: ANIMATION_DURATIONS.entrance.image,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative w-full bg-white overflow-hidden pt-8 pb-14 md:pt-12 md:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-[1320px] mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            className="mx-auto lg:mx-0 max-w-[560px]"
            variants={containerVariants}
            initial="hidden"
            animate="visible">
            {/* Headline */}
            <motion.h2
              className="hero-title-saby mb-6"
              variants={fadeUpVariants(ANIMATION_DURATIONS.entrance.headline)}>
              <span className="block">
                {SABY_INTELLIGENCE_HERO_CONTENT.headline.line1}
              </span>
              <span className="block">
                {SABY_INTELLIGENCE_HERO_CONTENT.headline.line2}
              </span>
              <span className="block">
                {SABY_INTELLIGENCE_HERO_CONTENT.headline.line3}
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-body max-lg:text-body-sm text-gray-700 max-w-xl leading-relaxed"
              variants={fadeUpVariants(
                ANIMATION_DURATIONS.entrance.description,
              )}>
              {SABY_INTELLIGENCE_HERO_CONTENT.description}
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4 mb-6"
              variants={fadeUpVariants(ANIMATION_DURATIONS.entrance.buttons)}>
              <Link
                href={SABY_INTELLIGENCE_HERO_CONTENT.buttons.primary.href}
                target="_blank"
                className="flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-white text-body-sm font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] whitespace-nowrap leading-normal">
                {SABY_INTELLIGENCE_HERO_CONTENT.buttons.primary.text}
              </Link>
              <button
                type="button"
                onClick={openModal}
                className="flex items-center justify-center gap-2 bg-[#0b1a2b] hover:bg-[#1a1a1a] text-white text-body-sm font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] whitespace-nowrap leading-normal"
                aria-label="View product demo video">
                <Play className="w-5 h-5" />
                {SABY_INTELLIGENCE_HERO_CONTENT.buttons.secondary.text}
              </button>
            </motion.div>

            {/* Trust Badge */}
            <motion.div
              className="flex items-center gap-4 mb-6"
              variants={fadeUpVariants(
                ANIMATION_DURATIONS.entrance.trustBadge,
              )}>
              <span className="text-body-sm text-gray-700">
                {SABY_INTELLIGENCE_HERO_CONTENT.trustBadge.text}
              </span>
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-green-600" />
              </div>
            </motion.div>

            {/* Footer Text */}
            <motion.p
              className="text-sm md:text-base text-gray-600 leading-relaxed max-w-[520px]"
              variants={fadeUpVariants(
                ANIMATION_DURATIONS.entrance.trustBadge + 0.1,
              )}>
              {SABY_INTELLIGENCE_HERO_CONTENT.footerText}
            </motion.p>
          </motion.div>

          {/* Right Column - Image with Floating Cards */}
          <motion.div
            className="relative flex-1 mx-auto lg:mx-0 max-w-[468px] aspect-square mt-0 mb-8 sm:mb-14 lg:mb-20 xl:mb-24 px-8 sm:px-14 lg:px-20 xl:px-24 group"
            variants={imageVariants}
            initial="hidden"
            animate="visible">
            {/* Background gradient frame */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#2f6bff] to-[#0b1a2b] rounded-3xl group-hover:rounded-2xl transition-all duration-400 origin-[30%_20%] group-hover:-rotate-12 group-hover:transition-all group-hover:duration-[2s] group-hover:ease-[cubic-bezier(0.000,0.945,0.005,0.935)]" />

            {/* Main Image - combined wrapper and content */}
            <div className="absolute inset-0 z-10 rounded-[1.07rem] border-2 border-[#0b1a2b] overflow-hidden group-hover:scale-110 transition-all duration-300 group-hover:transition-all group-hover:duration-[2s] group-hover:ease-[cubic-bezier(0.000,0.945,0.005,0.935)] bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center text-white text-center p-8">
              <div>
                <p className="text-sm opacity-75">
                  Saby Intelligence Hero Image
                </p>
                <p className="text-xs mt-2 opacity-50">
                  Replace with: /assets/images/saby-intelligence-hero.jpg
                </p>
              </div>
            </div>

            {/* Floating Cards */}
            {FLOATING_CARDS.map((card) => (
              <SabyIntelligenceFloatingCard
                key={card.id}
                card={card}
                className="hidden md:block"
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isOpen}
        onClose={closeModal}
        title={SABY_INTELLIGENCE_HERO_CONTENT.video.title}
        src={SABY_INTELLIGENCE_HERO_CONTENT.video.src}
        poster={SABY_INTELLIGENCE_HERO_CONTENT.video.poster}
        provider={SABY_INTELLIGENCE_HERO_CONTENT.video.provider}
        resetOnClose={true}
      />
    </section>
  );
}
