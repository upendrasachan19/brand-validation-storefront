/**
 * EDITABLE BRAND + PRODUCT CONFIG
 * --------------------------------
 * Change brand names, taglines, prices, copy and images here.
 * Images live in /public/images — replace a file or point `image` at a new one.
 * Prices are in INR.
 */

export type LineId = 'resort' | 'atelier'
export type ResortCategory = 'combos' | 'bikinis' | 'sarongs'
/** Model-size groups used by the product-page size model switcher. */
export type ModelSize = 'S' | 'M' | 'L'

export interface ProductDetails {
  fabric: string
  lining: string
  construction: string[]
  care: string
}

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
  /**
   * Studio shots of this product on each size model (S / M / L-XL).
   * Add the remaining Resort size shots here when they are generated, e.g.
   *   sizeImages: { S: img('resort-2-s.jpg'), M: img('resort-2-m.jpg'), L: img('resort-2-l.jpg') }
   * The product page switcher picks them up automatically.
   */
  sizeImages?: Partial<Record<ModelSize, string>>
  /** Which size model the main image shows, for the size badge on the product page. */
  shotSize?: ModelSize
  details?: ProductDetails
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
  heroImageAlt: 'Studio shot of a model in the sunset coral draped halter bikini',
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
      imageAlt: 'Studio shot of a slim model in the ivory crochet-lace tie bikini set on a seamless sand backdrop',
      description: 'Hand-look crochet lace with adjustable tie straps and side ties.',
      category: 'bikinis',
      shotSize: 'S',
      sizeImages: { S: img('resort-1.jpg') },
      details: {
        fabric: 'Cotton-blend crochet lace with a soft stretch base.',
        lining: 'Fully lined cups and bottoms in quick-dry nude lining.',
        construction: ['Adjustable halter tie straps', 'Side-tie bottoms', 'Removable pads'],
        care: 'Hand wash cold, dry flat in shade.',
      },
    },
    {
      id: 'resort-terracotta-scallop-combo',
      name: 'Terracotta Scallop-Lace Bikini + Sheer Sarong Combo',
      price: 999,
      image: img('resort-2.jpg'),
      imageAlt: 'Studio shot of a mid-size model in the terracotta scallop-lace bikini with sheer sarong on a seamless sand backdrop',
      description: 'Scalloped lace bikini paired with a matching sheer sarong.',
      badge: 'Bestseller · Hero Combo',
      hero: true,
      category: 'combos',
      shotSize: 'M',
      sizeImages: { M: img('resort-2.jpg') },
      details: {
        fabric: 'Scalloped stretch lace bikini with a matching sheer chiffon sarong.',
        lining: 'Fully lined bikini in quick-dry lining; sarong is unlined and sheer.',
        construction: ['Scalloped triangle cups', 'Tie-back and neck ties', 'Sarong with finished rolled edges, ties at the waist'],
        care: 'Hand wash cold separately, dry flat in shade.',
      },
    },
    {
      id: 'resort-olive-wrap-tie',
      name: 'Olive Wrap-Tie Resort Bikini',
      price: 799,
      image: img('resort-3.jpg'),
      imageAlt: 'Studio shot of a curvy model in the olive wrap-tie resort bikini on a seamless sand backdrop',
      description: 'Soft olive tones with a flattering wrap-tie silhouette.',
      category: 'bikinis',
      shotSize: 'L',
      sizeImages: { L: img('resort-3.jpg') },
      details: {
        fabric: 'Soft matte stretch swim fabric in olive.',
        lining: 'Fully lined in quick-dry lining.',
        construction: ['Adjustable wrap-tie halter top', 'High-waist tie-side bottoms', 'Removable pads'],
        care: 'Hand wash cold, dry flat in shade.',
      },
    },
    {
      id: 'resort-noir-strappy-combo',
      name: 'Noir Strappy Lace Poolside Bikini + Matching Sarong',
      price: 999,
      image: img('resort-4.jpg'),
      imageAlt: 'Studio shot of a slim model in the noir strappy lace bikini with matching sarong on a seamless sand backdrop',
      description: 'Strappy lace bikini with a matching sarong for evening poolside looks.',
      badge: 'Hero Combo',
      hero: true,
      category: 'combos',
      shotSize: 'S',
      sizeImages: { S: img('resort-4.jpg') },
      details: {
        fabric: 'Strappy stretch lace bikini with a matching sheer black sarong.',
        lining: 'Fully lined bikini; sarong is unlined and sheer.',
        construction: ['Strappy front detail with adjustable straps', 'Tie-side bottoms', 'Sarong ties at the hip'],
        care: 'Hand wash cold separately, dry flat in shade.',
      },
    },
    {
      id: 'resort-sunset-drape-halter',
      name: 'Sunset Drape Halter Bikini',
      price: 899,
      image: img('resort-5.jpg'),
      imageAlt: 'Studio shot of a mid-size model in the sunset coral draped halter bikini on a seamless sand backdrop',
      description: 'Draped halter neckline with a warm, sunlit palette.',
      category: 'bikinis',
      shotSize: 'M',
      sizeImages: { M: img('resort-5.jpg') },
      details: {
        fabric: 'Soft draped stretch swim fabric in sunset coral.',
        lining: 'Fully lined in quick-dry lining.',
        construction: ['Draped twist halter neckline', 'Mid-rise bottoms', 'Removable pads'],
        care: 'Hand wash cold, dry flat in shade.',
      },
    },
    {
      id: 'resort-coastal-sheer-sarong',
      name: 'Coastal Sheer Wrap Sarong',
      price: 499,
      image: img('resort-6.jpg'),
      imageAlt: 'Studio shot of a curvy model in the coastal sheer wrap sarong over an ivory bikini on a seamless sand backdrop',
      description: 'Lightweight sheer wrap that pairs with every set in the collection.',
      category: 'sarongs',
      shotSize: 'L',
      sizeImages: { L: img('resort-6.jpg') },
      details: {
        fabric: 'Lightweight sheer chiffon in sand and ivory ombre.',
        lining: 'Unlined, intentionally sheer.',
        construction: ['Generous wrap length', 'Rolled hem finish', 'Ties at the waist or hip'],
        care: 'Hand wash cold, hang to dry.',
      },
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
  heroImageAlt: 'Studio shot of a model wearing a champagne couture corset with a pre-draped organza saree',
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
      imageAlt: 'Studio shot of a model in the sculpted mirror-work strappy blouse with an ivory saree drape on a seamless cream backdrop',
      description: 'Hand-set mirrors on a sculpted strappy bodice.',
      shotSize: 'S',
      sizeImages: { S: img('atelier-1-s.jpg'), M: img('atelier-1-m.jpg'), L: img('atelier-1-l.jpg') },
      details: {
        fabric: 'Silk-blend base with hand-set mirrors and fine thread embroidery.',
        lining: 'Cotton lining with bust cups.',
        construction: ['Sculpted strappy bodice', 'Concealed back hook closure', '1.5-inch inner alteration margins'],
        care: 'Dry clean only.',
      },
    },
    {
      id: 'atelier-off-shoulder-raw-silk',
      name: 'Off-Shoulder Raw Silk Statement Blouse',
      price: 4200,
      image: img('atelier-2.jpg'),
      imageAlt: 'Studio shot of a model in the off-shoulder rust raw silk blouse with an emerald saree drape on a seamless cream backdrop',
      description: 'Structured raw silk with a clean off-shoulder line.',
      shotSize: 'M',
      sizeImages: { S: img('atelier-2-s.jpg'), M: img('atelier-2-m.jpg'), L: img('atelier-2-l.jpg') },
      details: {
        fabric: 'Structured raw silk in rust.',
        lining: 'Cotton lining.',
        construction: ['Clean off-shoulder band', 'Structured bodice with darts', 'Concealed side closure', '1.5-inch inner alteration margins'],
        care: 'Dry clean only.',
      },
    },
    {
      id: 'atelier-ivory-boned-corset',
      name: 'Ivory Boned Couture Ethnic Corset',
      price: 7500,
      image: img('atelier-3.jpg'),
      imageAlt: 'Studio shot of a model in the ivory boned couture corset with a draped skirt on a seamless cream backdrop',
      description: 'Full boning, couture finishing and a sculpted waist.',
      shotSize: 'L',
      sizeImages: { S: img('atelier-3-s.jpg'), M: img('atelier-3-m.jpg'), L: img('atelier-3-l.jpg') },
      details: {
        fabric: 'Ivory structured couture fabric with tonal finish.',
        lining: 'Cotton lining over full boning.',
        construction: ['Full boning channels', 'Sweetheart neckline', 'Back lace-up or hook closure', 'Paired draped skirt'],
        care: 'Dry clean only.',
      },
    },
    {
      id: 'atelier-midnight-velvet-zari',
      name: 'Midnight Velvet & Zari Designer Corset',
      price: 8900,
      image: img('atelier-4.jpg'),
      imageAlt: 'Studio shot of a model in the midnight velvet and zari designer corset on a seamless cream backdrop',
      description: 'Deep velvet with hand-worked zari detailing.',
      shotSize: 'S',
      sizeImages: { S: img('atelier-4-s.jpg'), M: img('atelier-4-m.jpg'), L: img('atelier-4-l.jpg') },
      details: {
        fabric: 'Midnight velvet with hand-worked gold zari embroidery.',
        lining: 'Cotton lining over boning.',
        construction: ['Boned bodice', 'Sweetheart neckline with adjustable straps', 'Back closure', '1.5-inch inner alteration margins'],
        care: 'Dry clean only.',
      },
    },
    {
      id: 'atelier-champagne-corset-saree',
      name: 'Champagne Corset + Pre-Draped Organza Saree Set',
      price: 14500,
      image: img('atelier-5.jpg'),
      imageAlt: 'Studio shot of a model in the champagne corset with a pre-draped organza saree on a seamless cream backdrop',
      description: 'A complete occasion pairing: boned corset with a pre-draped organza saree.',
      badge: 'Hero Pairing',
      hero: true,
      shotSize: 'L',
      sizeImages: { S: img('atelier-5-s.jpg'), L: img('atelier-5-l.jpg') },
      details: {
        fabric: 'Champagne boned corset with a sheer pre-draped organza saree.',
        lining: 'Cotton lining over boning.',
        construction: ['Boned corset bodice', 'Pre-draped, pre-stitched organza saree', 'Adjustable straps', '1.5-inch inner alteration margins'],
        care: 'Dry clean only.',
      },
    },
    {
      id: 'atelier-backless-tie-blouse',
      name: 'Backless Tie-Detail Handcrafted Blouse',
      price: 3500,
      image: img('atelier-6.jpg'),
      imageAlt: 'Model wearing a backless tie-detail emerald blouse with a saree drape',
      description: 'An open back finished with delicate tie details.',
      details: {
        fabric: 'Emerald silk-blend with fine stitching.',
        lining: 'Cotton lining with bust cups.',
        construction: ['Open back with tie-detail closure', 'Structured cups', '1.5-inch inner alteration margins'],
        care: 'Dry clean only.',
      },
    },
  ],
}

