export interface AudienceCard {
  id: string;
  title: string;
  description: string;
  href: string;
  imageAlt: string;
}

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    id: 'large-businesses',
    title: 'For Large businesses',
    description:
      'Leverage our automated payment solutions for your extensive collections across Africa and beyond. Large businesses can integrate this API.',
    href: '/developers/transfer-api',
    imageAlt: 'Large businesses team working together in modern office',
  },
  {
    id: 'developers',
    title: 'For Developers',
    description:
      'Build world-class business solutions with our intuitive payment APIs. Developers can integrate our API and test it in sandbox environment.',
    href: '/developers/transfer-api',
    imageAlt: 'Developers working together in a collaborative space',
  },
];

export const AUDIENCE_SECTION = {
  heading: 'Suitable for large businesses and developers',
};
