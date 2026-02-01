import { ReactNode, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface HeadingProps extends Omit<HTMLAttributes<HTMLHeadingElement>, 'className'> {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  variant?: 'h1-hero' | 'h1-home' | 'display' | 'h2' | 'h2-saby' | 'h3';
}

/**
 * Heading component with consistent typography scale
 * Supports h1-hero (H1), h2, h2-saby (32px), h3 variants
 */
export default function Heading({
  children,
  level = 2,
  className,
  as,
  variant,
  ...props
}: HeadingProps) {
  const Component = as || (level === 1 ? 'h2' : (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'));
  
  const variantClasses = {
    'h1-hero': 'hero-title-saby',
    'h1-home': 'hero-title-home',
    display: 'hero-title-saby', // Keep for backward compatibility
    h2: 'text-h2 text-text-primary',
    'h2-saby': 'text-h2-saby text-text-primary',
    h3: 'text-h3 text-text-primary',
  };

  // Auto-detect variant from level if not specified
  const autoVariant = variant || (
    level === 1 ? 'h1-hero' :
    level === 2 ? 'h2' :
    level === 3 ? 'h3' :
    'h3'
  );

  // Get the variant classes - ensure text-4xl text-center text-mainGreen text-pretty md:text-left lg:text-5xl xl:text-[56px] sm:leading-[3rem] xl:leading-[70px] font-black, text-h2, etc. are included
  const baseClasses = variantClasses[autoVariant] || variantClasses.h3;
  
  const shouldUseSans = autoVariant !== 'h1-hero' && autoVariant !== 'h1-home' && autoVariant !== 'display';

  return (
    <Component
      className={cn(
        shouldUseSans && 'font-sans', // Avoid forcing Inter on hero-title-saby
        baseClasses, // This should include hero-title-saby, text-h2, etc.
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
