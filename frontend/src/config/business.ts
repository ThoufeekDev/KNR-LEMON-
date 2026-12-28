export interface PhoneEntry {
  display: string;
  tel: string;
  label: string;
}

export interface NavLink {
  id: string;
  label: string;
  href: string;
}

/**
 * Centralized Business Configuration
 * Update phone numbers, email, address, WhatsApp number, images, or map embed here
 * to automatically reflect changes across the entire website.
 */
export const BUSINESS_CONFIG = {
  name: 'KNR Lemon and Vegetables',
  shortName: 'KNR',
  tagline: 'Wholesale & Retail Produce Suppliers',
  experienceYears: 25,
  experienceLabel: '25+',
  wholesaleCustomers: 500,
  wholesaleCustomersLabel: '500+',
  location: {
    town: 'Punalur Town',
    district: 'Kollam',
    state: 'Kerala',
    country: 'India',
    pinCode: '691305',
    fullAddress: 'Punalur Town, Kollam, Kerala, India – 691305',
    shortLocation: 'Punalur, Kollam, Kerala',
    /**
     * Replace this Google Maps embed URL with your exact shop pin URL when ready.
     * In Google Maps: Share -> Embed a map -> Copy HTML -> use the `src` URL.
     */
    mapEmbedUrl:
      'https://maps.google.com/maps?q=9.0197,76.9255&z=14&output=embed',
    mapDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Punalur+Town+Kollam+Kerala+691305',
  },
  contact: {
    email: 'knrlemon@gmail.com',
    whatsappNumber: '918943591023',
    phones: [
      {
        display: '8943591023',
        tel: '+918943591023',
        label: 'Primary / WhatsApp',
      },
      {
        display: '8043071424',
        tel: '+918043071424',
        label: 'Secondary Line',
      },
    ] as PhoneEntry[],
  },
  branding: {
    logoLight: '/logo-light.png', // Crisp white + original lemon yellow (for dark green backgrounds)
    logoDark: '/logo.png', // Original charcoal + original lemon yellow (for light/cream backgrounds)
    logoGreen: '/logo-green.png', // Deep forest green + original lemon yellow (harmonized accent option)
  },
  media: {
    heroImage: '/images/hero-produce.jpg',
    aboutImage: '/images/about-produce.jpg',
    wholesaleImage: '/images/wholesale-produce.jpg',
    retailImage: '/images/retail-produce.jpg',
  },
  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'products', label: 'Our Products', href: '#products' },
    { id: 'pouches', label: 'Packed Pouches', href: '#pouches' },
    { id: 'wholesale', label: 'Wholesale', href: '#wholesale' },
    { id: 'contact', label: 'Contact Us', href: '#contact' },
  ] as NavLink[],
  whatsappMessages: {
    general: 'Hello KNR Lemon and Vegetables, I would like to enquire about your fresh vegetables.',
    wholesale:
      'Hello KNR Lemon and Vegetables, I am interested in wholesale vegetable purchasing. Please share your wholesale details.',
    retail:
      'Hello KNR Lemon and Vegetables, I would like to know more about your available fresh vegetables for retail purchasing.',
  },
  copyright: '© 2026 KNR Lemon and Vegetables. All Rights Reserved.',
} as const;
