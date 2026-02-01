'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GettingStartedSection from './GettingStartedSection';

interface DocumentationContentProps {
  title?: string;
  content?: string;
}

export default function DocumentationContent({ 
  title = 'Introduction',
  content 
}: DocumentationContentProps) {
  const [tableOfContents, setTableOfContents] = useState<Array<{ id: string; text: string; level: number }>>([]);
  const [isTocOpen, setIsTocOpen] = useState(true);

  useEffect(() => {
    // Auto-generate table of contents from headings
    const headings = document.querySelectorAll('h2, h3');
    const toc: Array<{ id: string; text: string; level: number }> = [];
    
    headings.forEach((heading, index) => {
      const id = `heading-${index}`;
      heading.id = id;
      toc.push({
        id,
        text: heading.textContent || '',
        level: heading.tagName === 'H2' ? 2 : 3,
      });
    });
    
    setTableOfContents(toc);
  }, [content]);

  const defaultContent = `
# ${title}

Welcome to the Saby API Documentation. This guide will help you integrate Saby into your applications.

## Quick Start

Get started with our API in minutes:

\`\`\`javascript
// Example API call
const response = await fetch('https://api.saby.ai/v1/endpoint', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    // Your request data
  }),
});
\`\`\`

## Authentication

All API requests require authentication using an API key. Include your API key in the Authorization header:

\`\`\`bash
curl -H "Authorization: Bearer YOUR_API_KEY" \\
     https://api.saby.ai/v1/endpoint
\`\`\`

## API Endpoints

Our RESTful API provides endpoints for:

- **Payments**: Process transactions
- **Data**: Access and manage data
- **Reports**: Generate insights
- **Integrations**: Connect with third-party services

## Rate Limits

API requests are rate-limited to ensure fair usage:
- **Free tier**: 100 requests/hour
- **Pro tier**: 1,000 requests/hour
- **Enterprise**: Custom limits

## Error Handling

The API uses standard HTTP status codes:

- \`200\` - Success
- \`400\` - Bad Request
- \`401\` - Unauthorized
- \`404\` - Not Found
- \`500\` - Server Error

## Support

Need help? Contact our developer support team or visit our FAQ section.
  `;

  return (
    <div className="flex-1 min-w-0">
      {/* Main Content */}
      <div className="documentation-content">
        <article className="space-y-6 text-body text-gray-700 dark:text-gray-300 leading-relaxed">
          {/* Introductory Paragraph */}
          <div className="mb-10 relative">
            <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primaryHover to-primary rounded-full opacity-20"></div>
            <div className="pl-6 pr-4 py-6 bg-gradient-to-r from-primary/5 dark:from-primary/10 via-transparent to-transparent rounded-r-xl border-l-4 border-primary/20 dark:border-primary/30">
              <p className="text-body-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                We're excited to introduce a payment feature that enables you to make and receive payments from any location across the globe! This means that, wherever your customers are, they will be able to make payments for your products and services successfully. This way, you can more reliably deliver value to your customers.
              </p>
            </div>
          </div>

          {/* Getting Started Section */}
          <GettingStartedSection />

          {content ? (
            <div dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            <>
              <h2 className="title-russo-h2 text-h2 text-[#0b1a2b] dark:text-gray-100 mt-8 mb-4 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                <span>Quick Start</span>
              </h2>
              <p className="text-body-lg text-gray-600 dark:text-gray-400 mb-4">Get started with our API in minutes:</p>
              
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-xl p-5 overflow-x-auto shadow-lg border border-gray-700 dark:border-gray-700">
                <pre className="text-white text-body-sm font-mono">
                  <code>{`// Example API call
const response = await fetch('https://api.saby.ai/v1/endpoint', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    // Your request data
  }),
});`}</code>
                </pre>
              </div>

              <h2 className="title-russo-h2 text-h2 text-[#0b1a2b] dark:text-gray-100 mt-8 mb-4 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                <span>Authentication</span>
              </h2>
              <p className="text-body-lg text-gray-600 dark:text-gray-400 mb-4">All API requests require authentication using an API key. Include your API key in the Authorization header:</p>
              
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-xl p-5 overflow-x-auto shadow-lg border border-gray-700 dark:border-gray-700">
                <pre className="text-white text-body-sm font-mono">
                  <code>{`curl -H "Authorization: Bearer YOUR_API_KEY" \\
     https://api.saby.ai/v1/endpoint`}</code>
                </pre>
              </div>

              <h2 className="title-russo-h2 text-h2 text-[#0b1a2b] dark:text-gray-100 mt-8 mb-4 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                <span>API Endpoints</span>
              </h2>
              <p className="text-body-lg text-gray-600 dark:text-gray-400 mb-4">Our RESTful API provides endpoints for:</p>
              <ul className="space-y-3 ml-6">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Payments</strong>: Process transactions
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Data</strong>: Access and manage data
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Reports</strong>: Generate insights
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Integrations</strong>: Connect with third-party services
                  </div>
                </li>
              </ul>

              <h2 className="title-russo-h2 text-h2 text-[#0b1a2b] dark:text-gray-100 mt-8 mb-4 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                <span>Rate Limits</span>
              </h2>
              <p className="text-body-lg text-gray-600 dark:text-gray-400 mb-4">API requests are rate-limited to ensure fair usage:</p>
              <ul className="space-y-3 ml-6">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Free tier</strong>: 100 requests/hour
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Pro tier</strong>: 1,000 requests/hour
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                  <div>
                    <strong className="text-[#0b1a2b] dark:text-gray-200">Enterprise</strong>: Custom limits
                  </div>
                </li>
              </ul>

              <h2 className="title-russo-h2 text-h2 text-[#0b1a2b] dark:text-gray-100 mt-8 mb-4 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                <span>Error Handling</span>
              </h2>
              <p className="text-body-lg text-gray-600 dark:text-gray-400 mb-4">The API uses standard HTTP status codes:</p>
              <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm">
                <ul className="space-y-2 font-mono text-body-sm">
                  <li><code className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-gray-100">200</code> - Success</li>
                  <li><code className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-gray-100">400</code> - Bad Request</li>
                  <li><code className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-gray-100">401</code> - Unauthorized</li>
                  <li><code className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-gray-100">404</code> - Not Found</li>
                  <li><code className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-gray-100">500</code> - Server Error</li>
                </ul>
              </div>

              <h2 className="title-russo-h2 text-h2 text-[#0b1a2b] dark:text-gray-100 mt-8 mb-4 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                <span>Support</span>
              </h2>
              <p className="text-body-lg text-gray-600 dark:text-gray-400">Need help? Contact our developer support team or visit our FAQ section.</p>
            </>
          )}
        </article>
      </div>

      {/* Table of Contents (Sticky) */}
      {tableOfContents.length > 0 && (
        <div className={`hidden xl:block fixed right-4 top-32 transition-all duration-300 ${
          isTocOpen ? 'w-52' : 'w-12'
        }`}>
          <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-lg backdrop-blur-sm max-h-[calc(100vh-8rem)] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              {isTocOpen && (
                <div className="flex items-center gap-2">
                  <div className="w-1 h-5 bg-gradient-to-b from-primary to-primaryHover rounded-full"></div>
                  <h3 className="title-russo-h3 text-body-sm font-bold text-[#0b1a2b] dark:text-gray-100">On this page</h3>
                </div>
              )}
              <button
                onClick={() => setIsTocOpen(!isTocOpen)}
                className="ml-auto p-2 text-gray-500 dark:text-gray-400 hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label={isTocOpen ? 'Close table of contents' : 'Open table of contents'}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isTocOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
            {isTocOpen && (
              <nav className="space-y-0.5">
                {tableOfContents.map((item, index) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`group relative flex items-center gap-2 px-2.5 py-1.5 text-body-sm text-gray-700 dark:text-gray-300 hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 rounded-lg transition-all ${
                      item.level === 3 ? 'ml-4' : ''
                    }`}
                  >
                    {item.level === 2 && (
                      <div className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    )}
                    <span className="flex-1">{item.text}</span>
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      )}

      {/* Previous/Next Navigation */}
      <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 flex justify-between gap-4">
        <button className="group flex items-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-700 rounded-xl hover:border-primary hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 transition-all focus:outline-none focus:ring-2 focus:ring-primary text-gray-700 dark:text-gray-300">
          <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Previous</span>
        </button>
        <button className="group flex items-center gap-2 px-6 py-3 border-2 border-gray-300 dark:border-gray-700 rounded-xl hover:border-primary hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 transition-all focus:outline-none focus:ring-2 focus:ring-primary text-gray-700 dark:text-gray-300">
          <span>Next</span>
          <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
