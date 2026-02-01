import { type ClassValue, clsx } from 'clsx';
import { twMerge } from './tailwind-merge-config';

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge for conflict resolution
 * 
 * Configured to recognize custom fontSize tokens (text-display, text-h2, etc.)
 * so they are not removed during class merging
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
