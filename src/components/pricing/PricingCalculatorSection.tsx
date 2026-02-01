import { Container, Section } from '@/components/ui';

const TABS = ['Payment Links', 'Virtual Account'];

export default function PricingCalculatorSection() {
  return (
    <Section className="bg-black text-white" padding="md">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <h2 className="title-russo-h2 text-2xl md:text-3xl font-semibold">Pricing Calculator</h2>
          <p className="text-sm md:text-base text-white/80">
            Curious about the cost of using Saby? Input any amount to see your estimate.
          </p>
        </div>

        <div className="max-w-3xl mx-auto mt-10">
          <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-wide text-white/70">
            {TABS.map((tab, index) => (
              <span
                key={tab}
                className={index === 0 ? 'text-white' : 'text-white/50'}
              >
                {tab}
              </span>
            ))}
          </div>
          <div className="mt-2 h-0.5 w-full bg-white/10">
            <div className="h-0.5 w-24 bg-pink-600" />
          </div>

          <div className="mt-8 space-y-5">
            <div className="bg-white text-gray-900 rounded-2xl px-6 py-5 shadow-lg border border-white/20">
              <div className="text-xs font-semibold text-gray-500">IF YOUR CUSTOMER PAYS</div>
              <div className="mt-3 flex items-center justify-between text-2xl font-semibold">
                <div className="flex items-center gap-2 text-gray-800">
                  <span className="text-base font-medium">NGN</span>
                  <span className="text-gray-400">▾</span>
                </div>
                <span>500</span>
              </div>
            </div>

            <div className="bg-white text-gray-900 rounded-2xl px-6 py-5 shadow-lg border border-white/20 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-semibold text-gray-500">WE WILL SETTLE YOU</div>
                <div className="mt-2 text-xl font-semibold">NGN 494.00</div>
              </div>
              <div className="md:text-right">
                <div className="text-xs font-semibold text-gray-500">SABY FEES (1.20%)</div>
                <div className="mt-2 text-xl font-semibold">NGN 6.00</div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}