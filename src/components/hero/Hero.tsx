"use client";

import { motion, useReducedMotion } from "framer-motion";
// import Image from 'next/image'; // Uncomment when image is available
import { Shield, Play } from "lucide-react";
import {
  HERO_CONTENT,
  FLOATING_CARDS,
  ANIMATION_DURATIONS,
} from "./hero.constants";
import FloatingCard from "./FloatingCard";
import VideoModal from "@/components/modals/VideoModal";
import { useVideoModal } from "@/hooks/useVideoModal";
import { Container, Section, Button, Heading, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function Hero() {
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
    <Section
      className="relative overflow-hidden hero-section-top-base hero-section-reduced-pb hero-section-md-py-override"
      padding="none"
      background="white">
      <Container>
        <div className="grid lg:grid-cols-[55%_45%] gap-8 lg:gap-12 items-start">
          {/* Left Column - Text Content */}
          <motion.div
            className="mx-auto lg:mx-0 max-w-[560px]"
            variants={containerVariants}
            initial="hidden"
            animate="visible">
            {/* Headline */}
            <motion.div
              variants={fadeUpVariants(ANIMATION_DURATIONS.entrance.headline)}>
              <Heading level={2} variant="h1-home">
                <span className="block">{HERO_CONTENT.headline.line1}</span>
                <span className="block">{HERO_CONTENT.headline.line2}</span>
                <span className="block">{HERO_CONTENT.headline.line3}</span>
              </Heading>
            </motion.div>

            {/* Description */}
            <motion.div
              variants={fadeUpVariants(
                ANIMATION_DURATIONS.entrance.description,
              )}>
              <p className="hero-lead-saby text-text-muted">
                {HERO_CONTENT.description}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 mb-6"
              variants={fadeUpVariants(ANIMATION_DURATIONS.entrance.buttons)}>
              <Button
                as="link"
                href={HERO_CONTENT.buttons.primary.href}
                target="_blank"
                variant="primary"
                size="md"
                className={cn(
                  "flex items-center justify-center gap-2 bg-primary hover:bg-primaryHover text-white text-body-sm font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] whitespace-nowrap leading-normal",
                  !prefersReducedMotion && "hover:scale-[1.02]",
                )}>
                {HERO_CONTENT.buttons.primary.text}
              </Button>
              <Button
                type="button"
                onClick={openModal}
                variant="secondary"
                size="md"
                className={cn(
                  "flex items-center justify-center gap-2 bg-[#0b1a2b] hover:bg-[#1a1a1a] text-white text-body-sm font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.02] whitespace-nowrap leading-normal h-[44px]",
                  !prefersReducedMotion && "hover:scale-[1.02]",
                )}
                aria-label="View product demo video">
                <Play className="w-5 h-6" />
                {HERO_CONTENT.buttons.secondary.text}
              </Button>
            </motion.div>

            {/* Trust Badge */}
            <motion.div
              className="flex items-center gap-4"
              variants={fadeUpVariants(
                ANIMATION_DURATIONS.entrance.trustBadge,
              )}>
              <Text variant="body-sm" color="muted">
                {HERO_CONTENT.trustBadge.text}
              </Text>
              <div className="w-8 h-8 rounded-full bg-accent-green flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-green-600" />
              </div>
            </motion.div>

            {/* Footer Text */}
            <motion.div
              variants={fadeUpVariants(
                ANIMATION_DURATIONS.entrance.trustBadge + 0.1,
              )}>
              <p className="hero-meta-saby text-text-muted">
                {HERO_CONTENT.footerText}
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Image with Floating Cards */}
          <motion.div
            className="relative flex-1 mx-auto lg:mx-0 max-w-[400px] aspect-square mt-0 mb-8 sm:mb-14 lg:mb-20 xl:mb-24 px-6 sm:px-10 lg:px-14 xl:px-16 group"
            variants={imageVariants}
            initial="hidden"
            animate="visible">
            {/* Background gradient frame */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary to-text rounded-3xl group-hover:rounded-2xl transition-all duration-400 origin-[30%_20%] group-hover:-rotate-12 group-hover:transition-all group-hover:duration-[2s] group-hover:ease-[cubic-bezier(0.000,0.945,0.005,0.935)]" />

            {/* Main Image - combined wrapper and content */}
            <div className="absolute inset-0 z-10 rounded-[1.07rem] border-2 border-text overflow-hidden group-hover:scale-110 transition-all duration-300 group-hover:transition-all group-hover:duration-[2s] group-hover:ease-[cubic-bezier(0.000,0.945,0.005,0.935)] bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center text-white text-center p-8">
              <div>
                <p className="text-sm opacity-75">Hero Image Placeholder</p>
                <p className="text-xs mt-2 opacity-50">
                  Replace with: /assets/images/home_card_default.jpg
                </p>
              </div>
              {/* Uncomment when image is available:
              <Image
                src="/assets/images/home_card_default.jpg"
                alt="Payment solution interface"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
              />
              */}
            </div>

            {/* Floating Cards */}
            {FLOATING_CARDS.map((card) => (
              <FloatingCard
                key={card.id}
                card={card}
                className="hidden md:block"
              />
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Video Modal */}
      <VideoModal
        isOpen={isOpen}
        onClose={closeModal}
        title={HERO_CONTENT.video.title}
        src={HERO_CONTENT.video.src}
        poster={HERO_CONTENT.video.poster}
        provider={HERO_CONTENT.video.provider}
        resetOnClose={true}
      />
    </Section>
  );
}
