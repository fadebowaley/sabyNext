'use client';

import Link from 'next/link';
import { FooterLink } from './footer.constants';

interface FooterColumnProps {
  title: string;
  links: FooterLink[];
  className?: string;
}

export default function FooterColumn({ title, links, className = '' }: FooterColumnProps) {
  return (
    <div className={className}>
      <h3 className="title-russo-h3 font-bold text-[#0B3442] mb-2.5 text-body-sm leading-tight">{title}</h3>
      <ul className="space-y-1.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-gray-700 hover:text-teal-600 hover:underline transition-colors duration-200 text-body-sm leading-relaxed block"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
