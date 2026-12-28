import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-forest-950 bg-grain text-cream pt-16 sm:pt-20 pb-8 overflow-hidden">
      {/* Top subtle yellow accent rule */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-forest-800 via-lemon to-forest-800"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              aria-label="Back to top"
              className="inline-block"
            >
              <BrandLogo variant="light" size="lg" />
            </a>
            <h3 className="mt-5 font-display text-xl font-semibold text-cream">
              {BUSINESS_CONFIG.name}
            </h3>
            <p className="mt-2.5 text-sm text-cream/72 max-w-sm leading-relaxed">
              Trusted vegetable wholesale and retail suppliers in Punalur, Kollam, Kerala for over
              25 years. Serving 500+ wholesale customers and families with fresh vegetables and
              lemons.
            </p>
            <div className="mt-6">
              <motion.a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-lemon hover:bg-lemon-bright text-forest-950 font-bold text-sm shadow-lemon transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Business</span>
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-lemon mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {BUSINESS_CONFIG.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-cream/78 hover:text-lemon transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-leaf-soft group-hover:bg-lemon transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-lemon mb-5">
              Contact Information
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-cream/80">
                <MapPin className="w-4 h-4 text-lemon flex-shrink-0 mt-1" />
                <span className="leading-relaxed">{BUSINESS_CONFIG.location.fullAddress}</span>
              </li>
              {BUSINESS_CONFIG.contact.phones.map((phone) => (
                <li key={phone.display} className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-lemon flex-shrink-0" />
                  <a
                    href={`tel:${phone.tel}`}
                    className="text-cream/85 hover:text-lemon font-medium transition-colors"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-lemon flex-shrink-0" />
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.email}`}
                  className="text-cream/85 hover:text-lemon font-medium transition-colors break-all"
                >
                  {BUSINESS_CONFIG.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar (padded right so floating WhatsApp button never overlaps Back to top) */}
        <div className="pt-8 pb-16 sm:pb-0 sm:pr-24 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-cream/60 text-center sm:text-left">
            {BUSINESS_CONFIG.copyright}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-lemon hover:text-forest-950 text-cream text-xs font-semibold transition-all duration-300 whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
