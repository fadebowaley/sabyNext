import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Configure tailwind-merge to recognize custom fontSize tokens
 * This ensures classes like text-display, text-h2, text-h3 are not removed
 */
export const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        // Add custom fontSize tokens so they're not removed
        'text-h1-hero', // Hero H1 heading
        'text-display', // Keep for backward compatibility
        'text-h2',
        'text-h2-saby',
        'text-h3',
        'text-body',
        'text-body-sm',
        'text-meta',
        'text-step-number',
      ],
    },
  },
});