export const brands: Record<LineId, BrandConfig> = {
  resort: resortBrand,
  atelier: atelierBrand,
}

export const formatINR = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

/** Model stats shown under the product-page size model switcher. */
export const MODEL_STATS: Record<ModelSize, string> = {
  S: 'Model wears Size S · 5\'6" · Bust 32" · Waist 25"',
  M: 'Model wears Size M · 5\'4" · Bust 36" · Waist 30"',
  L: 'Model wears Size L/XL · 5\'5" · Bust 40" · Waist 35"',
}

export const MODEL_SIZE_LABEL: Record<ModelSize, string> = { S: 'Size S', M: 'Size M', L: 'Size L/XL' }

export interface SizeChart {
  columns: string[]
  rows: { label: string; values: string[] }[]
  note: string
}

export const SIZE_CHARTS: Record<LineId, SizeChart> = {
  resort: {
    columns: ['XS', 'S', 'M', 'L', 'XL'],
    rows: [
      { label: 'Bust', values: ['30–31', '32–33', '35–36', '38–39', '41–42'] },
      { label: 'Under-bust', values: ['25–26', '27–28', '29–30', '32–33', '35–36'] },
      { label: 'Waist', values: ['23–24', '25–26', '28–29', '31–32', '34–35'] },
      { label: 'Hip', values: ['33–34', '35–36', '38–39', '41–42', '44–45'] },
    ],
    note: 'Body measurements in inches. Between sizes? The tie-up styles adjust, so size up for more coverage.',
  },
  atelier: {
    columns: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rows: [
      { label: 'Bust', values: ['31', '33', '35', '37', '39', '41'] },
      { label: 'Waist', values: ['25', '27', '29', '31', '33', '35'] },
      { label: 'Under-bust', values: ['26', '28', '30', '32', '34', '36'] },
      { label: 'Blouse length', values: ['14', '14.5', '15', '15', '15.5', '16'] },
    ],
    note: 'Body measurements in inches. Every piece includes 1.5-inch inner alteration margins.',
  },
}

export const CUSTOM_FIT_FIELDS = [
  ['Bust', 'Around the fullest part of the bust'],
  ['Under-bust', 'Directly under the bust'],
  ['Waist', 'At the narrowest point'],
  ['Shoulder', 'Across the back, shoulder seam to shoulder seam'],
  ['Blouse length', 'From shoulder to desired hem'],
  ['Armhole & sleeve', 'Around the armhole; sleeve length if sleeved'],
] as const
