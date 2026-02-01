export const PAYMENT_GATEWAY_HERO = {
  badge: 'Payment Gateway',
  heading: 'The efficient payment solution to drive revenue',
  description:
    'Give your customers the payment experience they deserve by integrating Squad\'s seamless and secure gateway.',
  buttons: {
    primary: {
      text: 'Get Started',
      href: '#',
    },
    secondary: {
      text: 'Contact Sales',
      href: '#',
    },
  },
};

export const CHECKOUT_UI = {
  logo: {
    text: 'squad',
    byText: 'By GTCO',
  },
  user: {
    email: 'Lholaomolola@gmail.com',
    balance: 'NGN 90,000.00',
  },
  tabs: ['Card', 'Transfer', 'USSD', 'Bank'],
  activeTab: 'Card',
  form: {
    cardNumber: {
      label: 'CARD NUMBER',
      placeholder: '0000 0000 0000 0000',
    },
    cardExpiry: {
      label: 'CARD EXPIRY',
      placeholder: 'MM/YY',
    },
  },
  payButton: {
    text: 'Pay NGN 12,000',
  },
};

export const CODE_SNIPPET = {
  lines: [
    "const compay = require('compay')",
    "('sk_test_BQ83983yhehjbhdbygdu653Hdbbkjdjkkhs')",
    '',
    "await compay.paymentIntents.create({",
    "  amount: 300000,",
    "  currency: 'ngn'",
    '})',
  ],
  console: {
    title: 'Console server.js',
    lines: [
      '$ node server.js && compay listen',
      '> Ready! Waiting for requests...',
      '2021-02-02 17:53:05 [200] payment_intent.created',
      '2021-02-02 17:53:05 [200] charge.succeeded',
    ],
  },
};

export const ECOMMERCE_STORE = {
  storeName: 'Lholafashion Store',
  products: [
    {
      name: 'Air Sneakers',
      price: '₦25,000.00',
      image: 'sneakers',
    },
    {
      name: 'Leather Bag',
      price: '₦25,000.00',
      image: 'bag',
    },
    {
      name: 'Basket Bag',
      price: '₦25,000.00',
      image: 'basket',
    },
    {
      name: 'Air Sneakers',
      price: '₦25,000.00',
      image: 'sneakers',
    },
  ],
  categories: ['All (22)', 'Shoes(6)', 'Clothes(5)', 'Face caps(4)', 'Bags(7)'],
  priceRange: '0 NGN - 2,000,000 NGN',
};

export const ECOMMERCE_CODE_SNIPPET = {
  lines: [
    "const squad = new Squad({",
    "  publicKey: 'pk_test_xxxxxxxxxxxx',",
    "});",
    '',
    "squad.initialize({",
    "  amount: 25000,",
    "  currency: 'NGN',",
    "  email: 'customer@example.com',",
    "  ...",
    "});",
  ],
  console: {
    title: 'Console',
    lines: [
      '> Payment successful: {',
      "  transactionRef: 'TRX_123456789',",
      "  status: 'success',",
      '  amount: 25000',
      '}',
    ],
  },
};

export const PAYMENT_LINK_UI = {
  title: 'Payment Link',
  amount: 'NGN 50,000',
  description: 'Payment for Invoice #12345',
  merchant: 'Lholafashion Store',
  shareOptions: ['WhatsApp', 'Email', 'Copy Link'],
};

export const PAYMENT_LINK_CODE_SNIPPET = {
  lines: [
    "const link = await squad.paymentLinks.create({",
    "  amount: 50000,",
    "  currency: 'NGN',",
    "  description: 'Invoice #12345',",
    "});",
    '',
    "console.log(link.url);",
  ],
  console: {
    title: 'Console',
    lines: [
      "> Payment link created:",
      "'https://checkout.squadco.com/pay/abc123'",
    ],
  },
};
