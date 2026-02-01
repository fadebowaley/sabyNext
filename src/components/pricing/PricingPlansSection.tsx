import { Container, Section } from '@/components/ui';

const PRIMARY_PLANS = [
  {
    title: 'Payment Link',
    subtitle: 'Local Transaction',
    price: '1.2% per transaction',
    items: [
      'No setup cost.',
      'Accept Mastercard, Visa, USSD, and bank transfer.',
      'Fees are capped at NGN 1,500.',
    ],
  },
  {
    title: 'Payment Link',
    subtitle: 'International Transaction',
    price: '3.9% per transaction (over $100)',
    items: [
      'Transactions below 50 dollars will be charged $2.50.',
      'Transactions between 50 and 100 dollars will be charged $5.00.',
      'Transactions over 100 dollars will be charged 3.9%.',
    ],
  },
];

const SECONDARY_PLANS = [
  {
    title: 'Virtual Account',
    price: '0.25% per transaction',
    items: [
      'No setup cost.',
      'Receive payments to virtual account.',
      'Fees per transaction capped at NGN 1,000.',
    ],
  },
  {
    title: 'Transfer Service',
    price: 'From ₦8 - ₦40',
    items: [
      'No setup cost.',
      'Make transfers to any financial institution in Nigeria.',
    ],
  },
  {
    title: 'Airtime, Data, SMS',
    price: '',
    items: [
      '2% discount on all airtime purchase.',
      'Covers MTN, Airtel, Glo, 9mobile.',
      'Quick recharge, zero extra charges.',
    ],
  },
];

export default function PricingPlansSection() {
  return (
    <Section padding="lg" background="white">
      <Container>
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="hero-title-saby mx-auto text-center">
            Affordably priced to fuel your growth
          </h2>
          <p className="hero-lead-saby text-text-muted mx-auto">
            We provide competitive pricing for businesses of all sizes, from small
            and medium enterprises to large corporations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PRIMARY_PLANS.map((plan) => (
            <div
              key={plan.subtitle}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
                  %
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-800">{plan.title}</div>
                  <div className="text-xs text-gray-500">{plan.subtitle}</div>
                </div>
              </div>
              <div className="text-2xl font-semibold text-gray-900 mb-4">{plan.price}</div>
              <ul className="space-y-2 text-sm text-gray-600">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-4 w-4 rounded-full border border-gray-300 flex items-center justify-center text-[10px]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SECONDARY_PLANS.map((plan) => (
            <div
              key={plan.title}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-600">
                  %
                </div>
                <div className="text-sm font-semibold text-gray-800">{plan.title}</div>
              </div>
              {plan.price && (
                <div className="text-2xl font-semibold text-gray-900 mb-4">{plan.price}</div>
              )}
              <ul className="space-y-2 text-sm text-gray-600">
                {plan.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-4 w-4 rounded-full border border-gray-300 flex items-center justify-center text-[10px]">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
