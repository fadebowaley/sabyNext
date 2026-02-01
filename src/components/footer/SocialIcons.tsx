'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

interface SocialLink {
  name: string;
  href: string;
  icon: string;
}

interface SocialIconsProps {
  links: SocialLink[];
  className?: string;
}

// Custom X (Twitter) Icon Component
const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const iconMap = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: XIcon,
  linkedin: Linkedin,
};

export default function SocialIcons({ links, className = '' }: SocialIconsProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map((link) => {
        const IconComponent = iconMap[link.icon as keyof typeof iconMap];
        if (!IconComponent) return null;

        return (
          <Link
            key={link.name}
            href={link.href}
            aria-label={`Follow us on ${link.name}`}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200 group"
          >
            <IconComponent className="w-5 h-5 text-gray-600 group-hover:text-teal-600 transition-colors" />
          </Link>
        );
      })}
    </div>
  );
}
