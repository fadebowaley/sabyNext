'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  STOREFRONT_CAPABILITIES,
  QUICK_STOREFRONT_SETUP,
  SELL_EVERYWHERE,
  PRODUCT_VARIATION_OPTIONS,
} from './storefrontCapabilities.constants';
import { Package, Settings, Globe, X, Share2, Link as LinkIcon } from 'lucide-react';

export default function StorefrontCapabilitiesSection() {
  const prefersReducedMotion = useReducedMotion();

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

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'cube':
        return <Package className="w-4 h-4 text-green-600" />;
      case 'gears':
        return <Settings className="w-4 h-4 text-green-600" />;
      case 'globe':
        return <Globe className="w-4 h-4 text-green-600" />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-[#F7FAFB] py-4 md:py-6 lg:py-8">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-4 md:space-y-5 lg:space-y-6"
        >
          {/* Header Block */}
          <div className="text-center">
            <motion.p
              variants={fadeUpVariants()}
              className="text-[12px] md:text-[13px] text-gray-600 font-medium mb-1"
            >
              {STOREFRONT_CAPABILITIES.eyebrow}
            </motion.p>
            <motion.h2
              variants={fadeUpVariants(0.1)}
              className="title-russo-h2 text-[20px] md:text-[26px] lg:text-[32px] font-bold text-gray-900 leading-[1.15] mb-4 md:mb-5"
            >
              {STOREFRONT_CAPABILITIES.headline}
            </motion.h2>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
            {/* Card 1: Quick storefront setup */}
            <motion.div
              variants={fadeUpVariants(0.2)}
              className="bg-[#EAF3FB] rounded-lg p-3 lg:p-4"
            >
              <h3 className="title-russo-h3 text-[16px] md:text-[17px] lg:text-[18px] font-semibold text-gray-900 mb-1">
                {QUICK_STOREFRONT_SETUP.title}
              </h3>
              <p className="text-[13px] md:text-[14px] text-gray-700 leading-relaxed mb-3">
                {QUICK_STOREFRONT_SETUP.description}
              </p>

              {/* Add New Product Modal Mock */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-2.5">
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-gray-200">
                  <h4 className="title-russo-h4 text-[12px] md:text-[13px] font-semibold text-gray-900">
                    Add New Product
                  </h4>
                  <button
                    className="w-3.5 h-3.5 flex items-center justify-center text-gray-400 hover:text-gray-600"
                    aria-label="Close"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>

                <div className="space-y-1.5">
                  {QUICK_STOREFRONT_SETUP.productTypes.map((type) => (
                    <div
                      key={type.id}
                      className="flex items-start gap-1.5 p-1.5 bg-gray-50 rounded-lg border border-gray-200"
                    >
                      <div className="flex-shrink-0 mt-0.5">{getIcon(type.icon)}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] md:text-[13px] font-medium text-gray-900 mb-0.5">
                          {type.label}
                        </p>
                        <p className="text-[11px] md:text-[12px] text-gray-600 leading-relaxed mb-1">
                          {type.description}
                        </p>
                        <button className="text-[11px] md:text-[12px] text-green-600 font-medium hover:text-green-700 border border-green-600 rounded-lg px-2 py-0.5 transition-colors">
                          Choose
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card 2: Sell everywhere */}
            <motion.div
              variants={fadeUpVariants(0.3)}
              className="bg-[#FDECEF] rounded-lg p-3 lg:p-4 relative"
            >
              <h3 className="title-russo-h3 text-[16px] md:text-[17px] lg:text-[18px] font-semibold text-gray-900 mb-1">
                {SELL_EVERYWHERE.title}
              </h3>
              <p className="text-[13px] md:text-[14px] text-gray-700 leading-relaxed mb-3">
                {SELL_EVERYWHERE.description}
              </p>

              {/* Product Card with Overlays */}
              <div className="relative mb-1.5">
                {/* Shadow Base Layer */}
                <div
                  className="absolute inset-0 bg-[#0B3442] rounded-[22px]"
                  style={{
                    transform: 'translate(12px, 12px)',
                    zIndex: 0,
                  }}
                  aria-hidden="true"
                />
                {/* Product Image Card */}
                <div className="relative w-full aspect-square bg-white rounded-[22px] overflow-hidden border border-gray-200 z-10">
                  {/* Sneaker placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center p-3 bg-blue-50">
                    <div className="w-14 h-12 bg-white rounded-lg shadow-lg flex items-center justify-center relative">
                      <div className="absolute left-1.5 top-1/2 -translate-y-1/2 w-6 h-4 bg-black rounded-sm"></div>
                      <div className="absolute right-1.5 top-1.5 w-2.5 h-2.5 bg-red-500 rounded-full"></div>
                    </div>
                  </div>

                  {/* Social Share Overlay (Top) */}
                  <div className="absolute top-1.5 left-1.5 right-1.5 bg-white rounded-lg p-1.5 shadow-md border border-gray-200 z-20">
                    <div className="flex items-center gap-1 mb-1">
                      <Share2 className="w-2.5 h-2.5 text-gray-600" />
                      <span className="text-[9px] md:text-[10px] font-medium text-gray-900">
                        Share
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      {SELL_EVERYWHERE.socialPlatforms.map((platform, index) => (
                        <div
                          key={index}
                          className={`w-4 h-4 ${platform.color} rounded-full flex items-center justify-center`}
                          aria-label={platform.name}
                        >
                          <Share2 className="w-2 h-2 text-white" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Link Share Overlay (Bottom) */}
                  <div className="absolute bottom-1.5 left-1.5 right-1.5 bg-white rounded-lg p-1.5 shadow-md border border-gray-200 z-20">
                    <div className="flex items-center gap-1 mb-0.5">
                      <LinkIcon className="w-2.5 h-2.5 text-gray-600" />
                      <span className="text-[9px] md:text-[10px] font-medium text-gray-900">
                        {SELL_EVERYWHERE.shareLink.label}
                      </span>
                    </div>
                    <p className="text-[8px] md:text-[9px] text-gray-600 font-mono truncate">
                      {SELL_EVERYWHERE.shareLink.url}
                    </p>
                  </div>
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <p className="text-[13px] md:text-[14px] font-semibold text-gray-900 mb-0.5">
                    {SELL_EVERYWHERE.product.name}
                  </p>
                  <p className="text-[14px] md:text-[15px] font-bold text-gray-900 mb-0.5">
                    {SELL_EVERYWHERE.product.currentPrice}
                  </p>
                  <p className="text-[11px] md:text-[12px] text-gray-500 line-through">
                    {SELL_EVERYWHERE.product.oldPriceRange}
                  </p>
              </div>
            </motion.div>

            {/* Card 3: Product variation options */}
            <motion.div
              variants={fadeUpVariants(0.4)}
              className="bg-[#EEF7F5] rounded-lg p-3 lg:p-4 relative"
            >
              <h3 className="title-russo-h3 text-[16px] md:text-[17px] lg:text-[18px] font-semibold text-gray-900 mb-1">
                {PRODUCT_VARIATION_OPTIONS.title}
              </h3>
              <p className="text-[13px] md:text-[14px] text-gray-700 leading-relaxed mb-3">
                {PRODUCT_VARIATION_OPTIONS.description}
              </p>

              {/* Product Image with Variation Modal */}
              <div className="relative">
                {/* Shadow Base Layer */}
                <div
                  className="absolute inset-0 bg-[#0B3442] rounded-[22px]"
                  style={{
                    transform: 'translate(12px, 12px)',
                    zIndex: 0,
                  }}
                  aria-hidden="true"
                />
                {/* Lifestyle Image Card */}
                <div className="relative w-full aspect-square bg-white rounded-[22px] overflow-hidden border border-gray-200 z-10">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-pink-100">
                  <div className="absolute inset-0 flex items-center justify-center p-3">
                    <div className="w-16 h-24 bg-white rounded-lg shadow-lg flex items-center justify-center">
                      <div className="w-12 h-20 bg-orange-200 rounded"></div>
                      </div>
                    </div>
                  </div>

                  {/* Product Variation Modal Overlay */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-2.5 shadow-lg border border-gray-200 w-[85%] max-w-[160px] z-20">
                    <h4 className="title-russo-h4 text-[11px] md:text-[12px] font-semibold text-gray-900 mb-1.5">
                      Product Variation
                    </h4>

                    {/* Color Options */}
                    <div className="mb-2">
                      <label className="block text-[9px] md:text-[10px] text-gray-600 mb-1">
                        {PRODUCT_VARIATION_OPTIONS.variations.color.label}
                      </label>
                      <div className="flex items-center gap-1">
                        {PRODUCT_VARIATION_OPTIONS.variations.color.options.map((color, index) => (
                          <button
                            key={index}
                            className={`px-2 py-0.5 rounded-lg text-[9px] md:text-[10px] font-medium transition-colors ${
                              index === 0
                                ? 'bg-gray-900 text-white'
                                : index === 1
                                  ? 'bg-green-500 text-white'
                                  : 'bg-yellow-400 text-gray-900'
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size Options */}
                    <div>
                      <label className="block text-[9px] md:text-[10px] text-gray-600 mb-1">
                        {PRODUCT_VARIATION_OPTIONS.variations.size.label}
                      </label>
                      <div className="flex items-center gap-1">
                        {PRODUCT_VARIATION_OPTIONS.variations.size.options.map((size, index) => (
                          <button
                            key={index}
                            className={`px-2 py-0.5 rounded-lg text-[9px] md:text-[10px] font-medium transition-colors ${
                              index === 1
                                ? 'bg-gray-900 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
