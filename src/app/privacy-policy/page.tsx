"use client";

import { useState, useEffect } from "react";
import NavigationBar from "@/components/waiting-list/NavigationBar";
import FooterSection from "@/components/waiting-list/FooterSection";

const sections = [
  { id: "introduction", title: "Introduction", icon: "🔒" },
  { id: "information-collect", title: "Information We Collect", icon: "📊" },
  { id: "how-we-use", title: "How We Use Your Information", icon: "⚙️" },
  { id: "data-sharing", title: "Data Sharing and Disclosure", icon: "🤝" },
  { id: "data-security", title: "Data Security", icon: "🔐" },
  { id: "data-retention", title: "Data Retention", icon: "💾" },
  { id: "your-rights", title: "Your Rights and Choices", icon: "✅" },
  { id: "ai-ml", title: "AI and Machine Learning", icon: "🤖" },
  {
    id: "international-transfers",
    title: "International Data Transfers",
    icon: "🌍",
  },
  { id: "children-privacy", title: "Children's Privacy", icon: "👶" },
  { id: "third-party-links", title: "Third-Party Links", icon: "🔗" },
  { id: "california-rights", title: "California Privacy Rights", icon: "🌴" },
  { id: "gdpr", title: "European Privacy Rights (GDPR)", icon: "🇪🇺" },
  { id: "changes", title: "Changes to This Privacy Policy", icon: "🔄" },
  { id: "data-controller", title: "Data Controller Information", icon: "🏢" },
  { id: "contact", title: "Contact Us", icon: "📞" },
  { id: "consent", title: "Consent", icon: "✍️" },
];

