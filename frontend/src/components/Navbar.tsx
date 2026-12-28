import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useActiveSection } from '../hooks/useActiveSection';
import { EDITORIAL_EASE } from './MotionPrimitives';

const SECTION_IDS = BUSINESS_CONFIG.navLinks.map((l) => l.id);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS, 180);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav-light py-3 shadow-card' : 'glass-nav-dark py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-lemon rounded-lg"
            aria-label={`${BUSINESS_CONFIG.name} — Home`}
          >
            <BrandLogo
              variant={scrolled ? 'dark' : 'light'}
              size="md"
              className="group-hover:opacity-90 transition-opacity"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-1.5 transition-colors duration-300 ${
              scrolled
                ? 'bg-forest-50/80 border border-forest-100'
                : 'bg-forest-950/35 border border-white/15 backdrop-blur-md'
            }`}
          >
            {BUSINESS_CONFIG.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-3.5 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap rounded-full transition-colors duration-300 ${
                    isActive
                      ? scrolled
                        ? 'text-cream'
                        : 'text-forest-950'
                      : scrolled
                        ? 'text-charcoal hover:text-forest-700'
                        : 'text-cream/90 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className={`absolute inset-0 rounded-full -z-0 ${
                        scrolled ? 'bg-forest-800 shadow-sm' : 'bg-lemon shadow-sm'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <motion.a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className={`hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 shadow-sm ${
                scrolled
                  ? 'bg-forest-800 text-cream hover:bg-forest-700 hover:shadow-editorial'
                  : 'bg-lemon text-forest-950 hover:bg-lemon-bright hover:shadow-lemon'
              }`}
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors ${
                scrolled
                  ? 'bg-forest-800 text-cream hover:bg-forest-700'
                  : 'bg-white/15 text-white border border-white/25 hover:bg-white/25'
              }`}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] lg:hidden bg-forest-950/95 backdrop-blur-xl flex flex-col justify-between p-6 pt-6"
          >
            <div className="flex items-center justify-between">
              <BrandLogo variant="light" size="md" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full bg-white/10 text-cream flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2 my-auto py-8">
              {BUSINESS_CONFIG.navLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ delay: 0.05 + index * 0.05, duration: 0.4, ease: EDITORIAL_EASE }}
                  className={`font-display text-3xl sm:text-4xl font-semibold py-2.5 flex items-center justify-between border-b border-white/10 transition-colors ${
                    activeId === link.id ? 'text-lemon' : 'text-cream hover:text-lemon'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs font-sans font-semibold tracking-widest text-cream/40">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.4 }}
              className="space-y-3"
            >
              <a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-lemon text-forest-950 font-bold text-base shadow-lemon"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Contact Us on WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS_CONFIG.contact.phones[0].tel}`}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 border border-white/15 text-cream font-semibold text-sm"
              >
                <Phone className="w-4 h-4 text-lemon" />
                Call {BUSINESS_CONFIG.contact.phones[0].display}
              </a>
              <p className="text-center text-xs text-cream/55 pt-2">
                {BUSINESS_CONFIG.location.fullAddress}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
