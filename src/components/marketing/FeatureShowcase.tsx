'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Feature, FEATURES, FEATURE_SHOWCASE_CONFIG } from '@/data/features';

interface FeatureShowcaseProps {
  features?: Feature[];
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
}

export default function FeatureShowcase({
  features = FEATURES,
  eyebrow = FEATURE_SHOWCASE_CONFIG.eyebrow,
  headline = FEATURE_SHOWCASE_CONFIG.headline,
  subheadline = FEATURE_SHOWCASE_CONFIG.subheadline,
}: FeatureShowcaseProps) {
  const [activeFeatureId, setActiveFeatureId] = useState<string>(features[0]?.id || '');
  const [loadedMedia, setLoadedMedia] = useState<Set<string>>(new Set([features[0]?.id || '']));
  const prefersReducedMotion = useReducedMotion();
  const tabContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  const activeFeature = features.find((f) => f.id === activeFeatureId) || features[0];

  // Scroll active tab into view on mobile
  useEffect(() => {
    if (activeTabRef.current && tabContainerRef.current) {
      const container = tabContainerRef.current;
      const tab = activeTabRef.current;
      const containerRect = container.getBoundingClientRect();
      const tabRect = tab.getBoundingClientRect();

      if (tabRect.left < containerRect.left || tabRect.right > containerRect.right) {
        tab.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        });
      }
    }
  }, [activeFeatureId]);

  // Lazy load media when feature becomes active
  useEffect(() => {
    if (activeFeatureId && !loadedMedia.has(activeFeatureId)) {
      setLoadedMedia((prev) => {
        const newSet = new Set(prev);
        newSet.add(activeFeatureId);
        return newSet;
      });
    }
  }, [activeFeatureId, loadedMedia]);

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const currentIndex = features.findIndex((f) => f.id === activeFeatureId);
      let newIndex = currentIndex;

      if (e.key === 'ArrowLeft' && currentIndex > 0) {
        newIndex = currentIndex - 1;
        e.preventDefault();
      } else if (e.key === 'ArrowRight' && currentIndex < features.length - 1) {
        newIndex = currentIndex + 1;
        e.preventDefault();
      } else if (e.key === 'Home') {
        newIndex = 0;
        e.preventDefault();
      } else if (e.key === 'End') {
        newIndex = features.length - 1;
        e.preventDefault();
      }

      if (newIndex !== currentIndex) {
        setActiveFeatureId(features[newIndex].id);
      }
    },
    [activeFeatureId, features]
  );

  const handleTabClick = (featureId: string) => {
    setActiveFeatureId(featureId);
  };

  const handlePrev = () => {
    const currentIndex = features.findIndex((f) => f.id === activeFeatureId);
    if (currentIndex > 0) {
      setActiveFeatureId(features[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    const currentIndex = features.findIndex((f) => f.id === activeFeatureId);
    if (currentIndex < features.length - 1) {
      setActiveFeatureId(features[currentIndex + 1].id);
    }
  };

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

  const contentVariants = {
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : -20,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const mediaVariants = {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.95,
      transition: {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20" onKeyDown={handleKeyDown}>
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8 lg:space-y-12"
        >
          {/* Header */}
          <div className="text-center">
            <motion.p
              variants={fadeUpVariants()}
              className="text-[11px] md:text-[12px] lg:text-[13px] text-gray-600 uppercase tracking-wide font-medium mb-2"
            >
              {eyebrow}
            </motion.p>
            <motion.h2
              variants={fadeUpVariants(0.1)}
              className="title-russo-h2 text-gray-900 mb-3"
            >
              {headline}
            </motion.h2>
            {subheadline && (
              <motion.p
                variants={fadeUpVariants(0.2)}
                className="text-[14px] md:text-[16px] lg:text-[18px] text-gray-600 max-w-2xl mx-auto leading-relaxed"
              >
                {subheadline}
              </motion.p>
            )}
          </div>

          {/* Tab Navigation */}
          <motion.div variants={fadeUpVariants(0.3)} className="relative">
            <div
              ref={tabContainerRef}
              className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4"
              role="tablist"
              aria-label="Feature navigation"
            >
              {features.map((feature, index) => {
                const isActive = feature.id === activeFeatureId;
                return (
                  <button
                    key={feature.id}
                    ref={isActive ? activeTabRef : null}
                    onClick={() => handleTabClick(feature.id)}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`feature-panel-${feature.id}`}
                    id={`feature-tab-${feature.id}`}
                    className={`
                      flex-shrink-0 px-4 md:px-6 py-2.5 md:py-3 rounded-lg font-medium text-[13px] md:text-[14px] transition-all duration-300
                      relative group
                      ${
                        isActive
                          ? 'text-gray-900 bg-gray-100'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                    `}
                  >
                    <span className="relative z-10">{feature.title}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gray-100 rounded-lg"
                        transition={{
                          type: 'spring',
                          stiffness: 500,
                          damping: 30,
                        }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Feature Content Panel */}
          <motion.div variants={fadeUpVariants(0.4)} className="relative">
            <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 lg:gap-10 items-start">
              {/* Media Panel */}
              <div className="relative w-full aspect-video lg:aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                <AnimatePresence mode="wait">
                  {loadedMedia.has(activeFeature.id) && (
                    <motion.div
                      key={activeFeature.id}
                      variants={mediaVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      className="absolute inset-0"
                    >
                      {activeFeature.media.type === 'image' ? (
                        <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                          <div className="text-center px-4">
                            <div className="text-[14px] md:text-[16px] text-gray-500 font-medium mb-1">
                              {activeFeature.media.alt}
                            </div>
                            <div className="text-[11px] md:text-[12px] text-gray-400">
                              {activeFeature.media.src}
                            </div>
                          </div>
                          {/* Placeholder for actual image - replace with Image component when images are available */}
                          {/* <Image
                            src={activeFeature.media.src}
                            alt={activeFeature.media.alt}
                            fill
                            className="object-cover"
                            priority={activeFeature.id === features[0]?.id}
                          /> */}
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white">
                          <p className="text-sm">Video/Lottie media placeholder</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Details Panel */}
              <div className="space-y-4 md:space-y-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    role="tabpanel"
                    id={`feature-panel-${activeFeature.id}`}
                    aria-labelledby={`feature-tab-${activeFeature.id}`}
                    className="space-y-4 md:space-y-5"
                  >
                    {/* Tag */}
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full text-[11px] md:text-[12px] font-medium bg-blue-100 text-blue-700">
                        {activeFeature.tag}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="title-russo-h3 text-gray-900">
                      {activeFeature.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[14px] md:text-[15px] lg:text-[16px] text-gray-700 leading-relaxed">
                      {activeFeature.description}
                    </p>

                    {/* Bullets */}
                    <ul className="space-y-2.5">
                      {activeFeature.bullets.map((bullet, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: index * 0.05,
                            duration: 0.3,
                          }}
                          className="flex items-start gap-2.5"
                        >
                          <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-green-500 mt-2" />
                          <span className="text-[13px] md:text-[14px] lg:text-[15px] text-gray-700 leading-relaxed">
                            {bullet}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA */}
                    {activeFeature.cta && (
                      <div className="pt-2">
                        <Link
                          href={activeFeature.cta.href}
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium text-[13px] md:text-[14px] rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                          {activeFeature.cta.text}
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Navigation Controls */}
          <motion.div
            variants={fadeUpVariants(0.5)}
            className="flex items-center justify-center gap-4"
          >
            <button
              onClick={handlePrev}
              disabled={features.findIndex((f) => f.id === activeFeatureId) === 0}
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label="Previous feature"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Progress Dots */}
            <div className="flex items-center gap-2" role="group" aria-label="Feature progress">
              {features.map((feature, index) => {
                const isActive = feature.id === activeFeatureId;
                const currentIndex = features.findIndex((f) => f.id === activeFeatureId);
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeatureId(feature.id)}
                    className={`
                      w-2 h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
                      ${isActive ? 'w-8 bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'}
                    `}
                    aria-label={`Go to feature ${index + 1}: ${feature.title}`}
                    aria-current={isActive ? 'step' : undefined}
                  />
                );
              })}
            </div>

            <button
              onClick={handleNext}
              disabled={
                features.findIndex((f) => f.id === activeFeatureId) === features.length - 1
              }
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              aria-label="Next feature"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
