'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { SANDBOX_PROMO_CONTENT, SANDBOX_IMAGE } from './sandbox.constants';

export default function PromoPanel() {
  const transitionEasing = [0.22, 1, 0.36, 1];

  return (
    <div className="relative w-full lg:h-full h-auto bg-primary flex flex-col items-center justify-center lg:rounded-r-3xl overflow-hidden">
      {/* Promotional Image */}
      <div className="relative w-full h-32 lg:h-40 overflow-hidden">
        <Image
          src={SANDBOX_IMAGE.src}
          alt={SANDBOX_IMAGE.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 66vw"
          priority
        />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center items-center p-4 lg:p-6 max-w-2xl mx-auto">
        <div className="space-y-3 text-center">
          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: transitionEasing }}
            className="title-russo-on-dark title-russo-h2 text-h2 max-lg:text-h3 text-white leading-tight"
          >
            {SANDBOX_PROMO_CONTENT.headline}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: transitionEasing }}
            className="text-body text-white/90 leading-relaxed"
          >
            {SANDBOX_PROMO_CONTENT.description}
          </motion.p>

          {/* Features List */}
          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: transitionEasing }}
            className="space-y-2 flex flex-col items-center"
          >
            {SANDBOX_PROMO_CONTENT.features.map((feature, index) => (
              <li key={index} className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-white flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span className="text-body-sm text-white">{feature}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Social Media Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex gap-3 mt-6"
        >
          {SANDBOX_PROMO_CONTENT.socialLinks.map((social, index) => (
            <Link
              key={index}
              href={social.href}
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
              aria-label={social.name}
            >
              <span className="text-xs font-semibold">{social.icon}</span>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
