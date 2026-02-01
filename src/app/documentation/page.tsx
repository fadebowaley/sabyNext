'use client';

import { usePathname } from 'next/navigation';
import { ThemeProvider } from '@/contexts/ThemeContext';
import Footer from '@/components/footer/Footer';
import DocumentationHeader from '@/components/documentation/DocumentationHeader';
import DocumentationSidebar from '@/components/documentation/DocumentationSidebar';
import DocumentationContent from '@/components/documentation/DocumentationContent';

function DocumentationContentWrapper() {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      {/* Custom Documentation Header */}
      <DocumentationHeader />
      
      {/* Documentation Layout */}
      <div className="flex">
        {/* Sidebar */}
        <DocumentationSidebar currentPath={pathname} />

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 px-4 md:px-6 lg:px-8 py-8 lg:py-12 bg-white dark:bg-gray-900 transition-colors duration-200">
          <div className="max-w-4xl">
            <DocumentationContent />
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default function DocumentationPage() {
  return (
    <ThemeProvider>
      <DocumentationContentWrapper />
    </ThemeProvider>
  );
}
