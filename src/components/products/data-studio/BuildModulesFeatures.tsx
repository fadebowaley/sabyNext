'use client';

import {
  BUILD_MODULES_SECTION,
  CREATE_MODULE_CARD,
  CREATE_FORM_CARD,
  ENJOY_AUTOMATION_CARD,
} from './buildModulesFeatures.constants';
import { CheckCircle2, Gift } from 'lucide-react';

export default function BuildModulesFeatures() {
  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20">
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        {/* Section Heading */}
        <h2 className="title-russo-h2 text-center font-bold text-gray-900 mb-12 md:mb-14 lg:mb-16 text-[26px] md:text-[34px] lg:text-[40px] leading-tight">
          {BUILD_MODULES_SECTION.title}
        </h2>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7 lg:gap-8">
          {/* Card 1: Create Module */}
          <div className="bg-gray-50 rounded-[20px] p-6 md:p-7">
            {/* Card Title */}
            <h3 className="title-russo-h3 text-[18px] md:text-[19px] lg:text-[20px] font-bold text-gray-900 mb-2">
              {CREATE_MODULE_CARD.title}
            </h3>

            {/* Card Description */}
            <p className="text-[14px] md:text-[15px] text-gray-700 leading-relaxed mb-5 md:mb-6">
              {CREATE_MODULE_CARD.description}
            </p>

            {/* Inner Mockup Card */}
            <div className="bg-white rounded-[16px] p-4 md:p-5 shadow-sm border border-gray-100">
              {/* Module Type Logos */}
              <div className="flex items-center gap-3 mb-4">
                {CREATE_MODULE_CARD.modules.map((module, index) => (
                  <div
                    key={index}
                    className={`w-10 h-10 ${module.color} rounded-full flex items-center justify-center text-white text-[11px] md:text-[12px] font-semibold`}
                  >
                    {module.name}
                  </div>
                ))}
              </div>

              {/* Success Card */}
              <div className="bg-white rounded-[12px] p-4 border border-gray-200 shadow-sm">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] md:text-[14px] text-gray-900 font-medium mb-1">
                      {CREATE_MODULE_CARD.successCard.status}
                    </p>
                    <p className="text-[18px] md:text-[20px] font-bold text-gray-900 mb-2">
                      {CREATE_MODULE_CARD.successCard.amount}
                    </p>
                    <p className="text-[12px] md:text-[13px] text-gray-600 leading-relaxed">
                      {CREATE_MODULE_CARD.successCard.cashbackNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Create Form */}
          <div className="bg-pink-50 rounded-[20px] p-6 md:p-7">
            {/* Card Title */}
            <h3 className="title-russo-h3 text-[18px] md:text-[19px] lg:text-[20px] font-bold text-gray-900 mb-2">
              {CREATE_FORM_CARD.title}
            </h3>

            {/* Card Description */}
            <p className="text-[14px] md:text-[15px] text-gray-700 leading-relaxed mb-5 md:mb-6">
              {CREATE_FORM_CARD.description}
            </p>

            {/* Inner Mockup Card */}
            <div className="bg-white rounded-[16px] p-4 md:p-5 shadow-sm border border-gray-100">
              {/* Form Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                  <span className="text-[13px] md:text-[14px] font-medium text-gray-900">
                    Create Form
                  </span>
                </div>
                <button
                  type="button"
                  className="w-5 h-5 flex items-center justify-center text-gray-400 hover:text-gray-600"
                  aria-label="Close"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Select Module Type */}
              <div className="mb-4">
                <label className="block text-[12px] md:text-[13px] text-gray-700 mb-2">
                  Select Module Type
                </label>
                <div className="flex items-center gap-2">
                  {CREATE_FORM_CARD.modules.map((module, index) => (
                    <div
                      key={index}
                      className={`${module.color} rounded-full px-3 py-1.5 ${
                        module.selected
                          ? 'ring-2 ring-green-600 ring-offset-1'
                          : ''
                      }`}
                    >
                      <span className="text-[11px] md:text-[12px] text-white font-medium">
                        {module.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Field Name Input */}
              <div className="mb-4">
                <label className="block text-[12px] md:text-[13px] text-gray-700 mb-2">
                  Add Field Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder={CREATE_FORM_CARD.fieldPlaceholder}
                  className="w-full px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-lg text-[12px] md:text-[13px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  readOnly
                  aria-label="Field name input"
                />
              </div>

              {/* Form Type Dropdown */}
              <div>
                <label className="block text-[12px] md:text-[13px] text-gray-700 mb-2">
                  Select Form Type <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder={CREATE_FORM_CARD.formTypePlaceholder}
                    className="w-full px-3 py-2.5 bg-gray-100 border border-gray-200 rounded-lg text-[12px] md:text-[13px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 pr-8"
                    readOnly
                    aria-label="Form type selection"
                  />
                  <svg
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Enjoy Automation */}
          <div className="bg-teal-50 rounded-[20px] p-6 md:p-7">
            {/* Card Title */}
            <h3 className="title-russo-h3 text-[18px] md:text-[19px] lg:text-[20px] font-bold text-gray-900 mb-2">
              {ENJOY_AUTOMATION_CARD.title}
            </h3>

            {/* Card Description */}
            <p className="text-[14px] md:text-[15px] text-gray-700 leading-relaxed mb-5 md:mb-6">
              {ENJOY_AUTOMATION_CARD.description}
            </p>

            {/* Inner Mockup Card */}
            <div className="bg-white rounded-[16px] p-4 md:p-5 shadow-sm border border-gray-100">
              {/* Transaction Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] md:text-[13px] text-gray-600">
                    Module Type
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <span className="text-[10px] font-bold text-blue-600">F</span>
                    </div>
                    <span className="text-[12px] md:text-[13px] font-medium text-gray-900">
                      {ENJOY_AUTOMATION_CARD.transaction.moduleType}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[12px] md:text-[13px] text-gray-600">
                    Module Name
                  </span>
                  <span className="text-[12px] md:text-[13px] font-medium text-gray-900">
                    {ENJOY_AUTOMATION_CARD.transaction.moduleName}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[12px] md:text-[13px] text-gray-600">
                    Form Type
                  </span>
                  <span className="text-[12px] md:text-[13px] font-medium text-gray-900">
                    {ENJOY_AUTOMATION_CARD.transaction.formType}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[12px] md:text-[13px] text-gray-600">Amount</span>
                  <span className="text-[12px] md:text-[13px] font-medium text-gray-900">
                    {ENJOY_AUTOMATION_CARD.transaction.amount}
                  </span>
                </div>
              </div>

              {/* Automation Banner */}
              <div className="bg-green-100 rounded-lg p-3 flex items-center gap-2">
                <Gift className="w-4 h-4 text-green-600 flex-shrink-0" />
                <p className="text-[12px] md:text-[13px] text-green-700 font-medium">
                  {ENJOY_AUTOMATION_CARD.automationMessage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
