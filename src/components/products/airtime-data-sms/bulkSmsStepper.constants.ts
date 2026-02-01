export const BULK_SMS_STEPPER = {
  title: 'Send Bulk SMS with Few Easy Steps',
  subtitle:
    'Easily send personalized messages to large groups at once—perfect for promotions, updates, alerts, and more.',
};

export interface BulkSmsStep {
  id: number;
  title: string;
  description: string;
  uiCard: {
    type: 'template' | 'contact-list' | 'bulk-sms';
    data: any;
  };
}

export const BULK_SMS_STEPS: BulkSmsStep[] = [
  {
    id: 1,
    title: 'Create Template',
    description:
      'Save time and maintain consistency by creating reusable message templates for your SMS campaigns. Once created, these templates can be quickly selected and used whenever you\'re launching a new campaign—making communication faster, more efficient, and always on-brand.',
    uiCard: {
      type: 'template',
      data: {
        fields: [
          { label: 'Template Name', placeholder: 'Enter template name.' },
          { label: 'Template Description', placeholder: 'Enter a brief description of this template.' },
          { label: 'Template Message', placeholder: 'Enter a brief description of this template' },
        ],
        previewMessage:
          'Hello New User, Welcome to Squad, your new platform. This weekend only, enjoy an exclusive 20% discount on all your purchases when you pay with Squad. No promo code needed—just buy goods from us and your discount is automatically applied. Offer valid from 12:00 AM on Saturday up until 11:59 PM on Sunday. We\'ve got you covered. Squad.',
      },
    },
  },
  {
    id: 2,
    title: 'Create Contact List',
    description:
      'Organize your audience and run targeted campaigns effortlessly by setting up contact lists. With Squad, you can group recipients based on categories like customer segments, departments, or campaign types. Simply add a contact name, description and upload your contacts.',
    uiCard: {
      type: 'contact-list',
      data: {
        fields: [
          { label: 'Contact list name', placeholder: 'Enter name.' },
          { label: 'Description', placeholder: 'Enter bucket description.' },
        ],
        uploadLabel: 'Upload Phone Number',
        uploadFormat: 'Accepted format .csv',
        downloadLink: 'Download sample csv template.',
      },
    },
  },
  {
    id: 3,
    title: 'Create Bulk SMS',
    description:
      'Easily create and send impactful campaigns with Squad by combining saved contacts and templates. Deliver instantly for real-time engagement or schedule for later to match your audience\'s needs. Plan, personalize, and execute campaigns that drive results—effortlessly.',
    uiCard: {
      type: 'bulk-sms',
      data: {
        estimatedCost: 'N12,831',
        totalRecipient: '750',
        pages: '2',
        campaignMessage:
          'Hello New User, Welcome to Squad, your new platform. This weekend only, enjoy an exclusive 20% discount on all your purchases when you pay with Squad. No promo code needed—just buy goods from us and your discount is automatically applied. Offer valid from 12:00 AM on Saturday up until 11:59 PM on Sunday. We\'ve got you covered. Squad.',
        deliveryTiming: 'Instant Delivery',
      },
    },
  },
];
