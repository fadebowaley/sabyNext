export interface HeroCard {
  title: string;
  imageSrc: string;
  imageAlt: string;
}

export interface UseCaseHeroContent {
  category: string;
  headline: string;
  description: string;
  buttons: {
    primary: {
      text: string;
      href: string;
    };
    secondary: {
      text: string;
      href: string;
    };
  };
  cards: HeroCard[];
}

// Large Businesses
export const LARGE_BUSINESSES_HERO: UseCaseHeroContent = {
  category: 'Large Businesses',
  headline: 'Enterprise solutions for large-scale operations',
  description:
    'Streamline your enterprise operations with powerful tools designed to handle complex workflows, multiple teams, and high-volume data processing.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
  cards: [
    {
      title: 'Enterprise Dashboard',
      imageSrc: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      imageAlt: 'Enterprise dashboard view',
    },
    {
      title: 'Team Collaboration',
      imageSrc: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
      imageAlt: 'Team collaboration workspace',
    },
    {
      title: 'Analytics & Reports',
      imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      imageAlt: 'Analytics and reporting interface',
    },
  ],
};

// Retail Stores
export const RETAIL_STORES_HERO: UseCaseHeroContent = {
  category: 'Retail Stores',
  headline: 'Streamline operations for retail businesses',
  description:
    'Manage inventory, track sales, and optimize your retail operations with tools built specifically for modern retail environments.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
  cards: [
    {
      title: 'Point of Sale',
      imageSrc: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      imageAlt: 'Point of sale system',
    },
    {
      title: 'Inventory Management',
      imageSrc: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      imageAlt: 'Inventory management dashboard',
    },
    {
      title: 'Customer Insights',
      imageSrc: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
      imageAlt: 'Customer analytics dashboard',
    },
  ],
};

// Church & Non-Profit
export const CHURCH_NON_PROFIT_HERO: UseCaseHeroContent = {
  category: 'Church & Non-Profit',
  headline: 'Solutions designed for churches and non-profit organizations',
  description:
    'Manage donations, track members, organize events, and streamline operations with tools tailored for faith-based and non-profit organizations.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
  cards: [
    {
      title: 'Donation Tracking',
      imageSrc: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
      imageAlt: 'Donation tracking interface',
    },
    {
      title: 'Event Management',
      imageSrc: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
      imageAlt: 'Event management calendar',
    },
    {
      title: 'Member Directory',
      imageSrc: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop',
      imageAlt: 'Member directory view',
    },
  ],
};

// Healthcare
export const HEALTHCARE_HERO: UseCaseHeroContent = {
  category: 'Healthcare',
  headline: 'Healthcare solutions for modern medical facilities',
  description:
    'Manage patient records, schedule appointments, track compliance, and streamline healthcare operations with secure, HIPAA-compliant tools.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
  cards: [
    {
      title: 'Patient Records',
      imageSrc: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
      imageAlt: 'Patient records management',
    },
    {
      title: 'Appointment Scheduling',
      imageSrc: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&h=600&fit=crop',
      imageAlt: 'Appointment scheduling system',
    },
    {
      title: 'Compliance Tracking',
      imageSrc: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      imageAlt: 'Healthcare compliance dashboard',
    },
  ],
};

// Energy
export const ENERGY_HERO: UseCaseHeroContent = {
  category: 'Energy',
  headline: 'Energy sector solutions for power and utilities',
  description:
    'Monitor energy consumption, manage grid operations, track maintenance, and optimize energy distribution with specialized tools for the energy sector.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
  cards: [
    {
      title: 'Energy Monitoring',
      imageSrc: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=600&fit=crop',
      imageAlt: 'Energy monitoring dashboard',
    },
    {
      title: 'Grid Management',
      imageSrc: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop',
      imageAlt: 'Power grid management system',
    },
    {
      title: 'Maintenance Tracking',
      imageSrc: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      imageAlt: 'Maintenance tracking interface',
    },
  ],
};

// E-Government
export const E_GOVERNMENT_HERO: UseCaseHeroContent = {
  category: 'E-Government',
  headline: 'Digital government solutions for public sector',
  description:
    'Streamline citizen services, manage public records, track compliance, and improve transparency with secure government-focused tools.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
  cards: [
    {
      title: 'Citizen Services',
      imageSrc: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
      imageAlt: 'Citizen services portal',
    },
    {
      title: 'Public Records',
      imageSrc: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      imageAlt: 'Public records management',
    },
    {
      title: 'Compliance Dashboard',
      imageSrc: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      imageAlt: 'Government compliance dashboard',
    },
  ],
};
