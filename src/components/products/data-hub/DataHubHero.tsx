"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  DATA_HUB_HERO,
  DATA_HUB_MOCK,
  REPORT_MOCK,
  ACTIVITY_MOCK,
} from "./dataHubHero.constants";
import { ShoppingCart, Search, Filter, Printer } from "lucide-react";

export default function DataHubHero() {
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

  return (
    <section className="w-full bg-white py-8 md:py-10 lg:py-14">
      <div className="max-w-[1100px] mx-auto px-4 md:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          {/* Left Column: Text Content */}
          <div className="space-y-4 lg:space-y-5">
            {/* Category Pill */}
            <motion.div variants={fadeUpVariants()}>
              <span className="inline-block px-3 py-1 rounded-full border border-[#0B3442] bg-white text-[12px] md:text-[13px] font-medium text-[#0B3442] mb-4">
                {DATA_HUB_HERO.category}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={fadeUpVariants(0.1)}
              className="hero-title-saby mb-3">
              {DATA_HUB_HERO.headline}
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUpVariants(0.2)}
              className="text-body max-lg:text-body-sm text-gray-700 max-w-xl leading-relaxed">
              {DATA_HUB_HERO.description}
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={fadeUpVariants(0.3)}>
              <Link
                href={DATA_HUB_HERO.cta.href}
                className={`inline-block px-5 py-2.5 bg-primary hover:bg-primaryHover text-white text-[13px] md:text-[14px] font-semibold rounded-lg transition-all duration-200 hover:shadow-lg ${
                  !prefersReducedMotion ? "hover:-translate-y-0.5" : ""
                } focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2`}>
                {DATA_HUB_HERO.cta.text}
              </Link>
            </motion.div>
          </div>

          {/* Right Column: 2-Column Layout (70/30) */}
          <motion.div
            variants={fadeUpVariants(0.2)}
            className="w-full mt-6 lg:mt-0 grid grid-cols-1 lg:grid-cols-[70%_30%] gap-4 lg:gap-6">
            {/* Left Column (70%): Main Data Hub Card */}
            <div className="relative bg-white rounded-[18px] border border-gray-200 p-4 md:p-5 shadow-[8px_8px_0_0_rgba(11,52,66,1)] z-10">
              {/* Top Nav Row */}
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-gray-200">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-[#0B3442]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                      <path d="M8 12c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4-4-1.79-4-4z" />
                    </svg>
                  </div>
                  <span className="text-[12px] md:text-[13px] font-semibold text-gray-900">
                    {DATA_HUB_MOCK.hubName}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <select className="text-[11px] md:text-[12px] text-gray-700 bg-transparent border-none focus:outline-none cursor-pointer">
                    <option>{DATA_HUB_MOCK.currency}</option>
                  </select>
                  <div className="relative">
                    <ShoppingCart className="w-4 h-4 text-gray-700" />
                    <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-red-500 rounded-full flex items-center justify-center text-white text-[9px] font-bold">
                      {DATA_HUB_MOCK.submissionsCount}
                    </span>
                  </div>
                </div>
              </div>

              {/* Primary CTA Button */}
              <button className="w-full bg-primary hover:bg-primaryHover text-white text-[12px] md:text-[13px] font-semibold py-2 rounded-lg mb-3 transition-colors">
                Set Up Your Data Hub For Free
              </button>

              {/* Search Row */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search submissions..."
                    className="w-full pl-9 pr-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-[11px] md:text-[12px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
                    readOnly
                    aria-label="Search submissions"
                  />
                </div>
                <button
                  className="w-9 h-9 flex items-center justify-center bg-gray-100 border border-gray-200 rounded-lg hover:bg-gray-200 transition-colors"
                  aria-label="Filter">
                  <Filter className="w-3.5 h-3.5 text-gray-600" />
                </button>
              </div>

              {/* Submission Grid */}
              <div className="grid grid-cols-2 gap-2.5 mb-3">
                {DATA_HUB_MOCK.submissions.map((submission, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg overflow-hidden">
                    <div
                      className={`relative w-full aspect-square flex items-center justify-center ${
                        index === 0 ? "bg-blue-500" : "bg-blue-200"
                      }`}>
                      {index === 0 ? (
                        // Air Sneakers - white sneaker with blue background
                        <div className="w-full h-full bg-blue-500 flex items-center justify-center relative p-4">
                          <div className="w-20 h-16 bg-white rounded-lg shadow-md flex items-center justify-center relative">
                            <div className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-6 bg-black rounded-sm"></div>
                            <div className="absolute right-2 top-2 w-3 h-3 bg-red-500 rounded-full"></div>
                          </div>
                        </div>
                      ) : (
                        // Basket bag - light blue background
                        <div className="w-full h-full bg-blue-200 flex items-center justify-center relative p-3">
                          <div className="w-16 h-16 bg-amber-100 rounded-lg shadow-sm flex items-center justify-center">
                            <div className="w-12 h-12 bg-amber-50 rounded-full"></div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-[10px] md:text-[11px] text-gray-900 font-medium mb-1">
                        {submission.name}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] md:text-[12px] font-semibold text-gray-900">
                          {submission.price}
                        </span>
                        <button
                          className="w-5 h-5 flex items-center justify-center bg-primary hover:bg-primaryHover rounded text-white transition-colors"
                          aria-label={`View ${submission.name} submission`}>
                          <ShoppingCart className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="pt-2.5 border-t border-gray-200 text-center">
                <p className="text-[11px] md:text-[12px] font-semibold text-gray-900">
                  Data Hub
                </p>
                <p className="text-[9px] md:text-[10px] text-red-500">
                  by Saby
                </p>
              </div>
            </div>

            {/* Right Column (30%): Stacked Cards */}
            <div className="flex flex-col gap-4 lg:gap-5">
              {/* Report Card */}
              <div className="bg-white rounded-[18px] border border-gray-200 p-3.5 shadow-[8px_8px_0_0_rgba(11,52,66,1)] z-20">
                <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-gray-200">
                  <div>
                    <h3 className="text-[12px] md:text-[13px] font-bold text-gray-900">
                      {REPORT_MOCK.reportNumber}
                    </h3>
                    <p className="text-[10px] md:text-[11px] text-gray-600">
                      {REPORT_MOCK.submissionCount}
                    </p>
                  </div>
                  <button
                    className="flex items-center gap-1 text-[10px] md:text-[11px] text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="Print report">
                    <Printer className="w-3 h-3" />
                    <span>Print report</span>
                  </button>
                </div>
                <div className="space-y-2.5">
                  {REPORT_MOCK.items.map((item, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-2 ${
                        index < REPORT_MOCK.items.length - 1
                          ? "pb-2.5 border-b border-gray-100"
                          : ""
                      }`}>
                      <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {index === 0 ? (
                          <div className="w-6 h-6 bg-amber-300 rounded"></div>
                        ) : (
                          <div className="w-6 h-6 bg-pink-100 rounded"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] md:text-[11px] font-medium text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-[10px] md:text-[11px] text-gray-600">
                          {item.price}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Card */}
              <div className="bg-white rounded-[18px] border border-gray-200 p-3.5 shadow-[8px_8px_0_0_rgba(11,52,66,1)] z-20">
                <div className="mb-2.5 pb-2 border-b border-gray-200">
                  <p className="text-[10px] md:text-[11px] text-gray-600 mb-1">
                    Total Activity
                  </p>
                  <p className="text-[18px] md:text-[20px] font-bold text-gray-900">
                    {ACTIVITY_MOCK.totalActivity}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] md:text-[11px] text-gray-600 mb-2">
                    Top submission
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] md:text-[12px] font-medium text-gray-900">
                      {ACTIVITY_MOCK.topSubmission.name}
                    </p>
                    <div className="w-10 h-10 bg-yellow-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="w-7 h-7 bg-yellow-300 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
