import { BUSINESS_CONFIG } from '../config/business';

/**
 * Generates a WhatsApp Business click-to-chat URL with pre-filled message.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}

/**
 * Generates a dynamic WhatsApp product enquiry link.
 */
export function buildProductEnquiryUrl(productEnquiryName: string): string {
  const message = `Hello ${BUSINESS_CONFIG.name}, I am interested in purchasing ${productEnquiryName}. Please share the details.`;
  return buildWhatsAppUrl(message);
}

/**
 * Generates a dynamic WhatsApp enquiry link for the new packed net/plastic pouch range.
 */
export function buildPouchEnquiryUrl(pouchName: string, packSizeLabel: string): string {
  const message = `Hello ${BUSINESS_CONFIG.name}, I am interested in the ${packSizeLabel} ${pouchName}. Please share the details.`;
  return buildWhatsAppUrl(message);
}

/**
 * Pre-built links for common actions across the site.
 */
export const WHATSAPP_LINKS = {
  general: buildWhatsAppUrl(BUSINESS_CONFIG.whatsappMessages.general),
  wholesale: buildWhatsAppUrl(BUSINESS_CONFIG.whatsappMessages.wholesale),
  retail: buildWhatsAppUrl(BUSINESS_CONFIG.whatsappMessages.retail),
} as const;
