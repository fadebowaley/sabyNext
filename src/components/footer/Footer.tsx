'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FOOTER_COLUMNS, FOOTER_BRAND, SOCIAL_LINKS, FOOTER_LEGAL } from './footer.constants';
import FooterColumn from './FooterColumn';
import SocialIcons from './SocialIcons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="max-w-[1320px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10 lg:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 lg:gap-10 mb-8">
          {/* Brand Column */}
          <div className="space-y-3">
            {/* Logo */}
            <Link href="/" className="inline-block">
              <Image
                src="/assets/logos/logo.svg"
                alt="Squad Logo"
                width={120}
                height={40}
                className="mb-3"
              />
            </Link>

            {/* Brand Text */}
            <div className="space-y-1.5 text-body-sm text-gray-600">
              <p className="font-medium">{FOOTER_BRAND.byText}</p>
              <p>{FOOTER_BRAND.licenseText}</p>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <SocialIcons links={SOCIAL_LINKS} />
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <FooterColumn
              key={column.title}
              title={column.title}
              links={column.links}
            />
          ))}
        </div>

        {/* Bottom Legal Row */}
        <div className="border-t border-gray-200 pt-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-body-sm text-gray-600">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              {FOOTER_LEGAL.links.map((link, index) => (
                <span key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-teal-600 hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                  {index < FOOTER_LEGAL.links.length - 1 && (
                    <span className="mx-2">-</span>
                  )}
                </span>
              ))}
              <span className="hidden md:inline">© {currentYear} {FOOTER_LEGAL.copyright}</span>
            </div>
            <div className="md:hidden text-center">
              © {currentYear} {FOOTER_LEGAL.copyright}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
