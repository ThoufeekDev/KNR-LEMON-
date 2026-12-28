import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, PackageCheck, Scale, Sparkles, Timer } from 'lucide-react';
import { PACKED_POUCHES, PACK_SIZES, PackSizeId } from '../data/pouches';
import { buildPouchEnquiryUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  EDITORIAL_EASE,
  MaskedHeading,
  Reveal,
  SectionEyebrow,
  TiltCard,
} from './MotionPrimitives';

const POUCH_BENEFITS = [
  {
    icon: Eye,
    title: 'Easy Quality Check',
    description: 'Clear-view breathable pouches let buyers inspect freshness at a glance.',
  },
  {
    icon: Scale,
    title: '2 kg, 5 kg & More',
    description: 'Convenient pre-weighed packs tailored for both retail and bulk shoppers.',
  },
  {
    icon: Timer,
    title: 'Quick & Hassle-Free',
    description: 'Pick up neatly tied pouches quickly without waiting to sort loose produce.',
  },
  {
    icon: PackageCheck,
    title: 'Neat, Clean Handling',
    description: 'Sorted, packed, and easy to carry or stack for shops, hotels, and kitchens.',
  },
];

export const PackedPouches: React.FC = () => {
  const [selectedSize, setSelectedSize] = useState<PackSizeId>('2kg');
  const activeSizeOption = PACK_SIZES.find((s) => s.id === selectedSize) ?? PACK_SIZES[0];

  return (
    <section
      id="pouches"
      className="relative py-20 sm:py-28 lg:py-32 bg-cream-warm/70 border-y border-cream-deep overflow-hidden"
    >
      {/* Ambient soft highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[480px] rounded-full bg-lemon-soft/80 blur-3xl -translate-y-1/2"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[440px] h-[440px] rounded-full bg-leaf-pale/45 blur-3xl translate-y-1/3"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Pack Weight Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <SectionEyebrow label="New Initiative · Ready-Packed" className="mb-4" />
            <MaskedHeading className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-[1.12] tracking-[-0.02em]">
              Pre-Packed Pouches for Easy Buying
            </MaskedHeading>
            <Reveal delay={0.14}>
              <p className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed">
                Alongside our regular loose produce, we now pack fresh{' '}
                <strong className="text-forest-900 font-semibold">
                  onions, garlic, and ginger
                </strong>{' '}
                in convenient breathable mesh and plastic pouches — in{' '}
                <strong className="text-forest-900 font-semibold">2 kg, 5 kg, and custom</strong>{' '}
                weights so customers can easily inspect quality and pick up right away.
              </p>
            </Reveal>
          </div>

          {/* Interactive Pack Size Switcher */}
          <Reveal delay={0.2} className="lg:shrink-0">
            <div className="flex flex-col items-start lg:items-end gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest-700 pl-2 lg:pl-0">
                Select pack size to enquire:
              </span>
              <div
                role="tablist"
                aria-label="Choose packed pouch weight"
                className="inline-flex flex-wrap lg:flex-nowrap gap-1 p-1.5 rounded-full bg-white border border-forest-100 shadow-card"
              >
                {PACK_SIZES.map((size) => {
                  const isActive = selectedSize === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSize(size.id)}
                      className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors duration-300 ${
                        isActive ? 'text-forest-950' : 'text-charcoal-soft hover:text-forest-900'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="pouch-size-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-lemon shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{size.label}</span>
                    </button>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeSizeOption.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22 }}
                  className="text-xs text-charcoal-muted pl-2 lg:pl-0 lg:text-right max-w-xs"
                >
                  {activeSizeOption.description}
                </motion.p>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* 3 Pouch Product Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {PACKED_POUCHES.map((pouch, index) => {
            const enquiryUrl = buildPouchEnquiryUrl(pouch.enquiryLabel, activeSizeOption.label);
            return (
              <Reveal key={pouch.id} delay={0.1 + index * 0.08} className="h-full">
                <TiltCard className="h-full" maxTilt={3.5}>
                  <article className="group h-full flex flex-col rounded-[2rem] bg-white border border-forest-100 overflow-hidden shadow-card hover:shadow-editorial-lg hover:border-lemon-deep/50 transition-all duration-500">
                    {/* Enhanced Studio Image Frame */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#f2ede3]">
                      <img
                        src={pouch.image}
                        alt={pouch.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* New Launch Pill */}
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900 text-lemon text-[11px] font-bold uppercase tracking-[0.08em] shadow-md">
                        <Sparkles className="w-3 h-3" />
                        {pouch.badge}
                      </span>

                      {/* Live Selected Pack Size Pill */}
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${pouch.id}-${selectedSize}`}
                          initial={{ opacity: 0, scale: 0.8, y: -6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="absolute top-4 right-4 px-3 py-1 rounded-full bg-lemon text-forest-950 text-xs font-extrabold shadow-lemon"
                        >
                          {activeSizeOption.shortLabel}
                        </motion.span>
                      </AnimatePresence>

                      {/* Bottom Packaging Type Ribbon */}
                      <div className="absolute bottom-3.5 left-4 right-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-semibold text-forest-900 border border-forest-100/80 shadow-sm">
                          {pouch.packagingType}
                        </span>
                      </div>
                    </div>

                    {/* Content Body */}
                    <div className="flex flex-col flex-1 p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-bold text-forest-900 group-hover:text-forest-700 transition-colors">
                          {pouch.name}
                        </h3>
                      </div>

                      <p className="mt-2.5 text-sm sm:text-[15px] text-charcoal-soft leading-relaxed flex-1">
                        {pouch.description}
                      </p>

                      {/* Pack Weight Quick Indicators */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {PACK_SIZES.map((sz) => (
                          <button
                            key={sz.id}
                            type="button"
                            onClick={() => setSelectedSize(sz.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
                              selectedSize === sz.id
                                ? 'bg-forest-800 text-lemon border-forest-800'
                                : 'bg-cream text-charcoal-soft border-cream-deep hover:border-forest-200'
                            }`}
                          >
                            {sz.shortLabel}
                          </button>
                        ))}
                      </div>

                      {/* Dynamic WhatsApp Order/Enquiry Button */}
                      <motion.a
                        href={enquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-5 inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-2xl bg-forest-800 hover:bg-forest-700 text-cream font-bold text-sm transition-colors shadow-sm"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-lemon" />
                        <span>Enquire {activeSizeOption.shortLabel} Pack</span>
                      </motion.a>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* 4 Highlight Benefits Row */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {POUCH_BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={0.18 + idx * 0.06} className="h-full">
                <div className="h-full flex items-start gap-3.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-forest-100 p-4 sm:p-5 hover:border-leaf/40 hover:bg-white transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-forest-900">{item.title}</h4>
                    <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
