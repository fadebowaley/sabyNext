export const PRICING_CONTENT = {
  title: 'Sample Pricing Calculator',
  subtext:
    'Calculate your fees and settlement amounts instantly. Enter the payment amount to see how much you\'ll receive and what Squad charges.',
  notice: {
    text: 'For businesses with high-volume or high-value transactions, custom pricing options are available.',
    linkText: 'Contact our sales team',
    linkHref: '#',
  },
};

export type PricingTab = 'payment-links' | 'virtual-account';

export const PRICING_TABS = [
  { key: 'payment-links' as PricingTab, label: 'Payment Links' },
  { key: 'virtual-account' as PricingTab, label: 'Virtual Account' },
];

export const FEE_RATES = {
  'payment-links': 0.012, // 1.20%
  'virtual-account': 0.012, // 1.20% (same for now, but can be different)
};

export const CURRENCIES = [
  { code: 'NGN', symbol: '₦', name: 'Nigerian Naira' },
];
