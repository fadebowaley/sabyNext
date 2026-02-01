"use client";

import { useRef } from "react";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import Footer from "@/components/footer/Footer";
import NewsletterBar from "@/components/newsletter/NewsletterBar";

export default function SabyAiPage() {
  const heroSectionRef = useRef<HTMLDivElement>(null);

  const handleJoinClick = () => {
    heroSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <NavigationBar onJoinClick={handleJoinClick} />

      {/* Spacer for fixed navigation */}
      <div className="h-16 lg:h-20"></div>

      {/* Hero Section */}
      <div id="hero-section" ref={heroSectionRef}>
        <section className="w-full bg-white py-12 md:py-16 lg:py-20">
          <div className="max-w-[1241px] mx-auto px-4 md:px-8">
            <div className="text-center">
              <h2 className="title-russo-h2 text-[28px] md:text-[36px] lg:text-[42px] font-bold text-gray-900 leading-tight mb-4">
                SabyAI
              </h2>
              <p className="text-[16px] md:text-[18px] text-gray-600 max-w-2xl mx-auto">
                Content sections will be added here
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Newsletter Bar */}
      <NewsletterBar />

      {/* Footer */}
      <Footer />
    </div>
  );
}
