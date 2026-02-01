export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-squad',
    question: 'What is Squad?',
    answer:
      'Squad is a comprehensive payment gateway solution that enables businesses to accept payments from customers through multiple channels including cards, bank transfers, USSD, and more. We provide secure, seamless payment processing with robust reporting and analytics.',
  },
  {
    id: 'eligibility',
    question: 'How do I know if I am eligible to use Squad?',
    answer:
      'Squad is available to registered businesses in Nigeria. To be eligible, you need a valid business registration, a bank account, and the necessary business documentation. Our team will review your application and guide you through the onboarding process.',
  },
  {
    id: 'developer-setup',
    question: 'Do I need a developer to set up my account?',
    answer:
      'Not necessarily. Squad provides user-friendly dashboards and APIs that can be integrated with or without technical expertise. However, for custom integrations and advanced features, having a developer can help you maximize the platform\'s capabilities. We also offer comprehensive documentation and support.',
  },
  {
    id: 'extra-charges',
    question: 'Are there extra charges for using Squad?',
    answer:
      'Squad operates on a transparent pricing model. We charge transaction fees based on the payment method used, with no hidden costs. There are no setup fees, monthly subscriptions, or maintenance charges. You only pay when you receive payments.',
  },
  {
    id: 'settlement-time',
    question: 'When would I get my money after payment is made to me?',
    answer:
      'Settlement times vary by payment method. Card payments are typically settled within 24-48 hours, while bank transfers and other methods may have different timelines. You can view your settlement schedule and transaction history in your Squad dashboard.',
  },
  {
    id: 'no-website',
    question: 'Can I use Squad even if I don\'t have a website?',
    answer:
      'Yes! Squad offers multiple ways to accept payments even without a website. You can use payment links, QR codes, or integrate Squad into your mobile app. Our payment links can be shared via email, SMS, or social media, making it easy to collect payments from customers.',
  },
];
