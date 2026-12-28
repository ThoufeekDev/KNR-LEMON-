import React from 'react';
import { Sparkles } from 'lucide-react';

const TICKER_ITEMS = [
  '25+ Years of Experience',
  '500+ Wholesale Customers',
  'NEW: 2 kg & 5 kg Packed Pouches',
  'Onion, Garlic & Ginger Net Packs',
  'Fresh Lemons & Produce',
  'Punalur Town, Kollam, Kerala',
  'Wholesale & Retail Supply',
  'Trusted Long-Term Relationships',
];

export const MarqueeStrip: React.FC = () => {
  return (
    <div
      aria-label="Business highlights"
      className="relative bg-forest-900 text-cream py-3.5 sm:py-4 border-y border-lemon/20 overflow-hidden marquee-track select-none"
    >
      <div className="flex w-max animate-marquee-slow">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {TICKER_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-3 px-6 sm:px-8 text-xs sm:text-sm font-semibold tracking-[0.09em] uppercase text-cream/90 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-lemon flex-shrink-0" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
