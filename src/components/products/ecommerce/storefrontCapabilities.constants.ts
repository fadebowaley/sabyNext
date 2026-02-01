export const STOREFRONT_CAPABILITIES = {
  eyebrow: 'Technology that scales alongside your online enterprise.',
  headline: 'Go beyond more sales and achieve more.',
};

export const QUICK_STOREFRONT_SETUP = {
  title: 'Quick storefront setup',
  description: 'Create and share the payment link for your products and services',
  productTypes: [
    {
      id: 'product',
      icon: 'cube',
      label: 'Product',
      description: 'Add a product e.g fashion items, skin care, hair care, etc.',
    },
    {
      id: 'service',
      icon: 'gears',
      label: 'Service',
      description: 'Add a service e.g makeup, fumigation, web development, etc',
    },
    {
      id: 'digital',
      icon: 'globe',
      label: 'Digital Product',
      description: 'Add a digital product e.g ebooks, music, cookbooks, etc',
    },
  ],
};

export const SELL_EVERYWHERE = {
  title: 'Sell everywhere',
  description: 'Share your product/services payment link everywhere.',
  product: {
    name: 'Air Sneakers',
    currentPrice: '₦25,000.00',
    oldPriceRange: '₦30,000.00 - ₦35,000.00',
  },
  shareLink: {
    url: 'https://pay.squadco.com/fkj',
    label: 'Share your payment link',
  },
  socialPlatforms: [
    { name: 'WhatsApp', color: 'bg-green-500' },
    { name: 'Twitter', color: 'bg-blue-400' },
    { name: 'Facebook', color: 'bg-blue-600' },
    { name: 'Email', color: 'bg-orange-500' },
  ],
};

export const PRODUCT_VARIATION_OPTIONS = {
  title: 'Product variation options',
  description:
    'Meet your customers and business need with our multiple product variation options like color, size.',
  variations: {
    color: {
      label: 'Color',
      options: ['Black', 'Green', 'Yellow'],
    },
    size: {
      label: 'Size',
      options: ['Small', 'Medium', 'Large'],
    },
  },
};
