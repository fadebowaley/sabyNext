'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { CODE_SNIPPET_LINES } from './apiIntegration.constants';

interface CodeSnippetCardProps {
  className?: string;
}

export default function CodeSnippetCard({ className = '' }: CodeSnippetCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={`bg-gray-800 rounded-lg border border-gray-700 shadow-lg overflow-hidden ${className}`}
      whileHover={prefersReducedMotion ? {} : { y: -2, transition: { duration: 0.2 } }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Window Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-900 border-b border-gray-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>

      {/* Code Area */}
      <div className="p-4 md:p-6 overflow-x-auto">
        <pre className="text-sm md:text-base">
          <code className="font-mono">
            {CODE_SNIPPET_LINES.map((line, index) => {
              const lineNumber = index + 1;
              // Determine syntax highlighting colors
              let textColor = 'text-gray-300';
              if (line.includes('"name"') || line.includes('"hash"') || line.includes('"description"') || line.includes('"return_msg"') || line.includes('"currency_id"')) {
                textColor = 'text-green-400';
              } else if (line.match(/\d+/)) {
                textColor = 'text-orange-400';
              } else if (line.includes('{') || line.includes('}') || line.includes('[') || line.includes(']')) {
                textColor = 'text-gray-300';
              }

              return (
                <div key={index} className="flex items-start">
                  <span className="text-gray-500 mr-4 select-none min-w-[2rem] text-right">
                    {lineNumber}
                  </span>
                  <span className={textColor}>{line}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </motion.div>
  );
}
