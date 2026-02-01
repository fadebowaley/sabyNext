'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import LoginForm from './LoginForm';

interface SandboxHeroProps {
  images: {
    src: string;
    alt: string;
  }[];
  isSignup?: boolean;
  onToggleMode?: () => void;
}

export default function SandboxHero({ images, isSignup = false, onToggleMode }: SandboxHeroProps) {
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
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column: Login/Signup Form */}
          <div className="w-full">
            <LoginForm isSignup={isSignup} onToggleMode={onToggleMode} />
          </div>

          {/* Right Column: Image-Focused Layout */}
          <div className="w-full lg:min-h-[500px] flex items-center justify-center">
            <div className="relative w-full max-w-[600px] grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 h-full lg:h-[500px]">
              {/* Dominant Image - Left (60% width) */}
              <motion.div
                className="relative w-full h-full rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: transitionEasing }}
                whileHover={
                  !prefersReducedMotion
                    ? {
                        scale: 1.02,
                        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                        transition: { duration: 0.25, ease: 'easeOut' },
                      }
                    : {}
                }
                onMouseEnter={() => handleMouseEnter(0)}
                onMouseLeave={handleMouseLeave}
                onFocus={() => handleFocus(0)}
                onBlur={handleBlur}
                tabIndex={0}
                role="img"
                aria-label={images[0]?.alt || 'Sandbox development'}
              >
                <Image
                  src={images[0]?.src || '/placeholder.jpg'}
                  alt={images[0]?.alt || 'Sandbox development'}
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
                  transition={{ duration: 0.6, delay: 0.3, ease: transitionEasing }}
                  whileHover={
                    !prefersReducedMotion
                      ? {
                          scale: 1.02,
                          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                          transition: { duration: 0.25, ease: 'easeOut' },
                        }
                      : {}
                  }
                  onMouseEnter={() => handleMouseEnter(1)}
                  onMouseLeave={handleMouseLeave}
                  onFocus={() => handleFocus(1)}
                  onBlur={handleBlur}
                  tabIndex={0}
                  role="img"
                  aria-label={images[1]?.alt || 'Sandbox testing'}
                >
                  <Image
                    src={images[1]?.src || '/placeholder.jpg'}
                    alt={images[1]?.alt || 'Sandbox testing'}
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
                  transition={{ duration: 0.6, delay: 0.4, ease: transitionEasing }}
                  whileHover={
                    !prefersReducedMotion
                      ? {
                          scale: 1.02,
                          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                          transition: { duration: 0.25, ease: 'easeOut' },
                        }
                      : {}
                  }
                  onMouseEnter={() => handleMouseEnter(2)}
                  onMouseLeave={handleMouseLeave}
                  onFocus={() => handleFocus(2)}
                  onBlur={handleBlur}
                  tabIndex={0}
                  role="img"
                  aria-label={images[2]?.alt || 'Sandbox integration'}
                >
                  <Image
                    src={images[2]?.src || '/placeholder.jpg'}
                    alt={images[2]?.alt || 'Sandbox integration'}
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
