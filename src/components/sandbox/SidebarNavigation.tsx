'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function SidebarNavigation() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-16 lg:w-20 bg-white border-r border-gray-200 z-30 flex flex-col items-center py-4 lg:py-6">
      {/* Logo/Icon */}
      <Link
        href="/"
        className="mb-6 lg:mb-8 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
      >
        <div className="w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center">
          <Image
            src="/assets/logos/logo.svg"
            alt="Saby Logo"
            width={48}
            height={48}
            className="w-full h-full object-contain"
            priority
          />
        </div>
      </Link>

      {/* Navigation Links */}
      <nav className="flex-1 flex flex-col gap-3 lg:gap-4">
        <Link
          href="/sandbox?mode=signup"
          className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary group"
        >
          <svg
            className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 group-hover:text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
          <span className="text-[10px] lg:text-xs text-gray-600 group-hover:text-primary">Sign up</span>
        </Link>

        <Link
          href="/sandbox"
          className="flex flex-col items-center gap-1 p-2 rounded-lg bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary group"
        >
          <svg
            className="w-5 h-5 lg:w-6 lg:h-6 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
          <span className="text-[10px] lg:text-xs text-primary font-medium">Login</span>
        </Link>
      </nav>

      {/* Back Button */}
      <Link
        href="/"
        className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary group"
      >
        <svg
          className="w-5 h-5 lg:w-6 lg:h-6 text-gray-600 group-hover:text-primary"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        <span className="text-[10px] lg:text-xs text-gray-600 group-hover:text-primary">Back</span>
      </Link>
    </aside>
  );
}
