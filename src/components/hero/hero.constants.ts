export const HERO_CONTENT = {
  headline: {
    line1: 'One AI Workspace',
    line2: 'for your  ',
    line3: 'Organization',
  },
  description:
    'From forms to chat apps and APIs, route all data into an intelligent, compliant AI workspace that watches deadlines, analyzes patterns, and keeps every team accountable with real‑time insights.',
  buttons: {
    primary: {
      text: 'Get Started Today',
      href: 'https://dashboard.saby.ai/auth/signup',
    },
    secondary: {
      text: 'View Demo',
      href: '#',
    },
  },
  video: {
    title: 'Product Demo',
    src: '/assets/videos/product-demo.mp4', // Update with actual video path
    poster: '/assets/videos/product-demo-poster.jpg', // Optional: video thumbnail
    provider: 'html5' as const,
  },
  trustBadge: {
    text: 'Built for secure operations',
    icon: '/assets/logos/cbn-logo.svg', // Placeholder - update with actual CBN logo path
  },
  footerText:
    'Saby is a complete operations and insights platform made for modern organizations. It is reliable, secure, and affordable—making reporting and compliance simpler.',
};

export interface FloatingCardData {
  id: string;
  position: {
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
    transform?: string;
  };
  animation: {
    duration: number;
    delay: number;
    translateY: number;
    rotation?: number;
  };
  content: {
    type: 'balance' | 'payments' | 'transaction';
    title?: string;
    amount?: string;
    currency?: string;
    transactions?: Array<{
      name: string;
      amount: string;
      avatar?: string;
    }>;
    paymentMethods?: string[];
    transactionDetails?: {
      name: string;
      item: string;
      amount: string;
      image?: string;
    };
  };
}

export const FLOATING_CARDS: FloatingCardData[] = [
  {
    id: 'balance-card',
    position: {
      top: '50%',
      left: '0',
      transform: 'translate(-50%, -50%)',
    },
    animation: {
      duration: 4,
      delay: 0,
      translateY: 8,
      rotation: 0.3,
    },
    content: {
      type: 'balance',
      title: 'Balance',
      currency: 'NGN',
      amount: '200,000',
      transactions: [
        {
          name: 'Mary Jane',
          amount: '+ 10,000',
          avatar: '/assets/images/avatar-1.png',
        },
        {
          name: 'John Grey',
          amount: '+ 20,000',
          avatar: '/assets/images/avatar-2.png',
        },
      ],
    },
  },
  {
    id: 'payments-card',
    position: {
      top: '10%',
      right: '0',
      transform: 'translateX(33%)',
    },
    animation: {
      duration: 3,
      delay: 0.5,
      translateY: 10,
      rotation: -0.5,
    },
    content: {
      type: 'payments',
      title: 'Payments',
      paymentMethods: ['USD', 'Virtual acc', 'Invoice', 'payment gat'],
    },
  },
  {
    id: 'transaction-card',
    position: {
      bottom: '10%',
      right: '50%',
      transform: 'translateX(-33%)',
    },
    animation: {
      duration: 5,
      delay: 1,
      translateY: 12,
      rotation: 0.4,
    },
    content: {
      type: 'transaction',
      transactionDetails: {
        name: 'Zainab',
        item: 'Zaggy Flipflops',
        amount: '+ NGN 25,000',
        image: '/assets/images/flipflops.png',
      },
    },
  },
];

export const ANIMATION_DURATIONS = {
  entrance: {
    headline: 0.6,
    description: 0.8,
    buttons: 1.0,
    trustBadge: 1.2,
    image: 0.8,
  },
  stagger: 0.15,
};
