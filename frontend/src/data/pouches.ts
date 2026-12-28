export type PackSizeId = '2kg' | '5kg' | 'custom';

export interface PackSizeOption {
  id: PackSizeId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface PackedPouchItem {
  id: string;
  name: string;
  enquiryLabel: string;
  badge: string;
  packagingType: string;
  description: string;
  /** Easy to swap with your real pouch photographs in frontend/public/images/ */
  image: string;
  alt: string;
  accentColor: string;
  sampleNote?: string;
}

export const PACK_SIZES: PackSizeOption[] = [
  {
    id: '2kg',
    label: '2 kg Pack',
    shortLabel: '2 kg',
    description: 'Ideal for everyday retail buyers, homes & small kitchens.',
  },
  {
    id: '5kg',
    label: '5 kg Pack',
    shortLabel: '5 kg',
    description: 'Convenient size for shops, caterers, hotels & restaurants.',
  },
  {
    id: 'custom',
    label: 'Custom / Bulk',
    shortLabel: 'Bulk',
    description: 'Message us for other pouch weights or bulk wholesale orders.',
  },
];

/**
 * KNR Lemon and Vegetables — New Ready-Packed Net/Plastic Pouch Range
 * Note: Intentionally omits invented prices or live stock counts.
 */
export const PACKED_POUCHES: PackedPouchItem[] = [
  {
    id: 'onion-pouch',
    name: 'Onion Net Pouch',
    enquiryLabel: 'Onion Net Pouch',
    badge: 'New Launch',
    packagingType: 'Red Breathable Net Pouch',
    description:
      'Fresh, firm red onions packed neatly in clear-view mesh pouches so buyers can easily check quality before pickup.',
    image: '/images/pouch-onion.jpg',
    alt: 'Fresh red onions pre-packed in a breathable red mesh net pouch for KNR Lemon and Vegetables',
    accentColor: 'bg-rose-600',
  },
  {
    id: 'garlic-pouch',
    name: 'Garlic Net Pouch',
    enquiryLabel: 'Garlic Net Pouch',
    badge: 'New Launch',
    packagingType: 'Breathable Mesh Net Pouch',
    description:
      'Whole, clean ivory garlic bulbs packed securely in ventilated net pouches for simple inspection and easy handling.',
    image: '/images/pouch-garlic.jpg',
    alt: 'Whole garlic bulbs pre-packed in a breathable white mesh net pouch for KNR Lemon and Vegetables',
    accentColor: 'bg-amber-600',
  },
  {
    id: 'ginger-pouch',
    name: 'Ginger Pouch',
    enquiryLabel: 'Ginger Pouch',
    badge: 'Also Available',
    packagingType: 'Ready-Weighed Pouch Pack',
    description:
      'Fresh golden ginger roots neatly weighed and packed into convenient pouches for quick retail and wholesale purchase.',
    image: '/images/pouch-ginger.jpg',
    alt: 'Fresh golden ginger roots available in ready-weighed packed pouches from KNR Lemon and Vegetables',
    accentColor: 'bg-forest-700',
    sampleNote: 'Packaged in 2 kg, 5 kg & custom weights on request',
  },
];
