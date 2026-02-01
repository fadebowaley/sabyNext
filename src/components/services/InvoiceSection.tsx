'use client';

import ServiceFeatureSection from './ServiceFeatureSection';
import ServiceStepper from './ServiceStepper';
import { INVOICE_CONTENT } from './services.constants';

export default function InvoiceSection() {
  return (
    <ServiceFeatureSection
      headline={{
        parts: [
          'Detailed and easy ',
          INVOICE_CONTENT.headline.highlight,
          ' system designed for your business',
        ],
        highlightIndex: 1,
        highlightWord: INVOICE_CONTENT.headline.highlight,
        highlightOnOwnLine: false,
      }}
      description={INVOICE_CONTENT.description}
      image={INVOICE_CONTENT.image}
      layout="text-right"
    >
      <ServiceStepper steps={INVOICE_CONTENT.steps} />
    </ServiceFeatureSection>
  );
}
