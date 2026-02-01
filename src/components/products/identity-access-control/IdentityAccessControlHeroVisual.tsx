'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ACCESS_CONTROL_UI,
  CODE_SNIPPET,
  ORGANIZATION_STRUCTURE,
  ORGANIZATION_CODE_SNIPPET,
  PERMISSION_UI,
  PERMISSION_CODE_SNIPPET,
} from './identityAccessControlHero.constants';

interface VisualSlide {
  id: string;
  component: React.ReactNode;
}

export default function IdentityAccessControlHeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides every 4 seconds
  useEffect(() => {
    if (prefersReducedMotion) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const cardVariants = {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.98,
      y: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const codeOverlayVariants = {
    hidden: {
      opacity: 0,
      x: prefersReducedMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: 0.3,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  // Slide 1: User Management Form
  const UserManagementSlide = () => (
    <div className="relative w-full">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="relative bg-white rounded-2xl shadow-xl p-6 md:p-8"
        style={{
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-body-sm">S</span>
            </div>
            <div>
              <div className="text-gray-900 font-bold text-body-sm">saby</div>
              <div className="text-gray-500 text-meta">By Saby</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-700 text-body-sm">{ACCESS_CONTROL_UI.user.email}</div>
            <div className="text-green-600 font-semibold text-body-sm">
              {ACCESS_CONTROL_UI.user.role}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 mb-6 border-b border-gray-200">
          {ACCESS_CONTROL_UI.tabs.map((tab) => (
            <button
              key={tab}
              className={`pb-3 text-body-sm font-medium transition-colors ${
                tab === ACCESS_CONTROL_UI.activeTab
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-gray-600 text-meta mb-2 uppercase">
              {ACCESS_CONTROL_UI.form.userName.label}
            </label>
            <input
              type="text"
              placeholder={ACCESS_CONTROL_UI.form.userName.placeholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-body-sm"
              readOnly
            />
          </div>
          <div>
            <label className="block text-gray-600 text-meta mb-2 uppercase">
              {ACCESS_CONTROL_UI.form.userRole.label}
            </label>
            <input
              type="text"
              placeholder={ACCESS_CONTROL_UI.form.userRole.placeholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-body-sm"
              readOnly
            />
          </div>
        </div>
        <button
          className="w-full bg-gray-200 text-gray-700 font-medium py-3 px-6 rounded-lg text-body-sm"
          disabled
        >
          {ACCESS_CONTROL_UI.createButton.text}
        </button>
      </motion.div>
      <motion.div
        variants={codeOverlayVariants}
        initial="hidden"
        animate="visible"
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-gray-900 rounded-lg shadow-2xl p-4 md:p-5 w-full max-w-sm z-10"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
        <div className="space-y-3">
          <pre className="text-body-sm font-mono text-green-400">
            <code>
              {CODE_SNIPPET.lines.map((line, index) => (
                <div key={index} className={line === '' ? 'h-2' : ''}>
                  {line}
                </div>
              ))}
            </code>
          </pre>
          <div className="pt-3 border-t border-gray-700">
            <div className="text-meta text-gray-400 mb-2">{CODE_SNIPPET.console.title}</div>
            <pre className="text-body-sm font-mono text-gray-300">
              <code>
                {CODE_SNIPPET.console.lines.map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </motion.div>
    </div>
  );

  // Slide 2: Organization Structure
  const OrganizationSlide = () => (
    <div className="relative w-full">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="relative bg-gray-50 rounded-2xl shadow-xl p-4 md:p-6 overflow-hidden"
        style={{
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Organization Header */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-meta">S</span>
            </div>
            <div className="text-gray-900 font-bold text-body-sm">{ORGANIZATION_STRUCTURE.orgName}</div>
          </div>
        </div>

        {/* Department Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {ORGANIZATION_STRUCTURE.departments.map((dept, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-3 shadow-sm border border-gray-100"
            >
              <div className="w-full h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded mb-2 flex items-center justify-center">
                <span className="text-gray-600 text-meta">{dept.name}</span>
              </div>
              <div className="text-gray-900 font-semibold text-body-sm mb-1 truncate">
                {dept.name}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700 font-medium text-body-sm">{dept.users} users</span>
                <button className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center">
                  <span className="text-gray-600 text-xs">+</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Roles Sidebar (simplified) */}
        <div className="text-meta text-gray-500 text-center">
          {ORGANIZATION_STRUCTURE.roles.length} roles • {ORGANIZATION_STRUCTURE.accessLevel}
        </div>
      </motion.div>
      <motion.div
        variants={codeOverlayVariants}
        initial="hidden"
        animate="visible"
        className="absolute bottom-4 right-4 bg-gray-900 rounded-lg shadow-2xl p-4 w-full max-w-sm z-10"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
        <div className="space-y-3">
          <pre className="text-body-sm font-mono text-green-400">
            <code>
              {ORGANIZATION_CODE_SNIPPET.lines.map((line, index) => (
                <div key={index} className={line === '' ? 'h-2' : ''}>
                  {line}
                </div>
              ))}
            </code>
          </pre>
          <div className="pt-3 border-t border-gray-700">
            <div className="text-meta text-gray-400 mb-2">{ORGANIZATION_CODE_SNIPPET.console.title}</div>
            <pre className="text-body-sm font-mono text-gray-300">
              <code>
                {ORGANIZATION_CODE_SNIPPET.console.lines.map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </motion.div>
    </div>
  );

  // Slide 3: Permission Management
  const PermissionSlide = () => (
    <div className="relative w-full">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="relative bg-white rounded-2xl shadow-xl p-6 md:p-8"
        style={{
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-body-sm">S</span>
            </div>
            <div>
              <div className="text-gray-900 font-bold text-body-sm">saby</div>
              <div className="text-gray-500 text-meta">By Saby</div>
            </div>
          </div>
        </div>

        <div className="text-center mb-6">
          <h3 className="title-russo-h3 text-h3 max-lg:text-[22px] font-bold text-gray-900 mb-2">
            {PERMISSION_UI.title}
          </h3>
          <div className="text-3xl font-bold text-gray-900 mb-2">{PERMISSION_UI.role}</div>
          <p className="text-body-sm text-gray-600 mb-1">{PERMISSION_UI.description}</p>
        </div>

        <div className="space-y-3 mb-6">
          {PERMISSION_UI.shareOptions.map((option, index) => (
            <button
              key={index}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-body-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors"
            >
              {option}
            </button>
          ))}
        </div>

        <button className="w-full bg-primary hover:bg-primaryHover text-white font-medium py-3 px-6 rounded-lg text-body-sm transition-colors">
          Save Permissions
        </button>
      </motion.div>
      <motion.div
        variants={codeOverlayVariants}
        initial="hidden"
        animate="visible"
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 md:translate-x-8 bg-gray-900 rounded-lg shadow-2xl p-4 md:p-5 w-full max-w-sm z-10"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
        </div>
        <div className="space-y-3">
          <pre className="text-body-sm font-mono text-green-400">
            <code>
              {PERMISSION_CODE_SNIPPET.lines.map((line, index) => (
                <div key={index} className={line === '' ? 'h-2' : ''}>
                  {line}
                </div>
              ))}
            </code>
          </pre>
          <div className="pt-3 border-t border-gray-700">
            <div className="text-meta text-gray-400 mb-2">
              {PERMISSION_CODE_SNIPPET.console.title}
            </div>
            <pre className="text-body-sm font-mono text-gray-300">
              <code>
                {PERMISSION_CODE_SNIPPET.console.lines.map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </motion.div>
    </div>
  );

  const slides = [
    { id: 'user-management', component: <UserManagementSlide /> },
    { id: 'organization', component: <OrganizationSlide /> },
    { id: 'permission', component: <PermissionSlide /> },
  ];

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full">
      {/* Slider Container */}
      <div className="relative overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait" custom={1}>
          <motion.div
            key={currentSlide}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: 'spring', stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="w-full"
          >
            {slides[currentSlide].component}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Dots/Indicators */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === index
                ? 'w-8 h-2 bg-primary'
                : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
