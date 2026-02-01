"use client";

import { useState } from "react";
import VIPAccessModal from "./VIPAccessModal";
import SuccessModal from "./SuccessModal";

interface HeroSectionProps {
  email: string;
  setEmail: (email: string) => void;
  onSubmit: (data: any) => void;
  isSubmitting: boolean;
}

export default function HeroSection({
  email,
  setEmail,
  onSubmit,
  isSubmitting,
}: HeroSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [isRequestingDemo, setIsRequestingDemo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsModalOpen(true);
    }
  };

  const handleModalSubmit = async (data: any) => {
    try {
      await onSubmit(data);
      setSubmittedEmail(data.email);
      setIsModalOpen(false);
      setIsSuccessModalOpen(true);
    } catch (error) {
      console.error("Error in modal submit:", error);
      throw error;
    }
  };

  const handleRequestDemo = () => {
    setIsRequestingDemo(true);
    // Scroll to Final CTA section
    const finalCTA = document.getElementById("final-cta-section");
    if (finalCTA) {
      finalCTA.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => setIsRequestingDemo(false), 2000);
  };

  return (
    <section
      className="px-6 py-16 md:py-24 text-center relative overflow-hidden"
      id="hero-section">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main Heading */}
        <h2 className="hero-title-saby mb-6">
          The Intelligence Platform Built for Modern Organizations
        </h2>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">
          SABY transforms scattered data into unified intelligence. Our agentic
          AI agents automate reporting, surface insights, and deliver real-time
          answers—turning every decision into a competitive advantage.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          {/* Request Demo Button */}
          <button
            onClick={handleRequestDemo}
            className={`px-8 py-4 bg-white border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition-all font-semibold text-base shadow-lg hover:shadow-xl flex items-center gap-2 min-w-[200px] justify-center ${
              isRequestingDemo ? "animate-pulse" : ""
            }`}>
            {isRequestingDemo ? (
              <>
                <svg
                  className="w-5 h-5 animate-spin"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Requesting...
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Request Demo
              </>
            )}
          </button>

          {/* Join Waitlist Button */}
          <button
            onClick={() => {
              const finalCTA = document.getElementById("final-cta-section");
              finalCTA?.scrollIntoView({ behavior: "smooth", block: "center" });
            }}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-400 hover:to-blue-500 transition-all font-semibold text-base shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 flex items-center gap-2 min-w-[200px] justify-center">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Join Waitlist
          </button>
        </div>
      </div>

      {/* VIP Access Modal */}
      <VIPAccessModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        email={email}
        onSubmit={handleModalSubmit}
      />

      {/* Success Modal */}
      <SuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        email={submittedEmail}
      />
    </section>
  );
}
