"use client";

import { useState, useEffect } from "react";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import FooterSection from "@/components/waiting-list/FooterSection";

const sections = [
  { id: "agreement", title: "Agreement to Terms", icon: "📋" },
  { id: "description", title: "Description of Service", icon: "🚀" },
  { id: "accounts", title: "User Accounts", icon: "👤" },
  { id: "acceptable-use", title: "Acceptable Use", icon: "✅" },
  { id: "data", title: "Data and Content", icon: "💾" },
  { id: "ai", title: "AI and Machine Learning", icon: "🤖" },
  { id: "availability", title: "Service Availability", icon: "⚡" },
  { id: "fees", title: "Fees and Payment", icon: "💳" },
  { id: "third-party", title: "Third-Party Services", icon: "🔗" },
  { id: "termination", title: "Termination", icon: "🔚" },
  { id: "disclaimers", title: "Disclaimers", icon: "⚠️" },
  { id: "liability", title: "Limitation of Liability", icon: "🛡️" },
  { id: "indemnification", title: "Indemnification", icon: "📜" },
  { id: "governing-law", title: "Governing Law", icon: "⚖️" },
  { id: "changes", title: "Changes to Terms", icon: "🔄" },
  { id: "contact", title: "Contact Information", icon: "📞" },
  { id: "severability", title: "Severability", icon: "✂️" },
  { id: "entire-agreement", title: "Entire Agreement", icon: "📝" },
];

