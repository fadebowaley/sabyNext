export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-saby-access',
    question: 'What is Saby Identity & Access Control?',
    answer:
      'Saby Identity & Access Control is a comprehensive access management solution that enables organizations to manage users, roles, permissions, and hierarchies. We provide secure, granular access control with robust reporting and analytics.',
  },
  {
    id: 'eligibility',
    question: 'How do I know if I am eligible to use Saby Access Control?',
    answer:
      'Saby Access Control is available to registered organizations. To be eligible, you need a valid organization account and the necessary documentation. Our team will review your application and guide you through the setup process.',
  },
  {
    id: 'developer-setup',
    question: 'Do I need a developer to set up access control?',
    answer:
      'Not necessarily. Saby provides user-friendly dashboards and APIs that can be configured with or without technical expertise. However, for custom integrations and advanced features, having a developer can help you maximize the platform\'s capabilities. We also offer comprehensive documentation and support.',
  },
  {
    id: 'extra-charges',
    question: 'Are there extra charges for using Saby Access Control?',
    answer:
      'Saby operates on a transparent pricing model. We charge based on the number of users and features used, with no hidden costs. There are no setup fees or maintenance charges. You only pay for what you use.',
  },
  {
    id: 'access-time',
    question: 'When would users get access after being assigned?',
    answer:
      'Access is typically granted immediately after assignment, while role changes and permission updates may take effect within minutes. You can view access logs and user activity in your Saby dashboard.',
  },
  {
    id: 'no-website',
    question: 'Can I use Saby Access Control even if I don\'t have a website?',
    answer:
      'Yes! Saby Access Control can be integrated into any application or system. You can use our APIs, SDKs, or integrate Saby into your mobile app, desktop application, or internal systems. Our access control can be managed through our dashboard or programmatically.',
  },
];
