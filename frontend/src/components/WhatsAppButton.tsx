import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WHATSAPP_LINKS } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import { EDITORIAL_EASE } from './MotionPrimitives';

/**
 * Persistent floating WhatsApp Business action button visible across the entire site.
 */
export const WhatsAppButton: React.FC = () => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 1.0, ease: EDITORIAL_EASE }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 flex items-center gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Expanding Hover Label on Desktop */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 12, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.96 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-forest-950 text-cream text-xs font-bold tracking-wide shadow-editorial-lg border border-lemon/30 whitespace-nowrap"
          >
            Chat on WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      {/* Main Circular Button with Breathing Pulse Ring */}
      <motion.a
        href={WHATSAPP_LINKS.general}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact KNR Lemon and Vegetables on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-6px_rgba(37,211,102,0.6)] hover:bg-[#1fb858] transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-lemon"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring pointer-events-none"
        />
        <WhatsAppIcon className="relative z-10 w-7 h-7 sm:w-8 sm:h-8" />
      </motion.a>
    </motion.div>
  );
};
