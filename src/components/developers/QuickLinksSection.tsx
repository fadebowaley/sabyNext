'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { DEVELOPER_QUICK_LINKS } from './developersHero.constants';

export default function QuickLinksSection() {
  const transitionEasing = [0.22, 1, 0.36, 1];

  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: transitionEasing }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-2 h-10 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
            <h2 className="title-russo-h2 text-h2 max-lg:text-h3 text-[#0b1a2b] font-bold">Quick Links</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-primary/20 to-transparent max-w-md"></div>
          </div>
          <p className="text-body-lg text-gray-600 max-w-2xl mx-auto">
            Get started quickly with our developer resources
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEVELOPER_QUICK_LINKS.map((link, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: transitionEasing }}
            >
              <Link
                href={link.href}
                className="group relative block p-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl border-2 border-gray-200 hover:border-primary hover:shadow-xl transition-all duration-300 h-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 overflow-hidden"
              >
                {/* Decorative gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-1 h-6 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                    <h3 className="title-russo-h3 text-h4 text-[#0b1a2b] font-bold">{link.title}</h3>
                  </div>
                  <p className="text-body-sm text-gray-600 leading-relaxed">{link.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
