'use client';

import { motion } from 'framer-motion';

interface PreviewPanelProps {
  previewImages: { src: string; className: string }[];
  className?: string;
  tabKey?: string;
}

export default function PreviewPanel({ previewImages, className = '', tabKey = '' }: PreviewPanelProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Pink Background Panel */}
      <div className="relative bg-pink-50 rounded-2xl p-8 md:p-12 overflow-hidden">
        {/* Decorative Corner Squares */}
        <div className="absolute top-4 right-4 w-16 h-16 opacity-10">
          <div className="grid grid-cols-2 gap-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-full h-full bg-pink-400 rounded-sm" />
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 left-4 w-12 h-12 opacity-10">
          <div className="grid grid-cols-2 gap-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-full h-full bg-pink-400 rounded-sm" />
            ))}
          </div>
        </div>

        {/* Overlapping Cards */}
        <div className="relative h-80 md:h-96 flex items-center justify-center">
          {/* Larger QR/Poster Card (Behind) */}
          <motion.div
            key={`poster-${tabKey}`}
            initial={{ opacity: 0, scale: 0.95, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.4 }}
            className="absolute w-64 h-80 md:w-80 md:h-96 bg-white rounded-xl border border-gray-200 shadow-xl z-0 -right-8 top-8"
          >
            <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-300 rounded-lg mx-auto mb-3 flex items-center justify-center">
                  <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-500 font-medium">QR/Poster Card</p>
              </div>
            </div>
          </motion.div>

          {/* Smaller Virtual Account Card (Front) */}
          <motion.div
            key={`va-card-${tabKey}`}
            initial={{ opacity: 0, scale: 0.95, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 0.4 }}
            className="absolute w-48 h-32 md:w-56 md:h-40 bg-white rounded-xl border border-gray-200 shadow-lg z-10 left-8 top-1/2 -translate-y-1/2"
          >
            <div className="w-full h-full bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center p-4">
              <div className="text-center w-full">
                <div className="w-12 h-12 bg-teal-200 rounded-lg mx-auto mb-2 flex items-center justify-center">
                  <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-700 font-semibold">Virtual Account</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
