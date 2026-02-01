'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { NEWSLETTER_CONTENT } from './newsletter.constants';
import { subscribeToNewsletter } from '@/lib/newsletter/subscribe';

export default function NewsletterBar() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateForm = (): boolean => {
    let isValid = true;
    setNameError('');
    setEmailError('');

    // Validate name
    if (!name.trim()) {
      setNameError(NEWSLETTER_CONTENT.messages.validation.nameRequired);
      isValid = false;
    } else if (name.trim().length < 2) {
      setNameError(NEWSLETTER_CONTENT.messages.validation.nameMinLength);
      isValid = false;
    }

    // Validate email
    if (!email.trim()) {
      setEmailError(NEWSLETTER_CONTENT.messages.validation.emailRequired);
      isValid = false;
    } else if (!isValidEmail(email)) {
      setEmailError(NEWSLETTER_CONTENT.messages.validation.emailInvalid);
      isValid = false;
    }

    return isValid;
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await subscribeToNewsletter({
        name: name.trim(),
        email: email.trim(),
      });

      if (result.success) {
        setSuccess(true);
        setName('');
        setEmail('');
        // Clear success message after 5 seconds
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setError(result.message || NEWSLETTER_CONTENT.messages.error);
      }
    } catch (err) {
      setError(NEWSLETTER_CONTENT.messages.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeUpVariants = {
    hidden: {
      opacity: 0,
      y: prefersReducedMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="w-full bg-white py-12 md:py-16 lg:py-20"
    >
      <div className="max-w-[1241px] mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          {/* Left: Heading and Subtext */}
          <motion.div variants={fadeUpVariants} className="space-y-3">
            <h2
              id="newsletter-heading"
              className="title-russo-h2 text-gray-900"
            >
              {NEWSLETTER_CONTENT.heading}
            </h2>
            <p className="text-body max-lg:text-body-sm text-gray-600">
              {NEWSLETTER_CONTENT.subtext}
            </p>
          </motion.div>

          {/* Right: Form */}
          <motion.div variants={fadeUpVariants} className="w-full">
            <form onSubmit={handleSubmit}>
              {/* Form Fields Row - Horizontal on desktop, stacked on mobile */}
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Name Input */}
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder={NEWSLETTER_CONTENT.form.namePlaceholder}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setNameError('');
                    }}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      nameError
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:border-gray-500 focus:ring-gray-500'
                    } focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors`}
                    disabled={isSubmitting}
                  />
                  {nameError && (
                    <p className="mt-1 text-sm text-red-600">{nameError}</p>
                  )}
                </div>

                {/* Email Input */}
                <div className="flex-1">
                  <input
                    type="email"
                    placeholder={NEWSLETTER_CONTENT.form.emailPlaceholder}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setEmailError('');
                    }}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      emailError
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:border-gray-500 focus:ring-gray-500'
                    } focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors`}
                    disabled={isSubmitting}
                  />
                  {emailError && (
                    <p className="mt-1 text-sm text-red-600">{emailError}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-black hover:bg-gray-900 text-white text-body-sm font-medium py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 whitespace-nowrap sm:w-auto w-full leading-normal"
                >
                  {isSubmitting ? 'Submitting...' : NEWSLETTER_CONTENT.form.submitText}
                </button>
              </div>

              {/* Success/Error Messages */}
              <div className="mt-3">
                {success && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-green-600 font-medium"
                  >
                    {NEWSLETTER_CONTENT.messages.success}
                  </motion.p>
                )}

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-600 font-medium"
                  >
                    {error}
                  </motion.p>
                )}
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
