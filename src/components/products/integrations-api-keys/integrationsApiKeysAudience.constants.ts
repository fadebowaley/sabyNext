export interface AudienceCard {
  id: string;
  title: string;
  description: string;
  href: string;
  imageAlt: string;
}

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    id: 'developers',
    title: 'For Developers',
    description:
      'Build world-class integrations with our intuitive API platform. Developers can integrate with multiple services and test in sandbox environment.',
    href: '/developers/integrations-api',
    imageAlt: 'Developers working together in a collaborative space',
  },
  {
    id: 'businesses',
    title: 'For Businesses',
    description:
      'Connect your business systems with popular services. Automate workflows and integrate with WhatsApp, Telegram, Google, and hundreds of other platforms.',
    href: '/developers/integrations-api',
    imageAlt: 'Business team working together in modern office',
  },
];

export const AUDIENCE_SECTION = {
  heading: 'Suitable for developers and businesses',
};
