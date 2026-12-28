import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS, ProductCategory } from '../data/products';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { ProductCard } from './ProductCard';
import { MaskedHeading, Reveal, SectionEyebrow } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="products" className="relative py-20 sm:py-28 lg:py-32 bg-white overflow-hidden">
      {/* Subtle decorative cream wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full bg-lemon-soft/70 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <SectionEyebrow label="Our Produce Selection" className="mb-4" />
            <MaskedHeading className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-[1.12] tracking-[-0.02em]">
              Fresh Vegetables, Quality You Can Trust
            </MaskedHeading>
            <Reveal delay={0.14}>
              <p className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed">
                Explore our range of fresh vegetables and produce, carefully selected to meet your
                quality expectations. Tap any product to enquire directly on WhatsApp.
              </p>
            </Reveal>
          </div>

          {/* Interactive Category Filter Tabs */}
          <Reveal delay={0.2} className="lg:shrink-0">
            <div
              role="tablist"
              aria-label="Filter vegetables by category"
              className="inline-flex flex-wrap lg:flex-nowrap gap-1 p-1.5 rounded-full bg-cream-warm border border-cream-deep"
            >
              {PRODUCT_CATEGORIES.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${
                      isActive ? 'text-cream' : 'text-charcoal-soft hover:text-forest-900'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="product-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-forest-800 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Animated Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Custom Order Banner */}
        <Reveal delay={0.2} className="mt-14">
          <div className="rounded-3xl bg-cream border border-forest-100 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-lemon/30 text-forest-900 flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-forest-900">
                  Looking for specific vegetables or bulk quantities?
                </h3>
                <p className="mt-1 text-sm sm:text-base text-charcoal-soft">
                  Message us on WhatsApp and our team will share details on today’s available
                  produce.
                </p>
              </div>
            </div>
            <motion.a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-forest-800 hover:bg-forest-700 text-cream font-bold text-sm sm:text-base whitespace-nowrap shadow-editorial transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 text-lemon" />
              <span>Ask on WhatsApp</span>
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
