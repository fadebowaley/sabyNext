export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const BENEFITS_CONTENT = {
  heading: 'Benefits of using virtual account for your business',
  subtext: 'Create limitless NUBAN compliant virtual accounts for your business using our APIs.',
};

export const BENEFITS: BenefitItem[] = [
  {
    id: '1',
    title: 'Instant payment confirmations',
    description:
      'Receive real-time notifications the moment payments are made to your virtual accounts, enabling immediate order fulfillment and customer service.',
    icon: 'check',
  },
  {
    id: '2',
    title: 'Multiple virtual accounts',
    description:
      'Create unlimited virtual account numbers for different purposes, customers, or transactions, giving you complete flexibility and organization.',
    icon: 'accounts',
  },
  {
    id: '3',
    title: 'Streamline reconciliation',
    description:
      'Automatically match payments to transactions with unique virtual account numbers, eliminating manual reconciliation and reducing errors.',
    icon: 'reconcile',
  },
  {
    id: '4',
    title: 'Next-day settlements',
    description:
      'Get your funds settled to your main account the next business day, ensuring quick access to your revenue without long waiting periods.',
    icon: 'settlement',
  },
  {
    id: '5',
    title: 'Alternative to receiving cash',
    description:
      'Accept payments directly to virtual accounts without handling physical cash, reducing security risks and improving transaction tracking.',
    icon: 'cash',
  },
  {
    id: '6',
    title: 'Affordable Fees',
    description:
      'Enjoy competitive transaction fees that scale with your business, with transparent pricing and no hidden charges.',
    icon: 'fees',
  },
];
