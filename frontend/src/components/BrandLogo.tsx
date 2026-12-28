import React from 'react';
import { BUSINESS_CONFIG } from '../config/business';

interface BrandLogoProps {
  variant?: 'dark' | 'light' | 'green';
  size?: 'sm' | 'md' | 'lg';
  showDescriptor?: boolean;
  className?: string;
}

/**
 * Displays the official KNR transparent logo asset while strictly preserving
 * its original proportions and lemon-yellow color accent.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showDescriptor = true,
  className = '',
}) => {
  const src =
    variant === 'light'
      ? BUSINESS_CONFIG.branding.logoLight
      : variant === 'green'
        ? BUSINESS_CONFIG.branding.logoGreen
        : BUSINESS_CONFIG.branding.logoDark;

  const heightClass = {
    sm: 'h-7 sm:h-8',
    md: 'h-8 sm:h-9',
    lg: 'h-11 sm:h-12',
  }[size];

  const isLightText = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <img
        src={src}
        alt="KNR Lemon and Vegetables official logo"
        className={`${heightClass} w-auto object-contain transition-transform duration-300`}
        style={{ aspectRatio: '780 / 288' }}
      />
      {showDescriptor && (
        <span
          className={`flex flex-col leading-none border-l pl-2.5 sm:pl-3 ${
            isLightText ? 'border-white/25' : 'border-forest-800/20'
          }`}
        >
          <span
            className={`text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase ${
              isLightText ? 'text-lemon' : 'text-forest-700'
            }`}
          >
            Lemon &amp;
          </span>
          <span
            className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase mt-0.5 ${
              isLightText ? 'text-cream/90' : 'text-charcoal'
            }`}
          >
            Vegetables
          </span>
        </span>
      )}
    </span>
  );
};
