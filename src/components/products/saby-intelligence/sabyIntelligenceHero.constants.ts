export const SABY_INTELLIGENCE_HERO_CONTENT = {
  headline: {
    line1: 'AI Reports',
    line2: 'for Generating',
    line3: 'Insights',
  },
  description:
    'Leverage advanced analytics to understand trends, predict outcomes, and make data-driven decisions with confidence. Transform your data into actionable intelligence.',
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
    title: 'Saby Intelligence Demo',
    src: '/assets/videos/saby-intelligence-demo.mp4',
    poster: '/assets/videos/saby-intelligence-poster.jpg',
    provider: 'html5' as const,
  },
  trustBadge: {
    text: 'Built for intelligent operations',
    icon: '/assets/logos/cbn-logo.svg',
  },
  footerText:
    'Saby Intelligence is a complete AI-powered analytics platform made for modern organizations. It is reliable, secure, and affordable—making insights and reporting simpler.',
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
      title: 'Insights',
      currency: 'Reports',
      amount: '200',
      transactions: [
        {
          name: 'Trend Analysis',
          amount: '+ 10',
          avatar: '/assets/images/avatar-1.png',
        },
        {
          name: 'Predictions',
          amount: '+ 20',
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
      title: 'Analytics',
      paymentMethods: ['AI Reports', 'Trends', 'Predictions', 'Insights'],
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
        name: 'Data Analysis',
        item: 'Monthly Report',
        amount: '+ 25 Reports',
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
