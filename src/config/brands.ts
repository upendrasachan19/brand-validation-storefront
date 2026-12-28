/**
 * EDITABLE BRAND + PRODUCT CONFIG
 * --------------------------------
 * Change brand names, taglines, prices, copy and images here.
 * Images live in /public/images — replace a file or point `image` at a new one.
 * Prices are in INR.
 */

export type LineId = 'resort' | 'atelier'
export type ResortCategory = 'combos' | 'bikinis' | 'sarongs'

export interface Product {
  id: string
  name: string
  price: number
  image: string
  imageAlt: string
  description: string
  badge?: string
  hero?: boolean
  category?: ResortCategory
}

export interface BrandConfig {
  line: LineId
  /** Brand name shown in the header, hero and footer. */
  name: string
  /** Small label above the brand name. */
  eyebrow: string
  tagline: string
  heroTitle: string
  heroAccent: string
  heroBody: string
  heroImage: string
  heroImageAlt: string
  priceRange: string
  sizes: string[]
  reassurance: string[]
  ctaLabel: string
  modalTitle: string
  modalBody: string
  successTitle: string
  successBody: string
  products: Product[]
}

const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

/** Resort line — bikinis & sarongs. Placeholder brand name: edit "SOLÉA RESORT" to your real name. */
export const resortBrand: BrandConfig = {
  line: 'resort',
  name: 'SOLÉA RESORT', // ← editable placeholder brand name
  eyebrow: 'Resort 2027 · First Drop',
  tagline: 'Designed swim & cover-ups for slow coastal days',
  heroTitle: 'Lace, light &',
  heroAccent: 'salt air.',
  heroBody:
    'Crochet-lace and scalloped bikinis with sheer wrap sarongs, designed as easy resort sets. Join the first drop list to get early access before launch.',
  heroImage: img('resort-5.jpg'),
  heroImageAlt: 'Model in a sunset coral draped halter top on a whitewashed balcony overlooking the sea',
  priceRange: '₹499 – ₹999',
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  reassurance: ['Fully lined', 'Removable pads', 'Adjustable tie-up fit', 'Resort & poolside wear'],
  ctaLabel: 'Reserve Set',
  modalTitle: 'First Drop Opening Soon',
  modalBody:
    'Our first small batch is opening soon. Leave your WhatsApp number for early access and a launch-week offer on this set.',
  successTitle: "You're on the list",
  successBody: "We'll message you on WhatsApp as soon as the first drop opens. No payment has been taken.",
  products: [
    {
      id: 'resort-ivory-crochet-tie',
      name: 'Ivory Crochet-Lace Tie Bikini Set',
      price: 849,
      image: img('resort-1.jpg'),
      imageAlt: 'Model in an ivory crochet-lace resort look on a sunlit coastal villa terrace',
      description: 'Hand-look crochet lace with adjustable tie straps and side ties.',
      category: 'bikinis',
    },
    {
      id: 'resort-terracotta-scallop-combo',
      name: 'Terracotta Scallop-Lace Bikini + Sheer Sarong Combo',
      price: 999,
      image: img('resort-terracotta-combo.jpg'),
      imageAlt: 'Terracotta scallop-lace bikini with sheer sarong by a pool',
      description: 'Scalloped lace bikini paired with a matching sheer sarong.',
      badge: 'Bestseller · Hero Combo',
      hero: true,
      category: 'combos',
    },
    {
      id: 'resort-olive-wrap-tie',
      name: 'Olive Wrap-Tie Resort Bikini',
      price: 799,
      image: img('resort-3.jpg'),
      imageAlt: 'Model in an olive wrap-tie top on a sandy beach',
      description: 'Soft olive tones with a flattering wrap-tie silhouette.',
      category: 'bikinis',
    },
    {
      id: 'resort-noir-strappy-combo',
      name: 'Noir Strappy Lace Poolside Bikini + Matching Sarong',
      price: 999,
      image: img('resort-ivory-crochet.jpg'),
      imageAlt: 'Ivory crochet-lace tie bikini set styled flat on linen',
      description: 'Strappy lace bikini with a matching sarong for evening poolside looks.',
      badge: 'Hero Combo',
      hero: true,
      category: 'combos',
    },
    {
      id: 'resort-sunset-drape-halter',
      name: 'Sunset Drape Halter Bikini',
      price: 899,
      image: img('resort-5.jpg'),
      imageAlt: 'Model in a sunset coral draped halter top by the sea',
      description: 'Draped halter neckline with a warm, sunlit palette.',
      category: 'bikinis',
    },
    {
      id: 'resort-coastal-sheer-sarong',
      name: 'Coastal Sheer Wrap Sarong',
      price: 499,
      image: img('resort-sarong-coastal.jpg'),
      imageAlt: 'Sheer wrap sarong flowing over a wooden lounger by the sea',
      description: 'Lightweight sheer wrap that pairs with every set in the collection.',
      category: 'sarongs',
    },
  ],
}

