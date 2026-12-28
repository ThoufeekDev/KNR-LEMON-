import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { EDITORIAL_EASE, MaskedHeading, Reveal, SectionEyebrow } from './MotionPrimitives';

export const Contact: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions restricted
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-32 bg-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[440px] h-[440px] rounded-full bg-forest-50 blur-3xl translate-x-1/3"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-14">
          <SectionEyebrow label="Get In Touch" className="mb-4" />
          <MaskedHeading className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-[1.12] tracking-[-0.02em]">
            Let&apos;s Connect With Us
          </MaskedHeading>
          <Reveal delay={0.14}>
            <p className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed">
              Looking for fresh vegetables in bulk or retail quantities? Get in touch with KNR Lemon
              and Vegetables today.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Company & Address */}
            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-cream border border-forest-100 p-6 shadow-card hover:shadow-editorial transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-forest-800 text-lemon flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest-700">
                      Visit Us
                    </p>
                    <h3 className="font-display text-xl font-bold text-forest-900 mt-1">
                      {BUSINESS_CONFIG.name}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal-soft mt-1.5 leading-relaxed">
                      {BUSINESS_CONFIG.location.fullAddress}
                    </p>
                    <a
                      href={BUSINESS_CONFIG.location.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-forest-800 hover:text-leaf transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Phone Numbers */}
            <Reveal delay={0.14}>
              <div className="rounded-3xl bg-cream border border-forest-100 p-6 shadow-card hover:shadow-editorial transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-forest-800 text-lemon flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest-700">
                      Call Us Directly
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {BUSINESS_CONFIG.contact.phones.map((phone) => (
                        <div
                          key={phone.display}
                          className="flex items-center justify-between gap-2 rounded-2xl bg-white border border-forest-100/80 px-4 py-3"
                        >
                          <a
                            href={`tel:${phone.tel}`}
                            className="group flex flex-col min-w-0"
                          >
                            <span className="text-base sm:text-lg font-bold text-forest-900 group-hover:text-leaf transition-colors tracking-wide">
                              {phone.display}
                            </span>
                            <span className="text-[11px] font-medium text-charcoal-muted">
                              {phone.label}
                            </span>
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(phone.display, phone.display)}
                            aria-label={`Copy phone number ${phone.display}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-forest-50 text-forest-800 hover:bg-forest-800 hover:text-lemon transition-colors flex-shrink-0"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {copiedKey === phone.display ? (
                                <motion.span
                                  key="check"
                                  initial={{ scale: 0.5, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0.5, opacity: 0 }}
                                >
                                  <Check className="w-4 h-4" />
                                </motion.span>
                              ) : (
                                <motion.span
                                  key="copy"
                                  initial={{ scale: 0.5, opacity: 0 }}
                                  animate={{ scale: 1, opacity: 1 }}
                                  exit={{ scale: 0.5, opacity: 0 }}
                                >
                                  <Copy className="w-4 h-4" />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Email */}
            <Reveal delay={0.2}>
              <div className="rounded-3xl bg-cream border border-forest-100 p-6 shadow-card hover:shadow-editorial transition-shadow duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-forest-800 text-lemon flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest-700">
                      Email Address
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                        className="text-base sm:text-lg font-bold text-forest-900 hover:text-leaf transition-colors break-all"
                      >
                        {BUSINESS_CONFIG.contact.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', BUSINESS_CONFIG.contact.email)}
                        aria-label="Copy email address"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white border border-forest-100 text-forest-800 hover:bg-forest-800 hover:text-lemon transition-colors flex-shrink-0"
                      >
                        {copiedKey === 'email' ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Direct WhatsApp CTA Card */}
            <Reveal delay={0.26} className="mt-auto">
              <motion.a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="flex items-center justify-between gap-3.5 rounded-3xl bg-forest-800 hover:bg-forest-700 text-cream p-5 sm:p-6 shadow-editorial transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-lemon text-forest-950 flex items-center justify-center flex-shrink-0">
                    <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                      Chat on WhatsApp
                    </p>
                    <p className="text-xs sm:text-sm text-cream/75 mt-0.5 leading-snug">
                      Quickest way for product &amp; wholesale enquiries
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-lemon flex-shrink-0" />
              </motion.a>
            </Reveal>
          </div>

          {/* Right Map Embed */}
          <Reveal delay={0.18} className="lg:col-span-7 flex">
            <div className="w-full rounded-[2rem] overflow-hidden border border-forest-100 shadow-editorial-lg bg-cream-warm flex flex-col">
              <div className="relative flex-1 min-h-[380px] sm:min-h-[480px]">
                <iframe
                  title="KNR Lemon and Vegetables — Punalur Town, Kollam, Kerala Location Map"
                  src={BUSINESS_CONFIG.location.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="bg-forest-900 text-cream px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm">
                  <MapPin className="w-4 h-4 text-lemon flex-shrink-0" />
                  <span>
                    <strong className="font-semibold">Punalur Town, Kollam, Kerala</strong> – 691305
                    <span className="text-cream/60 ml-2 hidden sm:inline">
                      (General town location pin)
                    </span>
                  </span>
                </div>
                <a
                  href={BUSINESS_CONFIG.location.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-lemon hover:text-lemon-bright transition-colors whitespace-nowrap"
                >
                  Get Directions
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
