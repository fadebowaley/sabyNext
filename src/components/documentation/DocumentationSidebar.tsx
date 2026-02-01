'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface NavItem {
  title: string;
  href: string;
  children?: NavItem[];
}

const DOCS_NAVIGATION: NavItem[] = [
  {
    title: 'Home',
    href: '/documentation',
  },
  {
    title: 'Getting Started',
    href: '/documentation#getting-started',
    children: [
      { title: 'Introduction', href: '/documentation#introduction' },
      { title: 'Quick Start', href: '/documentation#quick-start' },
      { title: 'Authentication', href: '/documentation#authentication' },
    ],
  },
  {
    title: 'API Reference',
    href: '/documentation/api',
    children: [
      { title: 'Endpoints', href: '/documentation/api#endpoints' },
      { title: 'Request/Response', href: '/documentation/api#request-response' },
      { title: 'Error Codes', href: '/documentation/api#error-codes' },
    ],
  },
  {
    title: 'SDKs',
    href: '/documentation/sdks',
    children: [
      { title: 'JavaScript', href: '/documentation/sdks#javascript' },
      { title: 'Python', href: '/documentation/sdks#python' },
      { title: 'PHP', href: '/documentation/sdks#php' },
    ],
  },
  {
    title: 'Guides',
    href: '/documentation/guides',
    children: [
      { title: 'Integration Guide', href: '/documentation/guides#integration' },
      { title: 'Best Practices', href: '/documentation/guides#best-practices' },
    ],
  },
  {
    title: 'FAQ',
    href: '/documentation/faq',
  },
];

interface DocumentationSidebarProps {
  currentPath?: string;
}

export default function DocumentationSidebar({ currentPath = '/documentation' }: DocumentationSidebarProps) {
  const [openSections, setOpenSections] = useState<string[]>(['Getting Started']);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  // Determine active item based on current path
  const isActive = (href: string) => {
    if (href === '/documentation' && currentPath === '/documentation') return true;
    return currentPath.startsWith(href) && href !== '/documentation';
  };

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-20 left-4 z-40 p-2 bg-white border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary shadow-lg"
        aria-label="Toggle documentation menu"
      >
        <svg
          className="w-6 h-6"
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
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-16 lg:top-16 left-0 z-30
          w-64 flex-shrink-0
          h-[calc(100vh-4rem)] lg:h-auto
          bg-gradient-to-b from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50 border-r border-gray-200 dark:border-gray-800
          overflow-y-auto
          transform transition-transform duration-300
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <nav className="p-4 space-y-2">
          {DOCS_NAVIGATION.map((item, index) => (
            <div key={index}>
              {item.children ? (
                <>
                  <button
                    onClick={() => toggleSection(item.title)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-body-sm font-medium text-[#0b1a2b] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                      isActive(item.href) ? 'bg-gray-50 dark:bg-gray-800' : ''
                    }`}
                  >
                    <span>{item.title}</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        openSections.includes(item.title) ? 'rotate-90' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                  {openSections.includes(item.title) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="ml-4 space-y-1 mt-1"
                    >
                      {item.children.map((child, childIndex) => (
                        <Link
                          key={childIndex}
                          href={child.href}
                          className={`relative block px-3 py-2 text-body-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                            isActive(child.href) ? 'bg-gray-50 dark:bg-gray-800 text-primary font-medium' : ''
                          }`}
                        >
                          {isActive(child.href) && (
                            <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r"></span>
                          )}
                          {child.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`relative block px-3 py-2 text-body-sm font-medium text-[#0b1a2b] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                    isActive(item.href) ? 'bg-gray-50 dark:bg-gray-800' : ''
                  }`}
                >
                  {isActive(item.href) && (
                    <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r"></span>
                  )}
                  {item.title}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-20"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}
