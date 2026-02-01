'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MODULE_PIPELINE_STEPPER, MODULE_PIPELINE_STEPS } from './modulePipelineStepper.constants';
import { CheckCircle2, Upload, FileText } from 'lucide-react';

export default function ModulePipelineStepper() {
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const renderStepCard = (step: typeof MODULE_PIPELINE_STEPS[0]) => {
    switch (step.uiCard.type) {
      case 'template':
        return <TemplateCard data={step.uiCard.data} />;
      case 'module-list':
        return <ModuleListCard data={step.uiCard.data} />;
      case 'pipeline':
        return <PipelineCard data={step.uiCard.data} />;
      default:
        return null;
    }
  };

  return (
    <section className="w-full bg-white py-10 md:py-12 lg:py-16">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-10 md:space-y-12"
        >
          {/* Section Header */}
          <motion.div variants={fadeUpVariants()} className="text-center space-y-3">
            <h2 className="title-russo-h2 text-h2 max-lg:text-[32px] font-bold text-gray-900 leading-tight">
              {MODULE_PIPELINE_STEPPER.title}
            </h2>
            <p className="text-body max-lg:text-body-sm text-gray-700 max-w-2xl mx-auto leading-relaxed">
              {MODULE_PIPELINE_STEPPER.subtitle}
            </p>
          </motion.div>

          {/* Steps */}
          <div className="relative">
            {/* Vertical Connector Line - Centered */}
            <div className="absolute left-1/2 -translate-x-1/2 top-10 bottom-0 w-0.5 bg-green-500 hidden lg:block" />

            <div className="space-y-8 md:space-y-10">
              {MODULE_PIPELINE_STEPS.map((step, index) => (
                <motion.div
                  key={step.id}
                  variants={fadeUpVariants(0.1 * index)}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start relative"
                >
                  {/* Left: Description */}
                  <div className="space-y-3 lg:pr-8">
                    <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-body-sm text-gray-700 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Center: Step Number Circle (Absolute positioned) */}
                  <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 z-10">
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-body-sm flex-shrink-0 border-4 border-white shadow-md">
                      {step.id}
                    </div>
                  </div>

                  {/* Mobile: Step Number Circle (Visible) */}
                  <div className="lg:hidden flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-body-sm flex-shrink-0 border-4 border-white shadow-md">
                      {step.id}
                    </div>
                    <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] font-bold text-gray-900">
                      {step.title}
                    </h3>
                  </div>

                  {/* Right: UI Card */}
                  <div className="lg:pl-8 max-h-[200px] overflow-hidden">{renderStepCard(step)}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Template Card Component
function TemplateCard({ data }: { data: any }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-2 scale-75 origin-top-left">
      <h4 className="title-russo-h4 text-body-sm font-bold text-gray-900 mb-1.5">Create Template</h4>
      <div className="space-y-1.5 mb-1.5">
        {data.fields.map((field: any, index: number) => (
          <div key={index}>
            <label className="block text-meta text-gray-600 mb-0.5">{field.label}</label>
            <input
              type="text"
              placeholder={field.placeholder}
              className="w-full px-2 py-1 border border-gray-300 rounded-lg text-body-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              readOnly
            />
          </div>
        ))}
      </div>
      {/* Module Preview */}
      <div className="bg-gray-50 rounded-lg p-1.5 border border-gray-200">
        <div className="flex justify-end">
          <div className="bg-blue-500 text-white rounded-lg px-2 py-1 max-w-[80%]">
            <p className="text-body-sm leading-tight line-clamp-2">{data.previewMessage}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Module List Card Component
function ModuleListCard({ data }: { data: any }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-2 scale-75 origin-top-left">
      <h4 className="title-russo-h4 text-body-sm font-bold text-gray-900 mb-1.5">Module list name</h4>
      <div className="space-y-1.5 mb-1.5">
        {data.fields.map((field: any, index: number) => (
          <div key={index}>
            <label className="block text-meta text-gray-600 mb-0.5">{field.label}</label>
            <input
              type="text"
              placeholder={field.placeholder}
              className="w-full px-2 py-1 border border-gray-300 rounded-lg text-body-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
              readOnly
            />
          </div>
        ))}
      </div>
      <div className="mb-1.5">
        <label className="block text-meta text-gray-600 mb-0.5">{data.uploadLabel}</label>
        <p className="text-meta text-gray-500 mb-0.5">{data.uploadFormat}</p>
        <a href="#" className="text-pink-500 hover:text-pink-600 text-body-sm underline">
          {data.downloadLink}
        </a>
      </div>
      {/* Upload Area */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-2 text-center bg-gray-50">
        <Upload className="w-4 h-4 text-gray-400 mx-auto mb-0.5" />
        <p className="text-body-sm text-gray-600">
          Click to upload or drag and drop .json template here
        </p>
      </div>
    </div>
  );
}

// Pipeline Card Component
function PipelineCard({ data }: { data: any }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-2 scale-75 origin-top-left">
      <div className="space-y-1.5 mb-1.5">
        <div className="flex justify-between items-center">
          <span className="text-body-sm text-gray-600">Estimated Cost</span>
          <span className="text-body-sm font-bold text-gray-900">{data.estimatedCost}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-body-sm text-gray-600">Total Modules</span>
          <span className="text-body-sm font-semibold text-gray-900">{data.totalModules}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-body-sm text-gray-600">Pages</span>
          <span className="text-body-sm font-semibold text-gray-900">{data.pages}</span>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-1.5 mb-1.5">
        <h5 className="title-russo-h5 text-body-sm font-bold text-gray-900 mb-0.5">Pipeline Configuration</h5>
        <p className="text-body-sm text-gray-700 leading-tight line-clamp-2">{data.pipelineMessage}</p>
      </div>
      <div className="flex justify-between items-center pt-1.5 border-t border-gray-200">
        <span className="text-body-sm text-gray-600">Processing Timing</span>
        <span className="text-body-sm font-semibold text-green-600 flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3" />
          {data.deliveryTiming}
        </span>
      </div>
    </div>
  );
}