/** Atelier line — custom designer blouses & corsets. */
export const atelierBrand: BrandConfig = {
  line: 'atelier',
  name: 'RARE & RISK ATELIER', // ← editable brand name
  eyebrow: 'Couture · Private First Drop',
  tagline: 'Made to your measure, finished by hand',
  heroTitle: 'Couture blouses & corsets,',
  heroAccent: 'cut to you.',
  heroBody:
    'Sculpted mirror-work blouses, boned ethnic corsets and pre-draped saree pairings, handcrafted to your exact fit. Request private access to the first drop.',
  heroImage: img('atelier-5.jpg'),
  heroImageAlt: 'Model wearing a champagne couture corset with a pre-draped organza saree',
  priceRange: '₹3,500 – ₹14,500',
  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  reassurance: [
    'Complimentary 5-min WhatsApp fit check',
    '1.5-inch inner alteration margins',
    '10–14 day handcrafted dispatch',
  ],
  ctaLabel: 'Reserve / Pre-Order',
  modalTitle: 'Private First Drop',
  modalBody:
    'The first couture drop opens privately to our list. Leave your WhatsApp number and our stylist will share early access, fabric options and your fit check.',
  successTitle: 'Your private access is reserved',
  successBody:
    'Our stylist will reach out on WhatsApp with early access and a complimentary fit check. No payment has been taken.',
  products: [
    {
      id: 'atelier-mirror-work-strappy',
      name: 'Sculpted Mirror-Work Strappy Blouse',
      price: 3800,
      image: img('atelier-1.jpg'),
      imageAlt: 'Model wearing a sculpted mirror-work strappy blouse with an ivory saree drape',
      description: 'Hand-set mirrors on a sculpted strappy bodice.',
    },
    {
      id: 'atelier-off-shoulder-raw-silk',
      name: 'Off-Shoulder Raw Silk Statement Blouse',
      price: 4200,
      image: img('atelier-2.jpg'),
      imageAlt: 'Model wearing an off-shoulder rust raw silk blouse with a saree drape',
      description: 'Structured raw silk with a clean off-shoulder line.',
    },
    {
      id: 'atelier-ivory-boned-corset',
      name: 'Ivory Boned Couture Ethnic Corset',
      price: 7500,
      image: img('atelier-3.jpg'),
      imageAlt: 'Model wearing an ivory boned couture corset with a flowing skirt',
      description: 'Full boning, couture finishing and a sculpted waist.',
    },
    {
      id: 'atelier-midnight-velvet-zari',
      name: 'Midnight Velvet & Zari Designer Corset',
      price: 8900,
      image: img('atelier-4.jpg'),
      imageAlt: 'Model wearing a midnight velvet corset with gold zari embroidery',
      description: 'Deep velvet with hand-worked zari detailing.',
    },
    {
      id: 'atelier-champagne-corset-saree',
      name: 'Champagne Corset + Pre-Draped Organza Saree Set',
      price: 14500,
      image: img('atelier-5.jpg'),
      imageAlt: 'Model wearing a champagne corset paired with a pre-draped organza saree',
      description: 'A complete occasion pairing: boned corset with a pre-draped organza saree.',
      badge: 'Hero Pairing',
      hero: true,
    },
    {
      id: 'atelier-backless-tie-blouse',
      name: 'Backless Tie-Detail Handcrafted Blouse',
      price: 3500,
      image: img('atelier-6.jpg'),
      imageAlt: 'Model wearing a backless tie-detail emerald blouse with a saree drape',
      description: 'An open back finished with delicate tie details.',
    },
  ],
}

export const brands: Record<LineId, BrandConfig> = {
  resort: resortBrand,
  atelier: atelierBrand,
}

export const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
