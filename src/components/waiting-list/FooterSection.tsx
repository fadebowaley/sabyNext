'use client';

import {
  PiLinkedinLogo,
  PiInstagramLogo,
} from 'react-icons/pi';

export default function FooterSection() {
  // X (Twitter) Logo SVG Component
  const XLogo = ({ className }: { className?: string }) => (
    <svg className={className || "w-5 h-5 text-white"} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );

  const socialLinks = [
    {
      name: 'X (Twitter)',
      icon: XLogo,
      url: 'https://twitter.com/sabyglobal',
    },
    {
      name: 'LinkedIn',
      icon: PiLinkedinLogo,
      url: 'https://linkedin.com/company/sabyglobal',
    },
    {
      name: 'Instagram',
      icon: PiInstagramLogo,
      url: 'https://instagram.com/sabyglobal',
    },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 lg:gap-20">
          {/* Contact Information */}
          <div className="space-y-4 flex flex-col">
            <h3 className="title-russo-h3 text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-300 flex-1">
              <div className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:hello@saby.ai"
                  className="hover:text-white transition-colors"
                >
                  hello@saby.ai
                </a>
              </div>
              <div className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-sm">
                  Phase 6 Lotto Housing Estate, Km 46 Lagos Ibadan Expressway, Ogun State
                </span>
               
              </div>
              <div className="flex items-start gap-2">
                <svg
                  className="w-5 h-5 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:08145045108"
                    className="hover:text-white transition-colors text-sm"
                  >
                    08145045108
                  </a>
                  <a
                    href="tel:08085448030"
                    className="hover:text-white transition-colors text-sm"
                  >
                    08085448030
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4 flex flex-col">
            <h3 className="title-russo-h3 text-lg font-semibold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-gray-300 flex-1">
              <a
                href="/terms-of-service"
                className="hover:text-white transition-colors text-sm"
              >
                Terms of Service
              </a>
              <a
                href="/privacy-policy"
                className="hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4 flex flex-col">
            <h3 className="title-russo-h3 text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all hover:scale-110"
                      aria-label={social.name}
                    >
                      {social.name === 'X (Twitter)' ? (
                        <Icon className="w-5 h-5 text-white" />
                      ) : (
                        <Icon className="w-5 h-5 text-white" />
                      )}
                    </a>
                  );
                })}
              </div>
              <div className="text-gray-300 text-sm">
                <span className="font-medium">@sabyglobal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} SABY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
