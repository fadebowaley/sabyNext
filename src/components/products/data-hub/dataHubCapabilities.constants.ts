export const DATA_HUB_CAPABILITIES = {
  eyebrow: 'Technology that scales alongside your data collection enterprise.',
  headline: 'Go beyond more data and achieve more.',
};

export const QUICK_DATA_HUB_SETUP = {
  title: 'Quick data hub setup',
  description: 'Create and share the collection link for your forms and submissions',
  dataTypes: [
    {
      id: 'form',
      icon: 'cube',
      label: 'Form',
      description: 'Add a form e.g surveys, applications, registrations, etc.',
    },
    {
      id: 'submission',
      icon: 'gears',
      label: 'Submission',
      description: 'Add a submission e.g reports, documents, data entries, etc',
    },
    {
      id: 'digital',
      icon: 'globe',
      label: 'Digital Collection',
      description: 'Add a digital collection e.g files, images, documents, etc',
    },
  ],
};

export const COLLECT_EVERYWHERE = {
  title: 'Collect everywhere',
  description: 'Share your form/submission collection link everywhere.',
  item: {
    name: 'Air Sneakers',
    currentPrice: '₦25,000.00',
    oldPriceRange: '₦30,000.00 - ₦35,000.00',
  },
  shareLink: {
    url: 'https://collect.saby.com/fkj',
    label: 'Share your collection link',
  },
  socialPlatforms: [
    { name: 'WhatsApp', color: 'bg-green-500' },
    { name: 'Twitter', color: 'bg-blue-400' },
    { name: 'Facebook', color: 'bg-blue-600' },
    { name: 'Email', color: 'bg-orange-500' },
  ],
};

export const DATA_VARIATION_OPTIONS = {
  title: 'Data variation options',
  description:
    'Meet your teams and business need with our multiple data variation options like type, category.',
  variations: {
    type: {
      label: 'Type',
      options: ['Form', 'Report', 'Document'],
    },
    category: {
      label: 'Category',
      options: ['Small', 'Medium', 'Large'],
    },
  },
};
