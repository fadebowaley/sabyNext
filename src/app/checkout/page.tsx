"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import Footer from "@/components/footer/Footer";
import { Container, Section } from "@/components/ui";
import OrderSummary, { OrderDetails } from "@/components/payment/OrderSummary";
import BillingInfo, {
  BillingInformation,
} from "@/components/payment/BillingInfo";
import PaymentMethodManager from "@/components/payment/PaymentMethodManager";

const PLANS = {
  foundation: { name: "Foundation", price: 29, nodes: 3 },
  growth: { name: "Growth", price: 99, nodes: 15 },
  enterprise: { name: "Enterprise", price: 299, nodes: 9999 },
};

function CheckoutPageInner() {
  const searchParams = useSearchParams();
  const planId = (searchParams?.get("plan") || "growth") as keyof typeof PLANS;
  const plan = PLANS[planId] || PLANS.growth;

  const [billingInfo, setBillingInfo] = useState<BillingInformation>({
    email: "",
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingZip: "",
    billingCountry: "",
  });

  const [selectedCardId, setSelectedCardId] = useState("card_1");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const orderDetails: OrderDetails = {
    planName: plan.name,
    planPrice: plan.price,
    billingPeriod: "monthly",
    nodes: plan.nodes,
    addOns: [],
  };

  const handleCompletePayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      // Validate billing info
      if (!billingInfo.email || !billingInfo.billingAddress) {
        throw new Error("Please fill in all billing information");
      }

      // Simulate payment processing
      const response = await fetch("/api/payment/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          cardId: selectedCardId,
          billingInfo,
        }),
      });

      if (!response.ok) {
        throw new Error("Payment processing failed");
      }

      const data = await response.json();
      window.location.href = data.redirectUrl || "/checkout/success";
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationBar />
      <div className="h-16 lg:h-20" />

      <Section className="py-12 md:py-16">
        <Container>
          <div className="mb-8">
            <motion.h1
              className="title-russo-h1 text-3xl md:text-4xl font-bold text-[var(--color-text-primary)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}>
              Complete Your Purchase
            </motion.h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Billing Info */}
              <BillingInfo onBillingInfoChange={setBillingInfo} />

              {/* Payment Method */}
              <PaymentMethodManager
                selectedCardId={selectedCardId}
                onCardSelect={setSelectedCardId}
              />

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-700">{error}</p>
                </motion.div>
              )}

              {/* Complete Payment Button */}
              <motion.button
                onClick={handleCompletePayment}
                disabled={isProcessing || !billingInfo.email}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-all text-lg">
                {isProcessing
                  ? "Processing Payment..."
                  : `Complete Payment - $${orderDetails.planPrice.toFixed(2)}`}
              </motion.button>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 text-center text-sm text-[var(--color-text-muted)]">
                <div>🔒 Secure</div>
                <div>💳 PCI DSS</div>
                <div>✓ Verified</div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div>
              <OrderSummary order={orderDetails} />
            </div>
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <CheckoutPageInner />
    </Suspense>
  );
}
