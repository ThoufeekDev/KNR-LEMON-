export type ProductCategory = 'all' | 'essentials' | 'citrus-spice' | 'fresh-greens';

export interface Product {
  id: string;
  name: string;
  /** Used in the pre-filled WhatsApp enquiry message */
  enquiryName: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  /** Easy to replace: swap the file in frontend/public/images/ or update path here */
  image: string;
  alt: string;
  featured?: boolean;
}

export interface ProductCategoryTab {
  id: ProductCategory;
  label: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryTab[] = [
  { id: 'all', label: 'All Produce' },
  { id: 'essentials', label: 'Daily Essentials' },
  { id: 'citrus-spice', label: 'Lemon & Aromatics' },
  { id: 'fresh-greens', label: 'Fresh & Leafy' },
];

/**
 * KNR Lemon and Vegetables — Product Catalogue
 * Note: Intentionally excludes invented prices or live stock availability.
 * Replace any image by dropping your actual photograph into `frontend/public/images/`
 * with the matching filename, or updating the `image` field below.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'lemon',
    name: 'Lemon',
    enquiryName: 'lemons',
    category: 'citrus-spice',
    categoryLabel: 'Signature Produce',
    description:
      'Bright, juicy, aromatic lemons selected for vibrant freshness — our specialty for wholesale and retail customers.',
    image: '/images/lemon.jpg',
    alt: 'Fresh ripe yellow lemons with glossy green leaves for wholesale and retail in Punalur',
    featured: true,
  },
  {
    id: 'potato',
    name: 'Potato',
    enquiryName: 'potatoes',
    category: 'essentials',
    categoryLabel: 'Daily Essential',
    description:
      'Firm, clean, versatile potatoes ideal for everyday kitchens, hotels, restaurants, and bulk wholesale supply.',
    image: '/images/potato.jpg',
    alt: 'Clean golden-brown farm potatoes available at KNR Lemon and Vegetables, Punalur',
  },
  {
    id: 'onion',
    name: 'Onion',
    enquiryName: 'onions',
    category: 'essentials',
    categoryLabel: 'Daily Essential',
    description:
      'Crisp red onions with rich flavour and firm skins, sorted carefully to meet wholesale and retail quality standards.',
    image: '/images/onion.jpg',
    alt: 'Fresh red onions supplied by KNR Lemon and Vegetables in Kollam',
  },
  {
    id: 'carrot',
    name: 'Carrot',
    enquiryName: 'carrots',
    category: 'fresh-greens',
    categoryLabel: 'Fresh Produce',
    description:
      'Vibrant orange carrots with crisp crunch and natural sweetness, carefully chosen for consistent quality.',
    image: '/images/carrot.jpg',
    alt: 'Fresh orange carrots with green tops for retail and wholesale in Punalur',
  },
  {
    id: 'ginger',
    name: 'Ginger',
    enquiryName: 'ginger',
    category: 'citrus-spice',
    categoryLabel: 'Aromatic Root',
    description:
      'Fresh, plump ginger roots prized for their warm aroma and clean texture across Kerala kitchens and catering.',
    image: '/images/ginger.jpg',
    alt: 'Fresh golden ginger rhizomes available at KNR Lemon and Vegetables',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    enquiryName: 'tomatoes',
    category: 'essentials',
    categoryLabel: 'Daily Essential',
    description:
      'Glossy, ripe red tomatoes chosen for balanced firmness and rich natural taste for daily cooking and bulk buyers.',
    image: '/images/tomato.jpg',
    alt: 'Ripe glossy red vine tomatoes from KNR Lemon and Vegetables, Punalur',
  },
  {
    id: 'green-chilli',
    name: 'Green Chilli',
    enquiryName: 'green chillies',
    category: 'citrus-spice',
    categoryLabel: 'Fresh Spice',
    description:
      'Slender, crisp emerald-green chillies bringing lively aroma and authentic heat to every dish.',
    image: '/images/green-chilli.jpg',
    alt: 'Fresh emerald-green Indian chillies supplied in Punalur, Kollam',
  },
  {
    id: 'garlic',
    name: 'Garlic',
    enquiryName: 'garlic',
    category: 'citrus-spice',
    categoryLabel: 'Aromatic Bulb',
    description:
      'Firm ivory garlic bulbs with clean papery skins and rich cloves, suited for both retail homes and bulk kitchens.',
    image: '/images/garlic.jpg',
    alt: 'Whole ivory-white garlic bulbs and cloves from KNR Lemon and Vegetables',
  },
  {
    id: 'cabbage',
    name: 'Cabbage',
    enquiryName: 'cabbage',
    category: 'fresh-greens',
    categoryLabel: 'Leafy Produce',
    description:
      'Tightly packed, crisp green cabbage heads selected for fresh outer leaves and dependable kitchen quality.',
    image: '/images/cabbage.jpg',
    alt: 'Fresh crisp green head of cabbage available in Punalur',
  },
  {
    id: 'other-vegetables',
    name: 'Other Fresh Vegetables',
    enquiryName: 'fresh vegetables',
    category: 'fresh-greens',
    categoryLabel: 'Wide Assortment',
    description:
      'A rotating range of everyday fresh vegetables to complete your wholesale order or household basket. Enquire for today’s lineup.',
    image: '/images/other-vegetables.jpg',
    alt: 'Assorted fresh vegetables including brinjal, okra, capsicum, beans and herbs',
  },
];
