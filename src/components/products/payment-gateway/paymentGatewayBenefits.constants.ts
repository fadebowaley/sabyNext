export const BENEFITS_SECTION = {
  heading: 'Here is why thousands of businesses trust Squad payment gateway',
};

export interface BenefitCardData {
  id: string;
  title: string;
  description: string;
  background: 'pink' | 'blue' | 'white' | 'gray';
  size: 'large' | 'tall' | 'small';
  visualType: 'chart' | 'checkout' | 'logos' | 'bar-chart' | 'security';
  visualData?: any;
}

export const BENEFITS: BenefitCardData[] = [
  {
    id: 'robust-reporting',
    title: 'Robust Reporting',
    description: "Use Squad's robust reporting to access transaction data and insights.",
    background: 'pink',
    size: 'large',
    visualType: 'chart',
    visualData: {
      title: 'Total Revenue +0.0% vs last 30 days',
      value: 'NGN 400,000.00 in total value',
      tabs: ['Today', 'Last 7 days', 'Custom'],
      activeTab: 'Last 7 days',
      chartData: [
        { day: 'Mon', value: 50 },
        { day: 'Tue', value: 150 },
        { day: 'Wed', value: 200 },
        { day: 'Thu', value: 300 },
        { day: 'Fri', value: 250 },
        { day: 'Sat', value: 400 },
        { day: 'Sun', value: 500 },
      ],
    },
  },
  {
    id: 'multiple-payment-options',
    title: 'Multiple payment options',
    description: 'Give your customers several ways to make payments- card, transfer, bank and USSD.',
    background: 'blue',
    size: 'tall',
    visualType: 'checkout',
    visualData: {
      email: 'Chegodget@gmail.com',
      balance: 'NGN 90,000.00',
      tabs: ['Card', 'Transfer', 'USSD', 'Bank'],
      activeTab: 'Card',
      amount: 'NGN 90,000.00',
    },
  },
  {
    id: 'accept-card-types',
    title: 'Accept different card types',
    description: 'Accept various types of card on squad checkout both local and international.',
    background: 'white',
    size: 'small',
    visualType: 'logos',
    visualData: {
      logos: ['Verve', 'Visa', 'Mastercard', 'Amex', 'Discover', 'Generic'],
    },
  },
  {
    id: 'more-revenue',
    title: 'More revenue, less risk',
    description: 'Increase conversion by removing friction for your customers.',
    background: 'white',
    size: 'small',
    visualType: 'bar-chart',
    visualData: {
      values: [96, 98.2, 99.2, 100],
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    },
  },
  {
    id: 'protect-business',
    title: 'Protect your business',
    description: 'Safeguard your business with the highest security standards.',
    background: 'white',
    size: 'small',
    visualType: 'security',
    visualData: {
      title: '2 Factor authentication',
      description: '2FA Is an extra layer of protection used to ensure the security of your account.',
      checked: true,
      securityQuestion: 'Set security question',
      placeholder: 'Select---',
    },
  },
];
