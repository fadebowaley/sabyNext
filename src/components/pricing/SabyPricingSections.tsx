'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Button, Card, Container, Heading, Section, Text } from '@/components/ui';
import { useEffect } from 'react';

const PRICING_PHILOSOPHY = [
  {
    title: 'Organizational structure',
    description: 'Scale by nodes (parish, zone, diocese, department).',
  },
  {
    title: 'Operational scope',
    description: 'Enable modules as your operations mature.',
  },
  {
    title: 'Reporting frequency',
    description: 'Monthly, weekly, daily, or custom reporting cycles.',
  },
  {
    title: 'Ingestion channels',
    description: 'Portal, WhatsApp, Telegram, email, mobile, APIs.',
  },
  {
    title: 'Intelligence & governance',
    description: 'Compliance controls and AI insights when you need them.',
  },
];

const DEFAULT_CALCULATOR_DATA = {
  yearlyDiscount: 0.2,
  nodePrice: 5,
  tiers: [
    {
      id: 'foundation',
      name: 'Foundation',
      tag: 'Starter orgs',
      monthlyMin: 29,
      monthlyMax: 39,
      highlight: false,
      bestFor: 'Replacing spreadsheets and manual reporting.',
      includedNodes: 3,
      included: [
        'Up to 3 organizational nodes',
        'Monthly reporting',
        'Data Studio, Data Hub, Reports & Storage',
        'Identity & Access (basic)',
        'Compliance Calendar (basic)',
        'Portal-based ingestion (self-service)',
        'Standard support',
      ],
      notIncluded: ['Payments Hub', 'Workflows & Approvals', 'AI Intelligence'],
      cta: { label: 'Start Foundation', href: '/signup' },
      accent: 'bg-[#FCE7F3] text-[#B20A57]',
    },
    {
      id: 'growth',
      name: 'Growth',
      tag: 'Multi-branch',
      monthlyMin: 99,
      monthlyMax: 149,
      highlight: true,
      bestFor: 'Accountability across multi-branch teams.',
      includedNodes: 15,
      included: [
        'Up to 15 organizational nodes',
        'Monthly + weekly reporting',
        'Everything in Foundation',
        'Workflows & Approvals',
        'Compliance Calendar (full)',
        'Communication Hub (emails + chat apps)',
        'Payments Hub (collections only)',
        'Multiple ingestion channels (limited)',
        'Prebuilt operational reports',
      ],
      notIncluded: ['Advanced AI Intelligence', 'Remittances & returns', 'Ecommerce'],
      cta: { label: 'Start Growth', href: '/signup' },
      accent: 'bg-[#E8F3FC] text-[#1B4B8D]',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tag: 'Dioceses + federations',
      monthlyMin: 299,
      monthlyMax: 499,
      highlight: false,
      bestFor: 'Operations at scale with governance and insight.',
      includedNodes: 9999,
      included: [
        'Unlimited organizational nodes',
        'Any reporting frequency (monthly, weekly, daily)',
        'Payments Hub (collections, remittances, returns)',
        'SABY Intelligence (AI insights & Q&A)',
        'Advanced workflows',
        'All ingestion channels',
        'Audit & compliance controls',
        'Full hierarchy & isolation',
        'Priority support',
      ],
      notIncluded: [],
      cta: { label: 'Talk to Sales', href: '/contact' },
      accent: 'bg-[#E6FAE9] text-[#166534]',
    },
  ],
  frequencies: [
    { id: 'monthly', label: 'Monthly reporting', multiplier: 1.0 },
    { id: 'weekly', label: 'Weekly reporting', multiplier: 1.3 },
    { id: 'daily', label: 'Daily reporting', multiplier: 1.8 },
  ],
  channels: [
    { id: 'whatsapp', label: 'WhatsApp', price: 25 },
    { id: 'telegram', label: 'Telegram', price: 15 },
    { id: 'webhook', label: 'Webhooks / API', price: 25 },
    { id: 'mobile', label: 'Mobile app ingestion', price: 20 },
    { id: 'email', label: 'Email ingestion', price: 10 },
  ],
  addons: {
    workflow: { id: 'workflow', label: 'Workflows & approvals', price: 30 },
    templates: { id: 'templates', label: 'Module templates', price: 20 },
    ai: [
      { id: 'none', label: 'No AI', price: 0 },
      { id: 'starter', label: 'Starter', price: 50 },
      { id: 'advanced', label: 'Advanced', price: 120 },
    ],
  },
};

