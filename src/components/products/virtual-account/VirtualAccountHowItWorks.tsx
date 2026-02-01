'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { HOW_IT_WORKS_TABS, HowItWorksTabKey } from './howItWorks.constants';
import HowItWorksTabs from './HowItWorksTabs';
import HowItWorksSteps from './HowItWorksSteps';
import RecommendedForBanner from './RecommendedForBanner';
import PreviewPanel from './PreviewPanel';

export default function VirtualAccountHowItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<HowItWorksTabKey>('default');

  const activeTabData = HOW_IT_WORKS_TABS.find((tab) => tab.key === activeTab) || HOW_IT_WORKS_TABS[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const fadeUpVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-12"
        >
          {/* Tabs */}
          <motion.div variants={fadeUpVariants}>
            <HowItWorksTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              tabs={HOW_IT_WORKS_TABS.map((tab) => ({
                key: tab.key,
                label: tab.label,
              }))}
            />
          </motion.div>

          {/* Two-Column Body */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Preview Panel */}
            <motion.div variants={fadeUpVariants}>
              <PreviewPanel previewImages={activeTabData.previewImages} tabKey={activeTab} />
            </motion.div>

            {/* Right: Steps Content */}
            <motion.div variants={fadeUpVariants} className="flex flex-col">
              <HowItWorksSteps title={activeTabData.title} steps={activeTabData.steps} />

              {/* Recommended Banner */}
              <div className="mt-8">
                <RecommendedForBanner text={activeTabData.recommendedFor} />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
