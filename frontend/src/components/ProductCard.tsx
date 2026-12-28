import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Product } from '../data/products';
import { buildProductEnquiryUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { EDITORIAL_EASE, TiltCard } from './MotionPrimitives';

interface ProductCardProps {
  product: Product;
  index: number;
}

export const ProductCard = React.forwardRef<HTMLElement, ProductCardProps>(
  ({ product, index }, ref) => {
    const enquiryUrl = buildProductEnquiryUrl(product.enquiryName);

    return (
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, y: 26, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
        transition={{ duration: 0.55, delay: Math.min(index * 0.045, 0.36), ease: EDITORIAL_EASE }}
        className="h-full"
      >
        <TiltCard className="h-full" maxTilt={3.5}>
          <div className="group h-full flex flex-col rounded-3xl bg-white border border-forest-100/90 overflow-hidden shadow-card hover:shadow-editorial-lg hover:border-forest-200 transition-all duration-500">
            {/* Image Frame */}
            <div className="relative aspect-[4/3] overflow-hidden bg-cream-warm">
              <img
                src={product.image}
                alt={product.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              {/* Soft bottom vignette on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Category / Signature Badge */}
              <span
                className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.06em] uppercase shadow-sm backdrop-blur-md ${
                  product.featured
                    ? 'bg-lemon text-forest-950'
                    : 'bg-cream/92 text-forest-800 border border-forest-100/80'
                }`}
              >
                {product.categoryLabel}
              </span>

              {/* Corner Quick Icon */}
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Quick WhatsApp enquiry for ${product.name}`}
                className="absolute bottom-3.5 right-3.5 w-10 h-10 rounded-full bg-forest-900/90 text-lemon flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-lemon hover:text-forest-950"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Content Body */}
            <div className="flex flex-col flex-1 p-5 sm:p-6">
              <h3 className="font-display text-xl sm:text-[22px] font-bold text-forest-900 group-hover:text-forest-700 transition-colors">
                {product.name}
              </h3>
              <p className="mt-2 text-sm text-charcoal-soft leading-relaxed flex-1">
                {product.description}
              </p>

              {/* WhatsApp Enquiry Button */}
              <motion.a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="mt-5 inline-flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl bg-forest-50 text-forest-800 border border-forest-200/80 font-bold text-sm group-hover:bg-forest-800 group-hover:text-cream group-hover:border-forest-800 transition-all duration-300"
              >
                <WhatsAppIcon className="w-4 h-4 text-leaf group-hover:text-lemon transition-colors" />
                <span>Enquire on WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </TiltCard>
      </motion.article>
    );
  }
);

ProductCard.displayName = 'ProductCard';
