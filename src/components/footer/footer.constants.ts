export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Products',
    links: [
      { label: 'saby intelligence', href: '/products/saby-intelligence' },
      { label: 'identity & access control', href: '/products/identity-access-control' },
      { label: 'compliance calendar', href: '/products/compliance-calendar' },
      { label: 'data studio', href: '/products/data-studio' },
      { label: 'communication hub', href: '/products/communication-hub' },
      { label: 'integrations & api keys', href: '/products/integrations-api-keys' },
      { label: 'data hub', href: '/products/data-hub' },
      { label: 'reports & storage', href: '/products/reports-storage' },
    ],
  },
  {
    title: 'Use-cases',
    links: [
      { label: 'Large businesses', href: '/use-cases/large-businesses' },
      { label: 'Retail Stores', href: '/use-cases/retail-stores' },
      { label: 'Church/Non-profit', href: '/use-cases/church-non-profit' },
      { label: 'Healthcare', href: '/use-cases/healthcare' },
      { label: 'Energy', href: '/use-cases/energy' },
      { label: 'E-government', href: '/use-cases/e-government' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Overview', href: '#' },
      { label: 'Sandbox', href: '#' },
      { label: 'Documentation', href: '#' },
    ],
  },
  {
    title: 'Help & Support',
    links: [
      { label: 'FAQs', href: '#' },
      { label: 'Support Center', href: '#' },
      { label: 'How To Videos', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },

];

export const FOOTER_BRAND = {
  logo: '/logo.svg', // Update with actual logo path
  byText: 'Built for secure operations',
  licenseText: 'Saby is a complete operations and insights platform made for modern organizations.',
};

export const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/sabyglobal',
    icon: 'facebook',
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/sabyglobal',
    icon: 'instagram',
  },
  {
    name: 'X',
    href: 'https://x.com/sabyglobal',
    icon: 'twitter',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/sabyglobal',
    icon: 'linkedin',
  },
];

export const FOOTER_LEGAL = {
  links: [
    { label: 'Privacy', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'Disclaimer', href: '#' },
  ],
  copyright: 'Saby Technologies Ltd',
};
