import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Users, ShieldCheck, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  MaskedHeading,
  Reveal,
  SectionEyebrow,
} from './MotionPrimitives';

const STATS = [
  {
    icon: Award,
    numeric: 25,
    suffix: '+',
    label: 'Years of Experience',
    caption: 'Serving Punalur with steady trust',
  },
  {
    icon: Users,
    numeric: 500,
    suffix: '+',
    label: 'Wholesale Customers',
    caption: 'Shops, hotels, restaurants & traders',
  },
  {
    icon: ShieldCheck,
    numeric: null,
    display: 'Quality-Focused',
    label: 'Service',
    caption: 'Carefully selected fresh produce',
  },
];

export const About: React.FC = () => {
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 lg:py-32 bg-cream overflow-hidden"
    >
      {/* Soft organic background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[520px] h-[520px] rounded-full bg-leaf-pale/45 blur-3xl -translate-y-1/2 translate-x-1/3"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 relative">
            <Reveal direction="right" distance={34}>
              <div
                ref={imageWrapRef}
                className="relative rounded-3xl overflow-hidden shadow-editorial-lg aspect-[4/5] bg-forest-900"
              >
                <motion.img
                  style={{ y: imgY, scale: 1.12 }}
                  src={BUSINESS_CONFIG.media.aboutImage}
                  alt="Fresh vegetables and lemons thoughtfully arranged at KNR Lemon and Vegetables, Punalur"
                  loading="lazy"
                  className="w-full h-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />

                {/* Floating location pill on bottom of image */}
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-cream/95 backdrop-blur-md p-4 shadow-editorial flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-800 text-lemon flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-forest-700">
                      Established in
                    </p>
                    <p className="text-sm font-bold text-charcoal">
                      {BUSINESS_CONFIG.location.town}, {BUSINESS_CONFIG.location.district}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Subtle rotated accent badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.75, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
              className="hidden sm:flex absolute -top-6 -right-6 w-28 h-28 rounded-full bg-lemon text-forest-950 flex-col items-center justify-center shadow-lemon border-4 border-cream text-center leading-tight z-10"
            >
              <span className="font-display text-2xl font-extrabold">25+</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.1em]">
                Years of Trust
              </span>
            </motion.div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7">
            <SectionEyebrow label="Our Story & Heritage" className="mb-4" />

            <MaskedHeading className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-[1.12] tracking-[-0.02em]">
              About KNR Lemon and Vegetables
            </MaskedHeading>

            <div className="mt-7 space-y-5 text-base sm:text-[17px] text-charcoal-soft leading-relaxed">
              <Reveal delay={0.1}>
                <p>
                  With over <strong className="text-forest-800 font-semibold">25 years of experience</strong>{' '}
                  in the vegetable trading industry, KNR Lemon and Vegetables has built a reputation
                  for quality, reliability, and customer satisfaction.
                </p>
              </Reveal>
              <Reveal delay={0.16}>
                <p>
                  Located in Punalur, Kollam, Kerala, we proudly serve wholesale and retail customers
                  with a wide range of fresh vegetables and lemons.
                </p>
              </Reveal>
              <Reveal delay={0.22}>
                <p>
                  Over the years, we have developed strong relationships with more than{' '}
                  <strong className="text-forest-800 font-semibold">500 wholesale customers</strong>{' '}
                  who trust us for consistent quality, dependable service, and competitive pricing.
                </p>
              </Reveal>
              <Reveal delay={0.28}>
                <blockquote className="relative pl-5 border-l-[3px] border-lemon py-1 text-forest-900 font-display italic text-lg sm:text-xl leading-snug">
                  “Our mission is simple: to provide fresh, quality vegetables while building
                  long-term relationships with every customer.”
                </blockquote>
              </Reveal>
            </div>

            {/* Three Prominent Statistics */}
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {STATS.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <Reveal key={stat.label} delay={0.2 + idx * 0.08} className="h-full">
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="h-full rounded-2xl bg-white border border-forest-100 p-5 shadow-card hover:shadow-editorial hover:border-forest-200 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-700 flex items-center justify-center mb-3.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <p className="font-display text-2xl sm:text-[28px] font-bold text-forest-900 leading-tight">
                        {stat.numeric !== null ? (
                          <AnimatedCounter value={stat.numeric} suffix={stat.suffix} />
                        ) : (
                          <span>{stat.display}</span>
                        )}
                      </p>
                      <p className="text-sm font-bold text-charcoal mt-1">{stat.label}</p>
                      <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                        {stat.caption}
                      </p>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
