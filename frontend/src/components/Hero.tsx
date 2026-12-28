import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, MapPin, ShieldCheck, Users } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { EDITORIAL_EASE } from './MotionPrimitives';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Parallax depth transforms tied smoothly to scroll
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  const handleExploreClick = () => {
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-forest-950"
    >
      {/* Parallax Background Photograph */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={BUSINESS_CONFIG.media.heroImage}
          alt="Fresh vegetables and bright yellow lemons arranged for wholesale and retail supply by KNR Lemon and Vegetables"
          className="w-full h-full object-cover object-center"
        />
        {/* Layered editorial gradient scrims for crisp contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/92 via-forest-950/76 to-forest-950/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/45" />
      </motion.div>

      {/* Subtle Ambient Decorative Glows */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.18, 0.3, 0.18], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-leaf-light/25 blur-3xl z-0"
      />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.12, 0.22, 0.12], scale: [1, 1.12, 1] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute bottom-12 right-[8%] w-[360px] h-[360px] rounded-full bg-lemon/20 blur-3xl z-0"
      />

      {/* Main Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20 sm:pt-32 sm:pb-24"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left Headline Column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-forest-900/75 border border-lemon/35 backdrop-blur-md text-xs sm:text-sm font-semibold text-lemon tracking-wide mb-6"
            >
              <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{BUSINESS_CONFIG.location.shortLocation} · Wholesale &amp; Retail</span>
            </motion.div>

            {/* Staggered Masked Editorial Heading */}
            <h1 className="font-display text-[clamp(2.45rem,5.4vw,4.85rem)] font-bold leading-[1.06] tracking-[-0.025em] text-cream">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
                  className="block"
                >
                  Fresh Vegetables.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.3, ease: EDITORIAL_EASE }}
                  className="block text-lemon italic font-semibold"
                >
                  Trusted Quality.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  initial={{ y: '108%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
                  className="block"
                >
                  25 Years of Excellence.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.56, ease: EDITORIAL_EASE }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-cream/85 max-w-2xl leading-relaxed font-normal"
            >
              Your trusted partner for fresh vegetables and lemons in Punalur. Delivering quality
              produce and building lasting relationships with wholesale and retail customers for over
              25 years.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.7, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4"
            >
              <motion.button
                type="button"
                onClick={handleExploreClick}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-lemon text-forest-950 font-bold text-sm sm:text-base shadow-lemon hover:bg-lemon-bright transition-colors"
              >
                <span>Explore Our Products</span>
                <ArrowDownRight className="w-5 h-5" />
              </motion.button>

              <motion.a
                href={WHATSAPP_LINKS.general}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-cream border border-white/25 backdrop-blur-md font-semibold text-sm sm:text-base transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 text-lemon" />
                <span>Contact Us on WhatsApp</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Floating Trust Cards */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.78, ease: EDITORIAL_EASE }}
              className="w-full sm:w-auto lg:w-72 rounded-2xl bg-forest-950/65 backdrop-blur-xl border border-white/15 p-4 sm:p-5 text-cream shadow-editorial-lg animate-float-slow"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-lemon/15 border border-lemon/30 flex items-center justify-center text-lemon flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold leading-none text-lemon">25+ Years</p>
                  <p className="text-xs text-cream/75 mt-1 font-medium">
                    Proven Vegetable Trading Legacy
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.9, ease: EDITORIAL_EASE }}
              className="w-full sm:w-auto lg:w-72 rounded-2xl bg-forest-950/65 backdrop-blur-xl border border-white/15 p-4 sm:p-5 text-cream shadow-editorial-lg"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-leaf-soft/20 border border-leaf-soft/35 flex items-center justify-center text-leaf-pale flex-shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold leading-none text-cream">500+</p>
                  <p className="text-xs text-cream/75 mt-1 font-medium">
                    Trusted Wholesale Customers
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2 text-cream/65"
      >
        <span className="text-[10px] uppercase tracking-[0.22em] font-semibold">Scroll</span>
        <span className="w-5 h-8 rounded-full border border-cream/35 flex justify-center p-1">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-lemon"
          />
        </span>
      </motion.div>
    </section>
  );
};
