"use client";

import { motion } from "framer-motion";

export interface OrderDetails {
  planName: string;
  planPrice: number;
  billingPeriod: "monthly" | "yearly";
  nodes: number;
  addOns: string[];
  taxRate?: number;
}

interface OrderSummaryProps {
  order: OrderDetails;
}

export default function OrderSummary({ order }: OrderSummaryProps) {
  const subtotal = order.planPrice;
  const tax = subtotal * (order.taxRate || 0.1);
  const total = subtotal + tax;

  const billingText =
    order.billingPeriod === "yearly"
      ? `1 year (${(order.planPrice * 12).toFixed(2)}/year)`
      : "1 month";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-xl p-6 md:p-8 shadow-sm sticky top-24 lg:static">
      <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-6">
        Order Summary
      </h3>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <p className="text-sm text-[var(--color-text-muted)] mb-1">Plan</p>
        <p className="text-xl font-bold text-[var(--color-text-primary)]">
          {order.planName}
        </p>
        <p className="text-sm text-[var(--color-text-muted)] mt-2">
          {order.nodes} nodes •{" "}
          {order.billingPeriod === "yearly" ? "Annual" : "Monthly"} billing
        </p>
      </div>

      <div className="space-y-3 pb-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <span className="text-sm text-[var(--color-text-muted)]">
            Subtotal
          </span>
          <span className="font-semibold text-[var(--color-text-primary)]">
            ${subtotal.toFixed(2)}
          </span>
        </div>

        {order.addOns.length > 0 && (
          <div className="text-sm">
            <div className="text-[var(--color-text-muted)] mb-2">Add-ons:</div>
            <div className="ml-2 space-y-1 text-[var(--color-text-muted)]">
              {order.addOns.map((addon) => (
                <p key={addon}>• {addon}</p>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center">
          <span className="text-sm text-[var(--color-text-muted)]">
            Tax (estimated)
          </span>
          <span className="font-semibold text-[var(--color-text-primary)]">
            +${tax.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="py-6">
        <div className="flex justify-between items-baseline mb-2">
          <span className="text-sm font-semibold text-[var(--color-text-primary)]">
            Total
          </span>
          <div className="text-right">
            <p className="text-3xl font-bold text-[var(--color-primary)]">
              ${total.toFixed(2)}
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">
              for {billingText}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
        <p className="text-sm text-green-700 font-semibold">
          ✓ Secure payment • Auto-renews on{" "}
          {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
        </p>
      </div>

      <p className="text-xs text-[var(--color-text-muted)] text-center">
        You can cancel or modify your plan anytime
      </p>
    </motion.div>
  );
}
