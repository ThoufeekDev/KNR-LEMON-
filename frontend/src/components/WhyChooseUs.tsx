import React from 'react';
import { motion } from 'framer-motion';
import { Award, Handshake, Leaf, MapPin, Store, Users } from 'lucide-react';
import { EDITORIAL_EASE, MaskedHeading, Reveal, SectionEyebrow } from './MotionPrimitives';

const REASONS = [
  {
    number: '01',
    icon: Award,
    title: '25+ Years of Experience',
    description:
      'Over two and a half decades of dedicated vegetable trading experience rooted in quality and dependability.',
  },
  {
    number: '02',
    icon: Users,
    title: '500+ Wholesale Customers',
    description:
      'Trusted by a growing network of retail shops, hotels, restaurants, and bulk buyers across the region.',
  },
  {
    number: '03',
    icon: Leaf,
    title: 'Fresh Quality Vegetables',
    description:
      'Every batch of lemons and vegetables is carefully selected to meet consistent freshness expectations.',
  },
  {
    number: '04',
    icon: Handshake,
    title: 'Reliable Customer Relationships',
    description:
      'Built on honesty, consistent service, and long-term partnerships that keep our buyers returning.',
  },
  {
    number: '05',
    icon: Store,
    title: 'Wholesale and Retail Supply',
    description:
      'Serving both bulk business orders and everyday household vegetable requirements under one roof.',
  },
  {
    number: '06',
    icon: MapPin,
    title: 'Convenient Location in Punalur',
    description:
      'Well-situated in Punalur Town, Kollam, Kerala (691305) for straightforward access and quick enquiries.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-us"
      className="relative py-20 sm:py-28 lg:py-32 bg-cream overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <SectionEyebrow label="The KNR Advantage" className="mb-4 flex justify-center" />
          <MaskedHeading className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-[1.12] tracking-[-0.02em]">
            Why Choose KNR Lemon and Vegetables?
          </MaskedHeading>
          <Reveal delay={0.14}>
            <p className="mt-4 text-base sm:text-lg text-charcoal-soft leading-relaxed">
              Decades of hands-on market experience paired with a straightforward promise: fresh
              produce, dependable service, and genuine customer care.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.number} delay={idx * 0.06} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  className="group relative h-full rounded-3xl bg-white border border-forest-100 p-7 sm:p-8 shadow-card hover:shadow-editorial hover:border-leaf/40 transition-all duration-300 overflow-hidden"
                >
                  {/* Animated bottom highlight bar */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-forest-800 via-leaf-soft to-lemon scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
                  />

                  <div className="flex items-start justify-between mb-6">
                    <div className="w-13 h-13 p-3.5 rounded-2xl bg-forest-50 text-forest-800 group-hover:bg-forest-800 group-hover:text-lemon transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-display text-3xl font-bold text-forest-100 group-hover:text-lemon/70 transition-colors duration-300">
                      {reason.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-[22px] font-bold text-forest-900 leading-snug">
                    {reason.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-charcoal-soft leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
