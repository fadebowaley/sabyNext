"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import Footer from "@/components/footer/Footer";
import { Container, Section } from "@/components/ui";

function CheckoutErrorPageInner() {
  const searchParams = useSearchParams();
  const errorMessage =
    searchParams?.get("message") ||
    "An error occurred during payment processing.";

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />
      <div className="h-16 lg:h-20" />

      <Section className="py-20 md:py-24">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            {/* Error Icon */}
            <motion.div
              className="mb-8 flex justify-center"
              initial={{ scale: 0, rotate: 180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}>
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-5xl">✕</span>
              </div>
            </motion.div>

            {/* Heading */}
            <motion.h1
              className="title-russo-h1 text-4xl md:text-5xl font-bold text-[var(--color-text-primary)] mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}>
              Payment Failed
            </motion.h1>

            {/* Error Message */}
            <motion.div
              className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8 text-left max-w-md mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}>
              <p className="text-sm text-red-700 font-semibold mb-2">
                Error Details:
              </p>
              <p className="text-sm text-red-600">
                {decodeURIComponent(errorMessage)}
              </p>
            </motion.div>

            {/* Common Issues */}
            <motion.div
              className="bg-gray-50 rounded-xl p-8 mb-12 text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}>
              <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-4">
                Common Issues
              </h3>
              <ul className="space-y-3 text-sm text-[var(--color-text-muted)]">
                <li className="flex gap-3">
                  <span>•</span>
                  <span>Check your card details (number, expiry, CVC)</span>
                </li>
                <li className="flex gap-3">
                  <span>•</span>
                  <span>Ensure your card supports online payments</span>
                </li>
                <li className="flex gap-3">
                  <span>•</span>
                  <span>Verify your billing address matches your card</span>
                </li>
                <li className="flex gap-3">
                  <span>•</span>
                  <span>Try a different payment method</span>
                </li>
              </ul>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}>
              <Link
                href="/checkout"
                className="inline-block w-full md:w-auto px-8 py-3 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors">
                Try Again
              </Link>
              <p className="text-sm text-[var(--color-text-muted)]">
                Still having issues?{" "}
                <Link
                  href="/support"
                  className="text-[var(--color-primary)] hover:underline">
                  Contact support
                </Link>
              </p>
            </motion.div>

            {/* Support */}
            <motion.div
              className="mt-16 pt-8 border-t border-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}>
              <h3 className="title-russo-h3 text-lg font-bold text-[var(--color-text-primary)] mb-4">
                We're Here to Help
              </h3>
              <div className="space-y-2 text-sm text-[var(--color-text-muted)]">
                <p>Email: support@saby.ai</p>
                <p>Chat: Available 9 AM - 6 PM EST</p>
                <p>Phone: +1 (555) 123-4567</p>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      <Footer />
    </div>
  );
}

export default function CheckoutErrorPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CheckoutErrorPageInner />
    </Suspense>
  );
}
