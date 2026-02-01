export type HowItWorksTabKey = 'default' | 'static' | 'dynamic';

export interface HowItWorksStep {
  title: string;
  body: string;
}

export interface HowItWorksTab {
  key: HowItWorksTabKey;
  label: string;
  title: string;
  steps: HowItWorksStep[];
  recommendedFor: string;
  previewImages: {
    src: string;
    className: string;
  }[];
}

export const HOW_IT_WORKS_TABS: HowItWorksTab[] = [
  {
    key: 'default',
    label: 'Default VA',
    title: 'Default Virtual Account',
    steps: [
      {
        title: 'Access your virtual account number',
        body: 'Once you create a Squad account, you automatically get a default virtual account number. This account number is unique to your business and can be used immediately to receive payments.',
      },
      {
        title: 'Display your virtual account details',
        body: 'Share your virtual account number with your customers. They can make payments directly to this account number from any bank, and you\'ll receive instant notifications when payments are made.',
      },
    ],
    recommendedFor:
      'Freelancers, retail stores, food service establishments and similar businesses.',
    previewImages: [
      {
        src: '/images/virtual-account-card.png',
        className: 'w-48 h-32',
      },
      {
        src: '/images/qr-poster.png',
        className: 'w-64 h-80',
      },
    ],
  },
  {
    key: 'static',
    label: 'Static VA',
    title: 'Static Virtual Account',
    steps: [
      {
        title: 'Generate static virtual accounts',
        body: 'Create multiple static virtual account numbers for different purposes. Each account number remains the same and can be assigned to specific customers, products, or transactions.',
      },
      {
        title: 'Track payments by account',
        body: 'Monitor payments received on each static virtual account separately. This helps you organize and reconcile payments more efficiently, especially when dealing with multiple customers or product lines.',
      },
    ],
    recommendedFor:
      'E-commerce businesses, service providers, and businesses that need to track payments by customer or product.',
    previewImages: [
      {
        src: '/images/static-va-card.png',
        className: 'w-48 h-32',
      },
      {
        src: '/images/qr-poster.png',
        className: 'w-64 h-80',
      },
    ],
  },
  {
    key: 'dynamic',
    label: 'Dynamic VA',
    title: 'Dynamic Virtual Account',
    steps: [
      {
        title: 'Generate dynamic virtual accounts',
        body: 'Create unique virtual account numbers on-demand for each transaction. These accounts are generated automatically and can be used for one-time payments or specific transactions.',
      },
      {
        title: 'Automated reconciliation',
        body: 'Each dynamic virtual account is automatically linked to the specific transaction, making reconciliation seamless. Once payment is received, the account is automatically closed and funds are transferred to your main account.',
      },
    ],
    recommendedFor:
      'Online marketplaces, payment processors, and businesses that process high volumes of individual transactions.',
    previewImages: [
      {
        src: '/images/dynamic-va-card.png',
        className: 'w-48 h-32',
      },
      {
        src: '/images/qr-poster.png',
        className: 'w-64 h-80',
      },
    ],
  },
];
