import React from 'react';
import { motion } from 'framer-motion';
import { Building2, ShoppingBasket, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { EDITORIAL_EASE, MaskedHeading, Reveal, SectionEyebrow } from './MotionPrimitives';

const WHOLESALE_HIGHLIGHTS = [
  'Bulk quantities for retailers & vegetable shops',
  'Trusted by hotels, restaurants & caterers',
  'Consistent quality across 500+ wholesale partners',
  '25+ years of dependable trade relationships',
];

const RETAIL_HIGHLIGHTS = [
  'Fresh everyday kitchen vegetables & lemons',
  'Quality-focused selection for households',
  'Direct enquiry via WhatsApp or phone',
  'Conveniently located in Punalur Town',
];

export const Wholesale: React.FC = () => {
  return (
    <section
      id="wholesale"
      className="relative py-20 sm:py-28 lg:py-32 bg-forest-950 bg-grain text-cream overflow-hidden"
    >
      {/* Ambient Radial Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[540px] h-[540px] rounded-full bg-leaf/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[440px] h-[440px] rounded-full bg-lemon/12 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <SectionEyebrow label="Supply Solutions" variant="dark" className="mb-4" />
          <MaskedHeading className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-cream leading-[1.12] tracking-[-0.02em]">
            Wholesale and Retail Vegetable Supply
          </MaskedHeading>
          <Reveal delay={0.14}>
            <p className="mt-4 text-base sm:text-lg text-cream/75 leading-relaxed">
              Whether you run a hotel, restaurant, retail shop, or are shopping for your home in
              Punalur and Kollam, KNR Lemon and Vegetables brings 25+ years of dependable supply.
            </p>
          </Reveal>
        </div>

        {/* Two Distinct Service Cards (Wholesale prominently emphasized) */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* WHOLESALE SUPPLY — Featured Card */}
          <Reveal delay={0.12} className="lg:col-span-7 flex">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="group relative flex flex-col w-full rounded-[2rem] bg-gradient-to-br from-forest-800 via-forest-900 to-forest-950 border border-lemon/35 overflow-hidden shadow-editorial-lg"
            >
              {/* Subtle animated lemon sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 lemon-shimmer z-10"
              />

              {/* Image Strip */}
              <div className="relative aspect-[16/9] sm:aspect-[21/10] overflow-hidden">
                <img
                  src={BUSINESS_CONFIG.media.wholesaleImage}
                  alt="Bulk fresh vegetables packed for wholesale supply to shops, hotels, and restaurants in Kollam"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/35 to-transparent" />

                <span className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lemon text-forest-950 text-xs font-extrabold uppercase tracking-[0.1em] shadow-lemon">
                  <Building2 className="w-3.5 h-3.5" />
                  Primary Focus · Bulk Orders
                </span>
              </div>

              {/* Card Body */}
              <div className="relative z-20 flex flex-col flex-1 p-7 sm:p-9">
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-cream leading-tight">
                  Wholesale Supply
                </h3>
                <p className="mt-4 text-sm sm:text-base text-cream/82 leading-relaxed">
                  We supply fresh vegetables in bulk quantities to retailers, shops, hotels,
                  restaurants, and other businesses.
                </p>
                <p className="mt-3 text-sm sm:text-base text-cream/82 leading-relaxed">
                  With 25+ years of experience and 500+ wholesale customers, we understand the
                  importance of quality, consistency, and reliable business relationships.
                </p>

                <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                  {WHOLESALE_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-cream/90 leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-lemon flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8 flex flex-col sm:flex-row gap-3">
                  <motion.a
                    href={WHATSAPP_LINKS.wholesale}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-lemon hover:bg-lemon-bright text-forest-950 font-bold text-sm sm:text-base shadow-lemon transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Contact for Wholesale Enquiries</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                  <a
                    href={`tel:${BUSINESS_CONFIG.contact.phones[0].tel}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white/10 hover:bg-white/20 text-cream border border-white/20 font-semibold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4 text-lemon" />
                    <span>{BUSINESS_CONFIG.contact.phones[0].display}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* RETAIL SUPPLY — Warm Editorial Contrast Card */}
          <Reveal delay={0.22} className="lg:col-span-5 flex">
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="group flex flex-col w-full rounded-[2rem] bg-cream text-charcoal border border-cream-deep overflow-hidden shadow-editorial-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={BUSINESS_CONFIG.media.retailImage}
                  alt="Curated everyday fresh vegetables and lemons for retail customers in Punalur"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent" />
                <span className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-800 text-cream text-xs font-bold uppercase tracking-[0.1em] shadow-md">
                  <ShoppingBasket className="w-3.5 h-3.5 text-lemon" />
                  Everyday Produce
                </span>
              </div>

              <div className="flex flex-col flex-1 p-7 sm:p-8">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-forest-900 leading-tight">
                  Retail Supply
                </h3>
                <p className="mt-4 text-sm sm:text-base text-charcoal-soft leading-relaxed">
                  We also serve customers looking for quality vegetables for their everyday needs.
                  Get in touch with us to know more about our available products.
                </p>

                <ul className="mt-6 space-y-3">
                  {RETAIL_HIGHLIGHTS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-leaf flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <motion.a
                    href={WHATSAPP_LINKS.retail}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2.5 w-full px-6 py-4 rounded-full bg-forest-800 hover:bg-forest-700 text-cream font-bold text-sm sm:text-base shadow-editorial transition-colors"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-lemon" />
                    <span>Contact Us</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
