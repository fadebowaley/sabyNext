export interface DeveloperQuickLink {
  title: string;
  description: string;
  href: string;
  icon?: string;
}

export const DEVELOPER_QUICK_LINKS: DeveloperQuickLink[] = [
  {
    title: 'API Documentation',
    description: 'Comprehensive API reference and guides',
    href: '/documentation',
  },
  {
    title: 'Sandbox',
    description: 'Test APIs in a safe environment',
    href: '/sandbox',
  },
  {
    title: 'SDKs & Libraries',
    description: 'Client libraries for popular languages',
    href: '/documentation#sdks',
  },
  {
    title: 'Developer Support',
    description: 'Get help from our developer team',
    href: '#support',
  },
];

export const DEVELOPER_FEATURES = [
  {
    title: 'RESTful API',
    description: 'Modern REST API with comprehensive endpoints',
    icon: 'api',
  },
  {
    title: 'Webhooks',
    description: 'Real-time event notifications',
    icon: 'webhook',
  },
  {
    title: 'API Keys',
    description: 'Secure authentication and access control',
    icon: 'key',
  },
  {
    title: 'Rate Limits',
    description: 'Fair usage policies and limits',
    icon: 'limit',
  },
];
