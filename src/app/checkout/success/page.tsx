"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import Footer from "@/components/footer/Footer";
import { Container, Section } from "@/components/ui";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />
      <div className="h-16 lg:h-20" />

      <Section className="py-20 md:py-24">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            {/* Success Icon */}
            <motion.div
              className="mb-8 flex justify-center"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}>
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-5xl">✓</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="title-russo-h1 text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}>
              Payment Successful!
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-xl text-[var(--color-text-muted)] mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}>
              Your plan is now active. A confirmation email has been sent to
              your inbox with your receipt and next steps.
            </motion.p>

            {/* Order Details Card */}
            <motion.div
              className="bg-gray-50 rounded-xl p-8 mb-12 text-left max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}>
              <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-4">
                Order Details
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">
                    Order ID:
                  </span>
                  <span className="font-semibold text-[var(--color-text-primary)]">
                    #ORD-2026-001234
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">Plan:</span>
                  <span className="font-semibold text-[var(--color-text-primary)]">
                    Growth Plan
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">
                    Billing Period:
                  </span>
                  <span className="font-semibold text-[var(--color-text-primary)]">
                    Monthly
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">
                    Next Renewal:
                  </span>
                  <span className="font-semibold text-[var(--color-text-primary)]">
                    Feb 30, 2026
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}>
              <Link
                href="/dashboard"
                className="inline-block w-full md:w-auto px-8 py-3 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors">
                Go to Dashboard
              </Link>
              <div className="text-sm">
                <p className="text-[var(--color-text-muted)] mb-2">
                  Questions? Check out our{" "}
                  <Link
                    href="/documentation"
                    className="text-[var(--color-primary)] hover:underline">
                    documentation
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="/contact"
                    className="text-[var(--color-primary)] hover:underline">
                    contact support
                  </Link>
                </p>
              </div>
            </motion.div>

            {/* Next Steps */}
            <motion.div
              className="mt-16 pt-8 border-t border-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}>
              <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-6">
                What's Next?
              </h3>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                {[
                  {
                    title: "Explore Dashboard",
                    description:
                      "Set up your organizational structure and start entering data",
                    icon: "📊",
                  },
                  {
                    title: "Invite Team Members",
                    description: "Add users and assign roles for your team",
                    icon: "👥",
                  },
                  {
                    title: "Configure Workflows",
                    description:
                      "Set up approval processes and reporting schedules",
                    icon: "⚙️",
                  },
                ].map((step, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-gray-50">
                    <div className="text-3xl mb-2">{step.icon}</div>
                    <h4 className="title-russo-h4 font-semibold text-[var(--color-text-primary)] mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
}
