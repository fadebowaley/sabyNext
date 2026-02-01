'use client';

import ServiceFeatureSection from './ServiceFeatureSection';
import { SETTLEMENTS_CONTENT } from './services.constants';

export default function SettlementsSection() {
  return (
    <ServiceFeatureSection
      headline={{
        parts: [
          'Establish flexible',
          SETTLEMENTS_CONTENT.headline.highlight,
          'to suit your',
          'business',
        ],
        highlightIndex: 1,
        highlightWord: SETTLEMENTS_CONTENT.headline.highlight,
        highlightOnOwnLine: true,
      }}
      description={SETTLEMENTS_CONTENT.description}
      image={SETTLEMENTS_CONTENT.image}
      layout="text-left"
    />
  );
}
