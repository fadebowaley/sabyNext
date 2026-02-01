export interface Feature {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  tag: string;
  media: {
    type: 'image' | 'video' | 'lottie';
    src: string;
    alt: string;
  };
  cta?: {
    text: string;
    href: string;
  };
}

export const FEATURES: Feature[] = [
  {
    id: 'payments',
    title: 'Payments Hub',
    description: 'Collect payments and track revenue across multiple providers with a unified dashboard.',
    bullets: [
      'Multi-provider support (Squad, Paystack, Flutterwave)',
      'Real-time reconciliation',
      'Automated payout tracking',
      'Transaction analytics',
    ],
    tag: 'Operations',
    media: {
      type: 'image',
      src: '/images/feature-payments.png',
      alt: 'Payments dashboard showing transaction overview',
    },
    cta: {
      text: 'Explore Payments',
      href: '/products/payments',
    },
  },
  {
    id: 'storefront',
    title: 'E-commerce Storefront',
    description: 'Create beautiful storefronts and sell products or services with payment links you can share anywhere.',
    bullets: [
      'Quick storefront setup',
      'Product variation options',
      'Share payment links everywhere',
      'Digital and physical products',
    ],
    tag: 'Sales',
    media: {
      type: 'image',
      src: '/images/feature-storefront.png',
      alt: 'E-commerce storefront interface',
    },
    cta: {
      text: 'View Storefront',
      href: '/products/ecommerce',
    },
  },
  {
    id: 'virtual-accounts',
    title: 'Virtual Accounts',
    description: 'Generate unique virtual account numbers for your customers to make payments directly to your business.',
    bullets: [
      'Instant account generation',
      'Real-time payment notifications',
      'Bank-level security',
      'Automated reconciliation',
    ],
    tag: 'Banking',
    media: {
      type: 'image',
      src: '/images/feature-virtual-accounts.png',
      alt: 'Virtual account management interface',
    },
    cta: {
      text: 'Learn More',
      href: '/products/virtual-account',
    },
  },
  {
    id: 'transfers',
    title: 'Transfer Service API',
    description: 'Send money to bank accounts, mobile wallets, and other payment methods programmatically.',
    bullets: [
      'Bank account transfers',
      'Mobile wallet integration',
      'Bulk transfer support',
      'Transaction status tracking',
    ],
    tag: 'Payments',
    media: {
      type: 'image',
      src: '/images/feature-transfers.png',
      alt: 'Transfer service API dashboard',
    },
    cta: {
      text: 'View API Docs',
      href: '/developers',
    },
  },
  {
    id: 'airtime-data',
    title: 'Airtime & Data',
    description: 'Purchase and resell airtime, data bundles, and SMS credits through our reliable API.',
    bullets: [
      'Instant airtime top-up',
      'Data bundle purchases',
      'Bulk SMS services',
      'Multi-network support',
    ],
    tag: 'Services',
    media: {
      type: 'image',
      src: '/images/feature-airtime.png',
      alt: 'Airtime and data purchase interface',
    },
    cta: {
      text: 'Get Started',
      href: '/products/airtime-data-sms',
    },
  },
  {
    id: 'analytics',
    title: 'Analytics & Reporting',
    description: 'Get deep insights into your payment flows, revenue trends, and business performance.',
    bullets: [
      'Real-time dashboards',
      'Custom report generation',
      'Revenue analytics',
      'Export to CSV/PDF',
    ],
    tag: 'Insights',
    media: {
      type: 'image',
      src: '/images/feature-analytics.png',
      alt: 'Analytics dashboard with charts and metrics',
    },
    cta: {
      text: 'View Dashboard',
      href: '/dashboard',
    },
  },
  {
    id: 'api-integration',
    title: 'Developer-Friendly API',
    description: 'Integrate our payment solutions into your application with our comprehensive REST API.',
    bullets: [
      'RESTful API design',
      'Comprehensive documentation',
      'SDKs for popular languages',
      'Webhook support',
    ],
    tag: 'Developers',
    media: {
      type: 'image',
      src: '/images/feature-api.png',
      alt: 'API documentation and code examples',
    },
    cta: {
      text: 'View Documentation',
      href: '/developers',
    },
  },
  {
    id: 'security',
    title: 'Enterprise Security',
    description: 'Bank-level security with encryption, compliance, and fraud protection built-in.',
    bullets: [
      'PCI DSS compliant',
      'End-to-end encryption',
      'Fraud detection',
      '2FA authentication',
    ],
    tag: 'Security',
    media: {
      type: 'image',
      src: '/images/feature-security.png',
      alt: 'Security features and compliance badges',
    },
    cta: {
      text: 'Learn About Security',
      href: '/security',
    },
  },
];

export const FEATURE_SHOWCASE_CONFIG = {
  eyebrow: 'Everything you need to grow',
  headline: 'Features at a Glance',
  subheadline: 'Explore our comprehensive suite of payment and business tools designed to scale with you.',
};