export default function TermsOfServicePage() {
  const [activeSection, setActiveSection] = useState("agreement");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      // Update active section based on scroll position
      const sectionElements = sections.map((s) =>
        document.getElementById(s.id),
      );
      const scrollPosition = window.scrollY + 200;

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const element = sectionElements[i];
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <NavigationBar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h2 className="title-russo-on-dark title-russo-h2 text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Terms of Service
            </h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-4">
              Last Updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="text-lg text-blue-200 max-w-2xl mx-auto">
              Please read these terms carefully before using SABY. By accessing
              or using our Service, you agree to be bound by these Terms.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sticky Sidebar Navigation */}
          <aside className="lg:w-64 flex-shrink-0">
            <div
              className={`lg:sticky lg:top-24 bg-white rounded-xl shadow-lg border border-gray-200 p-6 ${isScrolled ? "lg:shadow-xl" : ""} transition-shadow duration-300`}>
              <h3 className="title-russo-h3 text-lg font-bold text-black mb-4 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
                Quick Navigation
              </h3>
              <nav className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                      activeSection === section.id
                        ? "bg-blue-50 text-blue-600 font-semibold border-l-4 border-blue-600"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}>
                    <span className="text-lg">{section.icon}</span>
                    <span className="text-sm">{section.title}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12 space-y-12">
              <section id="agreement" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
                    📋
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      1. Agreement to Terms
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        By accessing or using SABY ("the Service"), you agree to
                        be bound by these Terms of Service ("Terms"). If you
                        disagree with any part of these terms, you may not
                        access the Service.
                      </p>
                      <p>
                        These Terms apply to all visitors, users, and others who
                        access or use the Service. Your use of the Service
                        constitutes your acceptance of and agreement to be bound
                        by these Terms.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="description" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl">
                    🚀
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      2. Description of Service
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        SABY is an intelligent platform that transforms
                        organizational data into actionable intelligence through
                        agentic automation and collaboration between humans and
                        AI. The Service includes:
                      </p>
                      <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>AI-powered data analysis and insights</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Automated reporting and intelligence generation
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Real-time data unification and visualization
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Agentic automation capabilities</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Integration with various business tools and
                              platforms
                            </span>
                          </li>
                        </ul>
                      </div>
                      <p>
                        We reserve the right to modify, suspend, or discontinue
                        any part of the Service at any time, with or without
                        notice.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="accounts" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">
                    👤
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      3. User Accounts and Registration
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        To access certain features of the Service, you may be
                        required to register for an account. When you register,
                        you agree to:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>
                          Provide accurate, current, and complete information
                        </li>
                        <li>
                          Maintain and promptly update your account information
                        </li>
                        <li>
                          Maintain the security of your password and account
                        </li>
                        <li>
                          Accept responsibility for all activities under your
                          account
                        </li>
                        <li>
                          Notify us immediately of any unauthorized use of your
                          account
                        </li>
                      </ul>
                      <p>
                        You are responsible for maintaining the confidentiality
                        of your account credentials and for all activities that
                        occur under your account.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="acceptable-use" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                    ✅
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      4. Acceptable Use
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>You agree not to use the Service to:</p>
                      <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-6">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Violate any applicable laws, regulations, or
                              third-party rights
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Transmit any malicious code, viruses, or harmful
                              data
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Attempt to gain unauthorized access to the Service
                              or related systems
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Interfere with or disrupt the Service or servers
                              connected to the Service
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Use the Service for any illegal or unauthorized
                              purpose
                            </span>
                          </li>
                        </ul>
                      </div>
                      <p>
                        We reserve the right to suspend or terminate your
                        account if you violate these Terms or engage in any
                        activity that we determine is harmful to the Service or
                        other users.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="data" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center text-2xl">
                    💾
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      5. Data and Content
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          5.1 Your Data
                        </h3>
                        <p className="mb-4">
                          You retain all rights, title, and interest in and to
                          your data. By using the Service, you grant us a
                          limited, non-exclusive license to use, process, and
                          store your data solely for the purpose of providing
                          and improving the Service.
                        </p>
                        <p className="mb-4">
                          You are solely responsible for the accuracy, quality,
                          and legality of your data and for obtaining all
                          necessary rights and permissions to use and share your
                          data through the Service.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          5.2 Our Content
                        </h3>
                        <p className="mb-4">
                          The Service, including all content, features, and
                          functionality, is owned by SABY and is protected by
                          international copyright, trademark, patent, trade
                          secret, and other intellectual property laws.
                        </p>
                        <p>
                          You may not copy, modify, distribute, sell, or lease
                          any part of the Service without our prior written
                          consent.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="ai" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-2xl">
                    🤖
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      6. AI and Machine Learning
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        SABY uses artificial intelligence and machine learning
                        technologies to provide intelligent insights and
                        automation. You acknowledge that:
                      </p>
                      <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 border border-pink-100">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              AI-generated insights are provided for
                              informational purposes and should not be the sole
                              basis for critical business decisions
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              We continuously improve our AI models, which may
                              result in changes to output quality and format
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              AI outputs may contain inaccuracies or errors, and
                              you should verify important information
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              We are not liable for decisions made based on
                              AI-generated insights
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="availability" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-2xl">
                    ⚡
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      7. Service Availability
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        We strive to maintain high availability of the Service
                        but do not guarantee uninterrupted or error-free
                        operation. The Service may be unavailable due to:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>Scheduled maintenance and updates</li>
                        <li>Unforeseen technical issues</li>
                        <li>Force majeure events</li>
                        <li>Third-party service dependencies</li>
                      </ul>
                      <p>
                        We will make reasonable efforts to notify you of planned
                        maintenance and to minimize service disruptions.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="fees" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-2xl">
                    💳
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      8. Fees and Payment
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        Certain features of the Service may be subject to fees.
                        We will clearly communicate any applicable fees before
                        you incur charges. By using paid features, you agree to
                        pay all fees associated with your use of the Service.
                      </p>
                      <p>
                        Fees are billed in advance on a recurring basis (monthly
                        or annually) unless otherwise specified. All fees are
                        non-refundable except as required by law or as
                        explicitly stated in our refund policy.
                      </p>
                      <p>
                        We reserve the right to change our pricing with 30 days'
                        notice. Price changes will not affect your current
                        billing cycle but will apply to subsequent renewals.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="third-party" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                    🔗
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      9. Third-Party Services
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        The Service may integrate with or link to third-party
                        services, applications, or websites. Your use of
                        third-party services is subject to their respective
                        terms and conditions.
                      </p>
                      <p>
                        We are not responsible for the availability, accuracy,
                        or content of third-party services. Your interactions
                        with third-party services are solely between you and the
                        third party.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="termination" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-2xl">
                    🔚
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      10. Termination
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        You may terminate your account at any time by contacting
                        us or using account deletion features in the Service.
                      </p>
                      <p>
                        We may suspend or terminate your access to the Service
                        immediately, without prior notice, if you:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>Violate these Terms</li>
                        <li>Engage in fraudulent or illegal activity</li>
                        <li>Fail to pay applicable fees</li>
                        <li>
                          Use the Service in a manner that harms us or other
                          users
                        </li>
                      </ul>
                      <p>
                        Upon termination, your right to use the Service will
                        cease immediately. We may delete your account and data
                        in accordance with our data retention policies.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="disclaimers" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl">
                    ⚠️
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      11. Disclaimers
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-lg p-6">
                        <p className="font-semibold text-amber-900 mb-2">
                          THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE"
                          WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR
                          IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED
                          WARRANTIES OF MERCHANTABILITY, FITNESS FOR A
                          PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                        </p>
                        <p>
                          We do not warrant that the Service will be
                          uninterrupted, secure, or error-free, or that defects
                          will be corrected. We do not guarantee the accuracy,
                          completeness, or usefulness of any information
                          provided by the Service.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="liability" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
                    🛡️
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      12. Limitation of Liability
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-6">
                        <p className="font-semibold text-blue-900 mb-2">
                          TO THE MAXIMUM EXTENT PERMITTED BY LAW, SABY AND ITS
                          AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT,
                          INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
                          DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER
                          INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA,
                          USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
                        </p>
                        <p>
                          Our total liability for any claims arising out of or
                          relating to the Service shall not exceed the amount
                          you paid us in the 12 months preceding the claim, or
                          $100, whichever is greater.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="indemnification" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-2xl">
                    📜
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      13. Indemnification
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                      <p>
                        You agree to indemnify, defend, and hold harmless SABY
                        and its officers, directors, employees, and agents from
                        and against any claims, damages, obligations, losses,
                        liabilities, costs, or debt, and expenses (including
                        attorney's fees) arising from your use of the Service,
                        your violation of these Terms, or your violation of any
                        third-party rights.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="governing-law" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-2xl">
                    ⚖️
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      14. Governing Law
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        These Terms shall be governed by and construed in
                        accordance with the laws of Nigeria, without regard to
                        its conflict of law provisions.
                      </p>
                      <p>
                        Any disputes arising out of or relating to these Terms
                        or the Service shall be subject to the exclusive
                        jurisdiction of the courts located in Lagos, Nigeria.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="changes" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-2xl">
                    🔄
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      15. Changes to Terms
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        We reserve the right to modify these Terms at any time.
                        We will notify you of material changes by:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>Posting the updated Terms on this page</li>
                        <li>
                          Sending an email to your registered email address
                        </li>
                        <li>Displaying a notice in the Service</li>
                      </ul>
                      <p>
                        Your continued use of the Service after changes become
                        effective constitutes your acceptance of the revised
                        Terms. If you do not agree to the changes, you must stop
                        using the Service.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="contact" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-2xl">
                    📞
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      16. Contact Information
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        If you have any questions about these Terms, please
                        contact us at:
                      </p>
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200 shadow-sm">
                        <p className="font-bold text-lg text-black mb-4">
                          SABY
                        </p>
                        <div className="space-y-3">
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                              />
                            </svg>
                            <span>
                              Email:{" "}
                              <a
                                href="mailto:hello@saby.ai"
                                className="text-blue-600 hover:underline font-medium">
                                hello@saby.ai
                              </a>
                            </span>
                          </p>
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                            </svg>
                            <span>
                              Address: Km 46 Lagos Ibadan Expressway, Ogun State
                            </span>
                          </p>
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                              />
                            </svg>
                            <span>Hotline: 08145045108, 08085448030</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="severability" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                    ✂️
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      17. Severability
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                      <p>
                        If any provision of these Terms is found to be
                        unenforceable or invalid, that provision shall be
                        limited or eliminated to the minimum extent necessary,
                        and the remaining provisions shall remain in full force
                        and effect.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="entire-agreement" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl">
                    📝
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      18. Entire Agreement
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                      <p>
                        These Terms constitute the entire agreement between you
                        and SABY regarding the Service and supersede all prior
                        agreements and understandings, whether written or oral.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