const ADD_ONS = [
  {
    title: 'Additional organizational nodes',
    price: '$5 – $10 per node / month',
    description: 'Charged per organization, not per user.',
  },
  {
    title: 'Reporting frequency',
    price: 'Weekly +$20 / month, Daily +$50 / month',
    description: 'Custom frequency is usage-based.',
  },
  {
    title: 'Module templates (100+)',
    price: 'Included in Growth & Enterprise, Foundation +$20 / month',
    description: 'Use ready-made templates to standardize operations.',
  },
  {
    title: 'Workflows & approvals',
    price: 'Included in Growth & Enterprise, Foundation +$30 / month',
    description: 'Automate approvals without extra seats.',
  },
  {
    title: 'SABY Intelligence (AI)',
    price: 'Starter AI $50 / month, Advanced AI $120 / month',
    description: 'Governance insights, Q&A, anomaly alerts.',
  },
  {
    title: 'Payments processing',
    price: '0.5% – 1% per transaction, or $0.10 per transaction',
    description: 'Provider fees passed through separately.',
  },
];

const INGESTION_CHANNELS = [
  { channel: 'Portal (self-service)', price: 'Included' },
  ...DEFAULT_CALCULATOR_DATA.channels.map((channel) => ({
    channel: channel.label,
    price: `$${channel.price} / month`,
  })),
];

