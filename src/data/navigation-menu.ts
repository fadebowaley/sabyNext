// Navigation Menu Data
// This file contains all navigation menu items, their hierarchy, icons, and configuration

export interface MenuItem {
  name: string;
  description: string;
  icon: string;
  href: string;
  external?: boolean;
}

export interface DropdownConfig {
  title: string;
  labels: string[];
  items: MenuItem[];
  showExternalIcon: boolean;
}

// Products dropdown items
export const productsItems: MenuItem[] = [
  {
    name: 'Saby Intelligence',
    description: 'AI reports for generating insights.',
    icon: '/assets/icons/intelligence-icon.svg',
    href: '/products/saby-intelligence',
  },
  {
    name: 'Identity & Access Control',
    description: 'Manage users, roles, permissions, and hierarchies.',
    icon: '/assets/icons/access-control-icon.svg',
    href: '/products/identity-access-control',
  },
  {
    name: 'Compliance Calendar',
    description: 'Track events, tasks, and submissions for compliance.',
    icon: '/assets/icons/calendar-icon.svg',
    href: '/products/compliance-calendar',
  },
  {
    name: 'Data Studio',
    description: 'Create modules, forms, and ingestion pipelines.',
    icon: '/assets/icons/data-studio-icon.svg',
    href: '/products/data-studio',
  },
  {
    name: 'Communication Hub',
    description: 'Internal chat and email for team communication.',
    icon: '/assets/icons/communication-icon.svg',
    href: '/products/communication-hub',
  },
  {
    name: 'Integrations & API Keys',
    description: 'APIs, webhooks, and integrations (WhatsApp, Telegram, Google, etc.).',
    icon: '/assets/icons/integrations-icon.svg',
    href: '/products/integrations-api-keys',
  },
  {
    name: 'Data Hub',
    description: 'Collect submissions and track reporting activity across teams.',
    icon: '/assets/icons/payments-icon.svg',
    href: '/products/data-hub',
  },
  {
    name: 'Reports & Storage',
    description: 'View reports, and manage secure storage.',
    icon: '/assets/icons/reports-icon.svg',
    href: '/products/reports-storage',
  },
];

// Use-Cases dropdown items
export const useCasesItems: MenuItem[] = [
  {
    name: 'Large Businesses',
    description: 'Enterprise solutions for large-scale operations',
    icon: '/assets/icons/icon_large-business.svg',
    href: '/use-cases/large-businesses',
  },
  {
    name: 'Retail Stores',
    description: 'Streamline operations for retail businesses',
    icon: '/assets/icons/icon_small-business.svg',
    href: '/use-cases/retail-stores',
  },
  {
    name: 'Church & Non-Profit',
    description: 'Solutions designed for churches and non-profit organizations',
    icon: '/assets/icons/icon_churches.svg',
    href: '/use-cases/church-non-profit',
  },
  {
    name: 'Healthcare',
    description: 'Healthcare solutions for modern medical facilities',
    icon: '/assets/icons/icon_fintech.svg',
    href: '/use-cases/healthcare',
  },
  {
    name: 'Energy',
    description: 'Energy sector solutions for power and utilities',
    icon: '/assets/icons/icon_micro-business.svg',
    href: '/use-cases/energy',
  },
  {
    name: 'E-Government',
    description: 'Digital government solutions for public sector',
    icon: '/assets/icons/icon_overview.svg',
    href: '/use-cases/e-government',
  },
];

// Developers dropdown items
export const developersItems: MenuItem[] = [
  {
    name: 'Overview',
    description: 'Access developer tools and API samples in one place',
    icon: '/assets/icons/icon_overview.svg',
    href: '/developers',
  },
  {
    name: 'Documentation',
    description: 'Start access to squad API Documentation',
    icon: '/assets/icons/icon_documentation.svg',
    href: '/documentation',
  },
  {
    name: 'Sandbox',
    description: 'Get access to our sandbox test environment',
    icon: '/assets/icons/icon_sandbox.svg',
    href: '/sandbox',
  },
];

// Dropdown configurations for each menu section
export const dropdownConfigs: Record<string, DropdownConfig> = {
  products: {
    title: 'Products',
    labels: ['All Products', 'Features', 'Integrations', 'API Reference'],
    items: productsItems,
    showExternalIcon: false,
  },
  'use-cases': {
    title: 'Use-Cases',
    labels: ['All Use-Cases', 'Industries', 'Solutions', 'Case Studies'],
    items: useCasesItems,
    showExternalIcon: true,
  },
  developers: {
    title: 'Developers',
    labels: ['Documentation', 'API Reference', 'SDKs', 'Examples'],
    items: developersItems,
    showExternalIcon: false,
  },
};

// Export all menu items for convenience
export const allMenuItems = {
  products: productsItems,
  useCases: useCasesItems,
  developers: developersItems,
};