export default function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState("introduction");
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
      <section className="relative bg-gradient-to-r from-indigo-600 via-purple-700 to-pink-700 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20"></div>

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
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h2 className="title-russo-on-dark title-russo-h2 text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Privacy Policy
            </h2>
            <p className="text-xl md:text-2xl text-purple-100 mb-4">
              Last Updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="text-lg text-purple-200 max-w-2xl mx-auto">
              Your privacy is important to us. This policy explains how we
              collect, use, and protect your personal information when you use
              SABY.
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
                  className="w-5 h-5 text-purple-600"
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
                        ? "bg-purple-50 text-purple-600 font-semibold border-l-4 border-purple-600"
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
              <section id="introduction" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-2xl">
                    🔒
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      1. Introduction
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        SABY ("we," "our," or "us") is committed to protecting
                        your privacy. This Privacy Policy explains how we
                        collect, use, disclose, and safeguard your information
                        when you use our intelligent platform and related
                        services (collectively, the "Service").
                      </p>
                      <p>
                        Please read this Privacy Policy carefully. By using the
                        Service, you agree to the collection and use of
                        information in accordance with this policy. If you do
                        not agree with our policies and practices, do not use
                        the Service.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="information-collect" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
                    📊
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      2. Information We Collect
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          2.1 Information You Provide
                        </h3>
                        <p className="mb-4">
                          We collect information that you provide directly to
                          us, including:
                        </p>
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                          <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                              <svg
                                className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>
                                <strong>Account Information:</strong> Name,
                                email address, phone number, company name, job
                                title, and password
                              </span>
                            </li>
                            <li className="flex items-start gap-3">
                              <svg
                                className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>
                                <strong>Profile Information:</strong> Profile
                                picture, bio, and other optional profile details
                              </span>
                            </li>
                            <li className="flex items-start gap-3">
                              <svg
                                className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>
                                <strong>Business Data:</strong> Data you upload,
                                import, or create within the Service, including
                                business metrics, reports, and analytics
                              </span>
                            </li>
                            <li className="flex items-start gap-3">
                              <svg
                                className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>
                                <strong>Communication Data:</strong> Messages,
                                feedback, support requests, and other
                                communications with us
                              </span>
                            </li>
                            <li className="flex items-start gap-3">
                              <svg
                                className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>
                                <strong>Payment Information:</strong> Billing
                                address, payment method details (processed
                                through secure third-party payment processors)
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          2.2 Automatically Collected Information
                        </h3>
                        <p className="mb-4">
                          When you use the Service, we automatically collect
                          certain information, including:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>
                            <strong>Usage Data:</strong> How you interact with
                            the Service, features used, time spent, pages
                            viewed, and actions taken
                          </li>
                          <li>
                            <strong>Device Information:</strong> Device type,
                            operating system, browser type, IP address, device
                            identifiers, and mobile network information
                          </li>
                          <li>
                            <strong>Log Data:</strong> Server logs, access
                            times, error reports, and performance data
                          </li>
                          <li>
                            <strong>Location Data:</strong> General location
                            information derived from IP address or device
                            settings
                          </li>
                          <li>
                            <strong>Cookies and Tracking Technologies:</strong>{" "}
                            Information collected through cookies, web beacons,
                            and similar technologies
                          </li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          2.3 Information from Third Parties
                        </h3>
                        <p className="mb-4">
                          We may receive information about you from third-party
                          services you connect to the Service, such as:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>
                            Cloud storage services (Google Drive, Dropbox, etc.)
                          </li>
                          <li>
                            Business applications (Salesforce, Slack, Notion,
                            etc.)
                          </li>
                          <li>
                            Authentication providers (Google, Microsoft, etc.)
                          </li>
                          <li>Payment processors</li>
                          <li>Analytics and marketing partners</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="how-we-use" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-2xl">
                    ⚙️
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      3. How We Use Your Information
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>We use the information we collect to:</p>
                      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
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
                            <span>
                              <strong>Provide and Improve the Service:</strong>{" "}
                              Deliver, maintain, and enhance our platform,
                              process transactions, and provide customer support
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
                              <strong>AI and Machine Learning:</strong> Train
                              and improve our AI models, generate insights, and
                              provide intelligent automation (data is anonymized
                              and aggregated for model training)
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
                              <strong>Communication:</strong> Send
                              service-related notifications, respond to
                              inquiries, and provide customer support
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
                              <strong>Marketing:</strong> Send promotional
                              communications (with your consent), conduct market
                              research, and analyze user behavior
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
                              <strong>Security:</strong> Detect, prevent, and
                              address fraud, security threats, and technical
                              issues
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
                              <strong>Legal Compliance:</strong> Comply with
                              legal obligations, enforce our terms, and protect
                              our rights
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
                              <strong>Analytics:</strong> Understand how users
                              interact with the Service and improve user
                              experience
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="data-sharing" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-2xl">
                    🤝
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      4. Data Sharing and Disclosure
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                      <p>
                        We do not sell your personal information. We may share
                        your information in the following circumstances:
                      </p>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          4.1 Service Providers
                        </h3>
                        <p className="mb-4">
                          We share information with third-party service
                          providers who perform services on our behalf, such as:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>Cloud hosting and infrastructure providers</li>
                          <li>Payment processors</li>
                          <li>Email and communication services</li>
                          <li>Analytics and monitoring tools</li>
                          <li>Customer support platforms</li>
                        </ul>
                        <p className="mt-4">
                          These providers are contractually obligated to protect
                          your information and use it only for specified
                          purposes.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          4.2 Business Transfers
                        </h3>
                        <p>
                          In the event of a merger, acquisition, or sale of
                          assets, your information may be transferred to the
                          acquiring entity.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          4.3 Legal Requirements
                        </h3>
                        <p className="mb-4">
                          We may disclose your information if required by law or
                          in response to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                          <li>Court orders, subpoenas, or legal processes</li>
                          <li>
                            Government requests or regulatory requirements
                          </li>
                          <li>Enforcement of our Terms of Service</li>
                          <li>Protection of rights, property, or safety</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          4.4 With Your Consent
                        </h3>
                        <p>
                          We may share your information with third parties when
                          you explicitly consent to such sharing.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="data-security" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                    🔐
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      5. Data Security
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        We implement appropriate technical and organizational
                        measures to protect your information against
                        unauthorized access, alteration, disclosure, or
                        destruction. These measures include:
                      </p>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Encryption of data in transit and at rest
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Regular security assessments and penetration
                              testing
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Access controls and authentication mechanisms
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Secure data centers and infrastructure</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Employee training on data security</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Incident response and breach notification
                              procedures
                            </span>
                          </li>
                        </ul>
                      </div>
                      <p>
                        However, no method of transmission over the Internet or
                        electronic storage is 100% secure. While we strive to
                        protect your information, we cannot guarantee absolute
                        security.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="data-retention" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center text-2xl">
                    💾
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      6. Data Retention
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        We retain your information for as long as necessary to
                        provide the Service, fulfill the purposes outlined in
                        this Privacy Policy, and comply with legal obligations.
                        Specifically:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>
                          <strong>Account Data:</strong> Retained while your
                          account is active and for a reasonable period after
                          account closure
                        </li>
                        <li>
                          <strong>Business Data:</strong> Retained according to
                          your subscription plan and data retention settings
                        </li>
                        <li>
                          <strong>Legal Records:</strong> Retained as required
                          by applicable laws and regulations
                        </li>
                        <li>
                          <strong>Analytics Data:</strong> Aggregated and
                          anonymized data may be retained indefinitely
                        </li>
                      </ul>
                      <p>
                        You may request deletion of your data at any time,
                        subject to legal and contractual obligations.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="your-rights" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-2xl">
                    ✅
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      7. Your Rights and Choices
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                      <p>
                        Depending on your location, you may have the following
                        rights regarding your personal information:
                      </p>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          7.1 Access and Portability
                        </h3>
                        <p>
                          You have the right to access, review, and obtain a
                          copy of your personal information in a structured,
                          machine-readable format.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          7.2 Correction
                        </h3>
                        <p>
                          You can update or correct inaccurate or incomplete
                          information through your account settings or by
                          contacting us.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          7.3 Deletion
                        </h3>
                        <p>
                          You may request deletion of your personal information,
                          subject to legal and contractual obligations that may
                          require us to retain certain data.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          7.4 Objection and Restriction
                        </h3>
                        <p>
                          You may object to certain processing activities or
                          request restriction of processing in specific
                          circumstances.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          7.5 Marketing Communications
                        </h3>
                        <p>
                          You can opt out of marketing communications by
                          clicking the unsubscribe link in emails or adjusting
                          your communication preferences in account settings.
                        </p>
                      </div>

                      <div>
                        <h3 className="title-russo-h3 text-xl font-semibold text-black mb-3">
                          7.6 Cookies and Tracking
                        </h3>
                        <p>
                          You can control cookies through your browser settings.
                          Note that disabling cookies may affect Service
                          functionality.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="ai-ml" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center text-2xl">
                    🤖
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      8. AI and Machine Learning
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        SABY uses artificial intelligence and machine learning
                        to provide intelligent insights. When processing your
                        data for AI purposes:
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
                              We use your data to generate insights and
                              recommendations specific to your account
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
                              For model training, we use anonymized and
                              aggregated data that cannot identify you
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
                              We implement safeguards to prevent AI models from
                              memorizing or reproducing your specific data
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
                              You can opt out of certain AI processing features
                              through account settings
                            </span>
                          </li>
                        </ul>
                      </div>
                      <p>
                        Our AI systems are designed to respect privacy and
                        maintain data confidentiality while providing
                        intelligent automation.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="international-transfers" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-2xl">
                    🌍
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      9. International Data Transfers
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        Your information may be transferred to and processed in
                        countries other than your country of residence. These
                        countries may have data protection laws that differ from
                        those in your country.
                      </p>
                      <p>
                        We ensure appropriate safeguards are in place for
                        international transfers, including standard contractual
                        clauses and adequacy decisions where applicable.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="children-privacy" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center text-2xl">
                    👶
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      10. Children's Privacy
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                      <p>
                        The Service is not intended for individuals under the
                        age of 18. We do not knowingly collect personal
                        information from children. If we become aware that we
                        have collected information from a child, we will take
                        steps to delete such information promptly.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="third-party-links" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                    🔗
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      11. Third-Party Links
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                      <p>
                        The Service may contain links to third-party websites or
                        services. We are not responsible for the privacy
                        practices of third parties. We encourage you to review
                        the privacy policies of any third-party services you
                        access.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="california-rights" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-2xl">
                    🌴
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      12. California Privacy Rights
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        If you are a California resident, you have additional
                        rights under the California Consumer Privacy Act (CCPA),
                        including:
                      </p>
                      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-100">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              The right to know what personal information we
                              collect, use, and disclose
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              The right to delete your personal information
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              The right to opt out of the sale of personal
                              information (we do not sell personal information)
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              The right to non-discrimination for exercising
                              your privacy rights
                            </span>
                          </li>
                        </ul>
                      </div>
                      <p>
                        To exercise these rights, please contact us using the
                        information provided in the "Contact Us" section.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="gdpr" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center text-2xl">
                    🇪🇺
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      13. European Privacy Rights (GDPR)
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        If you are located in the European Economic Area (EEA),
                        you have additional rights under the General Data
                        Protection Regulation (GDPR), including:
                      </p>
                      <div className="bg-gradient-to-r from-violet-50 to-indigo-50 rounded-xl p-6 border border-violet-100">
                        <ul className="space-y-3">
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Right of access, rectification, and erasure
                            </span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Right to restrict processing</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Right to data portability</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Right to object to processing</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>Right to withdraw consent</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <svg
                              className="w-5 h-5 text-violet-600 mt-0.5 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              Right to lodge a complaint with a supervisory
                              authority
                            </span>
                          </li>
                        </ul>
                      </div>
                      <p>
                        Our legal basis for processing includes consent,
                        contract performance, legal obligations, legitimate
                        interests, and protection of vital interests.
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
                      14. Changes to This Privacy Policy
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        We may update this Privacy Policy from time to time. We
                        will notify you of material changes by:
                      </p>
                      <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>Posting the updated Privacy Policy on this page</li>
                        <li>
                          Sending an email to your registered email address
                        </li>
                        <li>Displaying a prominent notice in the Service</li>
                      </ul>
                      <p>
                        The "Last Updated" date at the top of this page
                        indicates when changes were last made. Your continued
                        use of the Service after changes become effective
                        constitutes acceptance of the revised Privacy Policy.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section id="data-controller" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-2xl">
                    🏢
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      15. Data Controller Information
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        For purposes of data protection laws, SABY is the data
                        controller of your personal information. Our contact
                        information is:
                      </p>
                      <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-8 rounded-xl border border-teal-200 shadow-sm">
                        <p className="font-bold text-lg text-black mb-4">
                          SABY
                        </p>
                        <div className="space-y-3">
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-teal-600"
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
                                className="text-teal-600 hover:underline font-medium">
                                hello@saby.ai
                              </a>
                            </span>
                          </p>
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-teal-600"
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
                              className="w-5 h-5 text-teal-600"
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

              <section id="contact" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-2xl">
                    📞
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      16. Contact Us
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                      <p>
                        If you have questions, concerns, or requests regarding
                        this Privacy Policy or our data practices, please
                        contact us:
                      </p>
                      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 p-8 rounded-xl border border-purple-200 shadow-sm">
                        <p className="mb-2 font-bold text-lg text-black">
                          <strong>Privacy Officer</strong>
                        </p>
                        <div className="space-y-3">
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600"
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
                                href="mailto:privacy@saby.ai"
                                className="text-purple-600 hover:underline font-medium">
                                privacy@saby.ai
                              </a>
                            </span>
                          </p>
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600"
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
                              General Inquiries:{" "}
                              <a
                                href="mailto:hello@saby.ai"
                                className="text-purple-600 hover:underline font-medium">
                                hello@saby.ai
                              </a>
                            </span>
                          </p>
                          <p className="flex items-center gap-3">
                            <svg
                              className="w-5 h-5 text-purple-600"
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
                              className="w-5 h-5 text-purple-600"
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

              <section id="consent" className="scroll-mt-24">
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-2xl">
                    ✍️
                  </div>
                  <div className="flex-1">
                    <h2 className="title-russo-h2 text-3xl font-bold text-black mb-4">
                      17. Consent
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                      <p>
                        By using the Service, you consent to the collection,
                        use, and disclosure of your information as described in
                        this Privacy Policy. If you do not agree with any aspect
                        of this policy, please do not use the Service.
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