const formatCurrency = (value: number) =>
  `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

const formatRange = (min: number, max: number) => {
  if (min === max) return formatCurrency(min);
  return `${formatCurrency(min)} – ${formatCurrency(max)}`;
};

export function SabyPricingHero() {
  return (
    <Section padding="xl" background="soft" className="relative overflow-hidden">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-1 text-xs font-semibold text-gray-600">
              Pricing built for organizational complexity
            </div>
            <Heading level={1} className="mt-5 text-h2 md:text-display text-text">
              Pricing that scales with structure, not seats.
            </Heading>
            <Text variant="body-lg" color="muted" className="mt-4 max-w-xl">
              Pay for the operational reality of your organization — structure, modules,
              reporting frequency, ingestion channels, and intelligence.
            </Text>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Start small', 'Expand naturally', 'Governance-ready'].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-600 shadow-sm"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as="link" href="/signup" size="lg">
                Start with Foundation
              </Button>
              <Button as="link" href="/contact" variant="secondary" size="lg">
                Talk to Sales
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 right-0 h-24 w-24 rounded-full bg-[#FCE7F3] blur-2xl" />
            <div className="absolute -bottom-6 left-4 h-20 w-20 rounded-full bg-[#E8F3FC] blur-2xl" />
            <Card className="relative border-gray-200 bg-white">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    You pay for
                  </p>
                  <ul className="mt-3 space-y-3 text-sm text-gray-700">
                    {PRICING_PHILOSOPHY.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                          ✓
                        </span>
                        <div>
                          <p className="font-semibold text-gray-800">{item.title}</p>
                          <p className="text-xs text-gray-500">{item.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Pricing promise
                  </p>
                  <p className="mt-2 text-sm text-gray-700">
                    No per-user fees. You only pay for organizational clarity,
                    accountability, and intelligence.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function PricingPhilosophySection() {
  return (
    <Section padding="lg" background="white">
      <Container>
        <div className="max-w-3xl">
          <Heading level={2} className="text-h2">
            How SABY pricing works
          </Heading>
          <Text variant="body" color="muted" className="mt-3">
            SABY scales with how your organization operates. You choose a tier and add
            only the modules, channels, and frequency you need.
          </Text>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRICING_PHILOSOPHY.map((item) => (
            <Card key={item.title} className="h-full">
              <div className="text-sm font-semibold text-gray-800">{item.title}</div>
              <Text variant="body-sm" color="muted" className="mt-2">
                {item.description}
              </Text>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function PricingTiersSection() {
  const [calculatorData, setCalculatorData] = useState(DEFAULT_CALCULATOR_DATA);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const tiers = calculatorData.tiers;
  const yearlyDiscount = calculatorData.yearlyDiscount;

  useEffect(() => {
    const loadPricing = async () => {
      try {
        const response = await fetch('/data/pricingCalculatorData.json', { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        setCalculatorData(data);
      } catch {
        // fallback to defaults on error
      }
    };

    loadPricing();
  }, []);

  return (
    <Section padding="lg" background="soft">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Heading level={2} className="text-h2">
              Pricing tiers for every organization
            </Heading>
            <Text variant="body" color="muted" className="mt-3">
              Choose a tier that matches your structure today. Expand with add-ons as
              governance and intelligence needs grow.
            </Text>
          </div>
          <Link
            href="/contact"
            className="text-sm font-semibold text-[#0B1A2B] underline underline-offset-4"
          >
            See enterprise customization
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full border border-gray-200 bg-white p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`rounded-full px-4 py-2 transition ${
                billingCycle === 'monthly'
                  ? 'bg-[#0B1A2B] text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`rounded-full px-4 py-2 transition ${
                billingCycle === 'yearly'
                  ? 'bg-[#0B1A2B] text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
            </button>
          </div>
          <span className="rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#B20A57]">
            Save 20% on yearly plans
          </span>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={`relative flex h-full flex-col gap-6 border-2 ${
                tier.highlight ? 'border-[#E10057] shadow-lg' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {tier.tag}
                  </p>
                  <h3 className="title-russo-h3 mt-2 text-xl font-semibold text-gray-900">
                    {tier.name}
                  </h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tier.accent}`}>
                  {tier.highlight ? 'Most popular' : 'Tier'}
                </span>
              </div>
              <div>
                <div className="text-3xl font-semibold text-gray-900">
                  {billingCycle === 'monthly'
                    ? formatRange(tier.monthlyMin, tier.monthlyMax)
                    : formatRange(
                        Math.round(tier.monthlyMin * (1 - yearlyDiscount)),
                        Math.round(tier.monthlyMax * (1 - yearlyDiscount))
                      )}
                <span className="text-sm font-medium text-gray-500">
                  {billingCycle === 'monthly' ? ' / month' : ' / month (billed yearly)'}
                </span>
                </div>
                <Text variant="body-sm" color="muted" className="mt-2">
                  Best for: {tier.bestFor}
                </Text>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Included
                </p>
                <ul className="mt-3 space-y-2 text-sm text-gray-700">
                  {tier.included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gray-100 text-[10px] font-semibold text-gray-600">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {tier.notIncluded.length > 0 && (
                <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Not included
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-gray-600">
                    {tier.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full border border-gray-300 text-[10px] font-semibold text-gray-500">
                          ✕
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-auto">
                <Button as="link" href={tier.cta.href} size="lg" className="w-full">
                  {tier.cta.label}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function PricingEstimatorSection() {
  const [calculatorData, setCalculatorData] = useState(DEFAULT_CALCULATOR_DATA);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [tierId, setTierId] = useState('growth');
  const [nodes, setNodes] = useState(10);
  const [frequencyId, setFrequencyId] = useState('weekly');
  const [selectedChannels, setSelectedChannels] = useState<string[]>(['whatsapp', 'email']);
  const [aiPack, setAiPack] = useState<'none' | 'starter' | 'advanced'>('none');
  const [workflowEnabled, setWorkflowEnabled] = useState(false);
  const [templatesEnabled, setTemplatesEnabled] = useState(false);

  const tiers = calculatorData.tiers;
  const frequencies = calculatorData.frequencies;
  const channels = calculatorData.channels;
  const addons = calculatorData.addons;
  const yearlyDiscount = calculatorData.yearlyDiscount;
  const nodePrice = calculatorData.nodePrice;

  useEffect(() => {
    const loadPricing = async () => {
      try {
        const response = await fetch('/data/pricingCalculatorData.json', { cache: 'no-store' });
        if (!response.ok) return;
        const data = await response.json();
        setCalculatorData(data);
      } catch {
        // fallback to defaults on error
      }
    };

    loadPricing();
  }, []);

  const tier = tiers.find((item) => item.id === tierId) ?? tiers[1] ?? tiers[0];
  const frequency =
    frequencies.find((item) => item.id === frequencyId) ?? frequencies[0];

  const breakdown = useMemo(() => {
    const basePrice = tier.monthlyMax;
    const includedNodes = tier.includedNodes;
    const hasUnlimitedNodes = includedNodes >= 9999;
    const extraNodes = hasUnlimitedNodes ? 0 : Math.max(0, nodes - includedNodes);
    const nodesCost = extraNodes * nodePrice;
    const channelCost = channels.reduce(
      (sum, channel) => (selectedChannels.includes(channel.id) ? sum + channel.price : sum),
      0
    );

    const workflowCost =
      tier.id === 'foundation' && workflowEnabled ? addons.workflow.price : 0;
    const templatesCost =
      tier.id === 'foundation' && templatesEnabled ? addons.templates.price : 0;
    const selectedAi = addons.ai.find((option) => option.id === aiPack);
    const aiCost = tier.id === 'enterprise' ? 0 : selectedAi?.price ?? 0;

    const baseSubtotal = basePrice + nodesCost;
    const frequencyAdjusted = baseSubtotal * frequency.multiplier;
    const monthlyTotal = frequencyAdjusted + channelCost + workflowCost + templatesCost + aiCost;
    const yearlyTotal = monthlyTotal * 12 * (1 - yearlyDiscount);

    return {
      basePrice,
      nodesCost,
      extraNodes,
      channelCost,
      workflowCost,
      templatesCost,
      aiCost,
      monthlyTotal,
      yearlyTotal,
    };
  }, [
    tier,
    nodes,
    frequency,
    selectedChannels,
    workflowEnabled,
    templatesEnabled,
    aiPack,
  ]);

  const toggleChannel = (id: string) => {
    setSelectedChannels((prev) =>
      prev.includes(id) ? prev.filter((channel) => channel !== id) : [...prev, id]
    );
  };

  return (
    <Section padding="lg" background="white">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Heading level={2} className="text-h2">
              Pricing calculator
            </Heading>
            <Text variant="body" color="muted" className="mt-3">
              Build a quick estimate based on structure, reporting frequency, channels,
              and add-ons. Estimates use the upper bound of each tier range.
            </Text>

            <div className="mt-8 space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Tier
                  </label>
                  <select
                    value={tierId}
                    onChange={(event) => setTierId(event.target.value)}
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm"
                  >
                  {tiers.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Organizational nodes
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={nodes}
                    onChange={(event) => setNodes(Number(event.target.value))}
                    className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    {tier.includedNodes >= 9999
                      ? `${tier.name} includes unlimited nodes.`
                      : `${tier.name} includes ${tier.includedNodes} nodes. Extra nodes billed at $${nodePrice}/mo.`}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Reporting frequency
                </label>
                <div className="mt-2 grid gap-3 sm:grid-cols-3">
                  {frequencies.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFrequencyId(item.id)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition ${
                        frequencyId === item.id
                          ? 'border-[#E10057] bg-[#FCE7F3] text-[#B20A57]'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-semibold">{item.label}</div>
                      <div className="text-xs text-gray-500">Multiplier {item.multiplier}x</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Ingestion channels
                </label>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {channels.map((channel) => (
                    <label
                      key={channel.id}
                      className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm"
                    >
                      <span>{channel.label}</span>
                      <span className="text-gray-500">${channel.price}/mo</span>
                      <input
                        type="checkbox"
                        checked={selectedChannels.includes(channel.id)}
                        onChange={() => toggleChannel(channel.id)}
                        className="ml-3"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Add-ons
                </label>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm ${
                      tier.id !== 'foundation' ? 'opacity-70' : ''
                    }`}
                  >
                    <span>Workflows & approvals</span>
                    <span className="text-gray-500">
                      {tier.id === 'foundation' ? `$${addons.workflow.price}/mo` : 'Included'}
                    </span>
                    <input
                      type="checkbox"
                      checked={workflowEnabled}
                      onChange={(event) => setWorkflowEnabled(event.target.checked)}
                      disabled={tier.id !== 'foundation'}
                      className="ml-3"
                    />
                  </label>
                  <label
                    className={`flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm ${
                      tier.id !== 'foundation' ? 'opacity-70' : ''
                    }`}
                  >
                    <span>Module templates</span>
                    <span className="text-gray-500">
                      {tier.id === 'foundation' ? `$${addons.templates.price}/mo` : 'Included'}
                    </span>
                    <input
                      type="checkbox"
                      checked={templatesEnabled}
                      onChange={(event) => setTemplatesEnabled(event.target.checked)}
                      disabled={tier.id !== 'foundation'}
                      className="ml-3"
                    />
                  </label>
                  <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm">
                    <p className="font-medium text-gray-800">SABY Intelligence</p>
                    {tier.id === 'enterprise' && (
                      <p className="mt-1 text-xs text-gray-500">Included in Enterprise.</p>
                    )}
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  {addons.ai.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setAiPack(option.id as 'none' | 'starter' | 'advanced')}
                          className={`rounded-full border px-3 py-1 transition ${
                            aiPack === option.id
                              ? 'border-[#E10057] bg-[#FCE7F3] text-[#B20A57]'
                              : 'border-gray-200 text-gray-600 hover:text-gray-900'
                          } ${tier.id === 'enterprise' ? 'cursor-not-allowed opacity-60' : ''}`}
                          disabled={tier.id === 'enterprise'}
                        >
                      {option.id === 'none' ? option.label : `${option.label} ($${option.price})`}
                    </button>
                  ))}
                </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Card className="border-gray-200 bg-[#0B3442] text-white">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                Estimated total
              </p>
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`rounded-full px-3 py-1 ${
                    billingCycle === 'monthly' ? 'bg-white text-[#0B3442]' : 'text-white/70'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('yearly')}
                  className={`rounded-full px-3 py-1 ${
                    billingCycle === 'yearly' ? 'bg-white text-[#0B3442]' : 'text-white/70'
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
            <div className="mt-6 text-4xl font-semibold">
              {billingCycle === 'monthly'
                ? formatCurrency(Math.round(breakdown.monthlyTotal))
                : formatCurrency(Math.round(breakdown.yearlyTotal))}
              <span className="text-sm font-medium text-white/70">
                {billingCycle === 'monthly' ? ' / month' : ' / year'}
              </span>
            </div>
            <div className="mt-6 space-y-3 rounded-xl bg-white/10 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span>Base tier price</span>
                <span>{formatCurrency(breakdown.basePrice)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Extra nodes ({breakdown.extraNodes})</span>
                <span>{formatCurrency(breakdown.nodesCost)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Frequency multiplier</span>
                <span>{frequency.multiplier}x</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Ingestion channels</span>
                <span>{formatCurrency(breakdown.channelCost)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Add-ons</span>
                <span>{formatCurrency(breakdown.aiCost + breakdown.workflowCost + breakdown.templatesCost)}</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-white/70">
              Yearly pricing applies a 20% discount and is billed annually.
            </p>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

export function AddOnsSection() {
  return (
    <Section padding="lg" background="white">
      <Container>
        <div className="max-w-3xl">
          <Heading level={2} className="text-h2">
            Add-ons you can layer on as you grow
          </Heading>
          <Text variant="body" color="muted" className="mt-3">
            Upgrade only when you need more governance, channels, or intelligence.
          </Text>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ADD_ONS.map((addon) => (
            <Card key={addon.title} className="h-full">
              <div className="text-sm font-semibold text-gray-900">{addon.title}</div>
              <div className="mt-3 text-lg font-semibold text-gray-900">{addon.price}</div>
              <Text variant="body-sm" color="muted" className="mt-2">
                {addon.description}
              </Text>
            </Card>
          ))}
        </div>
        <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Ingestion channels (per organization)
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Mix and match channels based on how teams submit data.
              </p>
            </div>
            <Button as="link" href="/contact" variant="secondary" size="sm">
              Ask about custom bundles
            </Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {INGESTION_CHANNELS.map((channel) => (
              <div
                key={channel.channel}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm"
              >
                <span className="font-medium text-gray-800">{channel.channel}</span>
                <span className="text-gray-600">{channel.price}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function PricingEngineSection() {
  return (
    <Section padding="lg" background="soft">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Heading level={2} className="text-h2">
              Pricing engine, explained simply
            </Heading>
            <Text variant="body" color="muted" className="mt-3">
              Your monthly price is a combination of the base tier, frequency multiplier,
              ingestion channels, and any add-ons like AI or workflows.
            </Text>
            <div className="mt-6 space-y-3 text-sm text-gray-700">
              <p>Base tier price + extra nodes × frequency multiplier</p>
              <p>+ ingestion channel costs + AI + workflow + template add-ons</p>
            </div>
            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Example (Growth tier)
              </p>
              <div className="mt-3 text-sm text-gray-700">
                Base $149 · Weekly reporting (1.3x) · WhatsApp + Email
              </div>
              <div className="mt-4 text-2xl font-semibold text-gray-900">
                ≈ $228.70 / month
              </div>
            </div>
          </div>
          <Card className="border-gray-200 bg-[#0B3442] text-white">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
              Engineer-ready formula
            </p>
            <pre className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-white/90">
{`Total Monthly Price =
Base Tier Price
+ (Extra Nodes × Node Price)
× Frequency Multiplier
+ Ingestion Channels
+ AI Add-ons
+ Workflow Add-ons
+ Template Add-ons`}
            </pre>
            <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm text-white/90">
              Monthly = 1.0x · Weekly = 1.3x · Daily = 1.8x
            </div>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

export function PricingCtaSection() {
  return (
    <Section padding="lg" background="white">
      <Container>
        <div className="rounded-3xl border border-gray-200 bg-[#0B3442] px-8 py-10 text-white md:px-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <Heading level={2} className="text-h2 text-white">
                You don’t pay for users. You pay for clarity and intelligence.
              </Heading>
              <Text variant="body" color="white" className="mt-3 text-white/90">
                Start with one reporting cycle and expand as your organization grows.
              </Text>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button as="link" href="/signup" size="lg">
                Start with Foundation
              </Button>
              <Button as="link" href="/contact" variant="secondary" size="lg" className="bg-white text-gray-900">
                Talk to Sales
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
