"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Container, Section } from "@/components/ui";

interface CalculatorState {
  nodes: number;
  reportingFrequency: "monthly" | "weekly" | "daily";
  addOns: {
    paymentsHub: boolean;
    aiIntelligence: boolean;
    workflows: boolean;
  };
  billingPeriod: "monthly" | "yearly";
}

const CALCULATOR_CONFIG = {
  basePrice: 29,
  nodePrice: 5,
  yearlyDiscount: 0.2,
  addOns: {
    paymentsHub: 20,
    aiIntelligence: 30,
    workflows: 15,
  },
};

export default function PricingCalculator() {
  const [state, setState] = useState<CalculatorState>({
    nodes: 5,
    reportingFrequency: "monthly",
    addOns: {
      paymentsHub: false,
      aiIntelligence: false,
      workflows: false,
    },
    billingPeriod: "monthly",
  });

  const calculation = useMemo(() => {
    const basePrice = CALCULATOR_CONFIG.basePrice;
    const nodesCost = (state.nodes - 3) * CALCULATOR_CONFIG.nodePrice;
    const addOnsCost =
      (state.addOns.paymentsHub ? CALCULATOR_CONFIG.addOns.paymentsHub : 0) +
      (state.addOns.aiIntelligence
        ? CALCULATOR_CONFIG.addOns.aiIntelligence
        : 0) +
      (state.addOns.workflows ? CALCULATOR_CONFIG.addOns.workflows : 0);

    const subtotal = basePrice + nodesCost + addOnsCost;
    const frequencyMultiplier =
      state.reportingFrequency === "weekly"
        ? 1.15
        : state.reportingFrequency === "daily"
          ? 1.3
          : 1;
    const monthlyPrice = subtotal * frequencyMultiplier;

    let finalPrice = monthlyPrice;
    if (state.billingPeriod === "yearly") {
      finalPrice = monthlyPrice * 12 * (1 - CALCULATOR_CONFIG.yearlyDiscount);
    }

    return {
      basePrice,
      nodesCost,
      addOnsCost,
      subtotal,
      frequencyMultiplier,
      monthlyPrice,
      finalPrice,
      yearlyMonthlyEquivalent:
        state.billingPeriod === "yearly" ? finalPrice / 12 : monthlyPrice,
    };
  }, [state]);

  return (
    <Section
      id="pricing-calculator"
      className="py-16 md:py-20 lg:py-24 bg-gray-50">
      <Container>
        <div className="text-center mb-12">
          <motion.h2
            className="title-russo-h2 text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            Customize Your Plan
          </motion.h2>
          <motion.p
            className="text-lg text-[var(--color-text-muted)]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}>
            Adjust the sliders and checkboxes to see your custom pricing in
            real-time
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Inputs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
            {/* Nodes Slider */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                Organizational Nodes
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="3"
                  max="100"
                  value={state.nodes}
                  onChange={(e) =>
                    setState({ ...state, nodes: parseInt(e.target.value) })
                  }
                  className="flex-1 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-[var(--color-primary)]"
                />
                <span className="text-lg font-bold text-[var(--color-primary)] w-12 text-right">
                  {state.nodes}
                </span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] mt-2">
                Diocese, zone, parish, department, etc.
              </p>
            </div>

            {/* Reporting Frequency */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                Reporting Frequency
              </label>
              <div className="space-y-2">
                {(["monthly", "weekly", "daily"] as const).map((freq) => (
                  <label
                    key={freq}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="frequency"
                      value={freq}
                      checked={state.reportingFrequency === freq}
                      onChange={() =>
                        setState({ ...state, reportingFrequency: freq })
                      }
                      className="w-4 h-4 cursor-pointer accent-[var(--color-primary)]"
                    />
                    <span className="text-sm font-medium text-[var(--color-text-primary)] capitalize">
                      {freq} Reporting
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                Additional Modules
              </label>
              <div className="space-y-2">
                {[
                  {
                    key: "paymentsHub",
                    label: "Payments Hub",
                    price: CALCULATOR_CONFIG.addOns.paymentsHub,
                  },
                  {
                    key: "aiIntelligence",
                    label: "AI Intelligence",
                    price: CALCULATOR_CONFIG.addOns.aiIntelligence,
                  },
                  {
                    key: "workflows",
                    label: "Workflows & Approvals",
                    price: CALCULATOR_CONFIG.addOns.workflows,
                  },
                ].map(({ key, label, price }) => (
                  <label
                    key={key}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={state.addOns[key as keyof typeof state.addOns]}
                      onChange={(e) =>
                        setState({
                          ...state,
                          addOns: { ...state.addOns, [key]: e.target.checked },
                        })
                      }
                      className="w-4 h-4 cursor-pointer accent-[var(--color-primary)]"
                    />
                    <span className="text-sm font-medium text-[var(--color-text-primary)] flex-1">
                      {label}
                    </span>
                    <span className="text-sm font-semibold text-[var(--color-primary)]">
                      +${price}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Billing Period */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                  Billing Period
                </span>
                <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                  {(["monthly", "yearly"] as const).map((period) => (
                    <button
                      key={period}
                      onClick={() =>
                        setState({ ...state, billingPeriod: period })
                      }
                      className={`px-3 py-1.5 text-sm font-semibold rounded transition-all ${
                        state.billingPeriod === period
                          ? "bg-white text-[var(--color-primary)] shadow-sm"
                          : "text-[var(--color-text-muted)]"
                      }`}>
                      {period === "monthly" ? "Monthly" : "Yearly"}
                    </button>
                  ))}
                </div>
              </div>
              {state.billingPeriod === "yearly" && (
                <p className="text-xs text-green-600 mt-2 font-semibold">
                  ✓ Save 20% with annual billing
                </p>
              )}
            </div>
          </motion.div>

          {/* Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-between">
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
              <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-6">
                Your Plan
              </h3>

              <div className="space-y-3 pb-6 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[var(--color-text-muted)]">
                    Base Price
                  </span>
                  <span className="font-semibold text-[var(--color-text-primary)]">
                    ${calculation.basePrice.toFixed(2)}
                  </span>
                </div>
                {calculation.nodesCost > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--color-text-muted)]">
                      Nodes ({state.nodes} × ${CALCULATOR_CONFIG.nodePrice})
                    </span>
                    <span className="font-semibold text-[var(--color-text-primary)]">
                      +${calculation.nodesCost.toFixed(2)}
                    </span>
                  </div>
                )}
                {calculation.addOnsCost > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--color-text-muted)]">
                      Add-ons
                    </span>
                    <span className="font-semibold text-[var(--color-text-primary)]">
                      +${calculation.addOnsCost.toFixed(2)}
                    </span>
                  </div>
                )}
                {calculation.frequencyMultiplier > 1 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[var(--color-text-muted)]">
                      {state.reportingFrequency === "weekly"
                        ? "Weekly"
                        : "Daily"}{" "}
                      Reporting
                    </span>
                    <span className="font-semibold text-[var(--color-text-primary)]">
                      +
                      {((calculation.frequencyMultiplier - 1) * 100).toFixed(0)}
                      %
                    </span>
                  </div>
                )}
              </div>

              <div className="py-6 space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-[var(--color-text-muted)]">
                    {state.billingPeriod === "yearly"
                      ? "Monthly (annual)"
                      : "Monthly"}
                  </span>
                  <span className="text-2xl md:text-3xl font-bold text-[var(--color-primary)]">
                    ${calculation.yearlyMonthlyEquivalent.toFixed(2)}
                  </span>
                  <span className="text-sm text-[var(--color-text-muted)]">
                    /month
                  </span>
                </div>

                {state.billingPeriod === "yearly" && (
                  <div className="text-sm text-[var(--color-text-muted)] text-right">
                    ${calculation.finalPrice.toFixed(2)}/year
                  </div>
                )}
              </div>

              <button className="w-full py-3 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors">
                Get Started
              </button>
            </div>

            {/* Trust Badge */}
            <div className="mt-6 text-center">
              <p className="text-sm text-[var(--color-text-muted)]">
                🔒 Secure • No credit card required • Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
