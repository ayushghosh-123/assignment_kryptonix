import type { StoreProduct } from '../types/store';

export const SHOWCASE_PRODUCTS: StoreProduct[] = [
  {
    _id: 'showcase-101',
    name: 'AeroPulse Wireless ANC Headphones',
    price: 12999,
    category: 'Electronics',
    stock: 18,
    image:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
    description:
      'Studio-grade active noise cancellation with 42-hour battery life, multipoint Bluetooth 5.3, USB-C lossless audio, and breathable acoustic memory foam ear cushions.',
  },
  {
    _id: 'showcase-102',
    name: 'Strider Knit Running Sneakers',
    price: 4599,
    category: 'Footwear',
    stock: 24,
    image:
      'https://images.unsplash.com/photo-1746206673199-5b75dcec1018?auto=format&fit=crop&w=900&q=80',
    description:
      'Lightweight breathable 3D warp-knit upper paired with responsive dual-density cushioning and high-abrasion carbon rubber outsole for daily road mileage.',
  },
  {
    _id: 'showcase-103',
    name: 'Chrono Minimalist Analog Watch',
    price: 6499,
    category: 'Accessories',
    stock: 9,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    description:
      'Scratch-resistant sapphire crystal glass, brushed 316L stainless steel case, Japanese quartz accuracy, and quick-release vegetable-tanned leather strap.',
  },
  {
    _id: 'showcase-104',
    name: 'Lumina Mechanical Wireless Keyboard',
    price: 8999,
    category: 'Electronics',
    stock: 11,
    image:
      'https://images.unsplash.com/photo-1760348213199-cb69ddf323d3?auto=format&fit=crop&w=900&q=80',
    description:
      'Compact 75% gasket-mounted mechanical keyboard featuring hot-swappable tactile switches, CNC anodized aluminum chassis, double-shot PBT keycaps, and tri-mode wireless connectivity.',
  },
  {
    _id: 'showcase-105',
    name: 'Nordic Ceramic Pour-Over Coffee Set',
    price: 2299,
    category: 'Home & Living',
    stock: 14,
    image:
      'https://images.unsplash.com/photo-1758221052634-33f352d1318b?auto=format&fit=crop&w=900&q=80',
    description:
      'Kiln-fired stoneware dripper and thermal-retaining server carafe engineered for clean blooming control, smooth saturation, and balanced daily extraction.',
  },
  {
    _id: 'showcase-106',
    name: 'Urban Commuter Weatherproof Backpack',
    price: 3899,
    category: 'Accessories',
    stock: 16,
    image:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    description:
      'Recycled 900D DWR-coated ripstop nylon commuter pack featuring YKK AquaGuard zippers, suspended 16-inch laptop sleeve, quick-stash top pocket, and luggage pass-through.',
  },
  {
    _id: 'showcase-107',
    name: 'Merino Essential Crewneck Sweater',
    price: 3499,
    category: 'Apparel',
    stock: 7,
    image:
      'https://images.unsplash.com/photo-1773747310662-e7cc9e681226?auto=format&fit=crop&w=900&q=80',
    description:
      'Tailored 12-gauge 100% Australian extra-fine merino wool knit engineered with linked shoulder seams and temperature-regulating comfort across seasons.',
  },
  {
    _id: 'showcase-108',
    name: 'Solstice Polarized Sunglasses',
    price: 2799,
    category: 'Accessories',
    stock: 5,
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
    description:
      'Hand-finished bio-acetate frames fitted with optically ground CR-39 polarized UV400 lenses and reinforced five-barrel stainless steel hinges.',
  },
];

export interface LandingDiscipline {
  code: string;
  categoryTag: string;
  title: string;
  priceRange: string;
  summary: string;
  image: string;
}

export const LANDING_DISCIPLINES: LandingDiscipline[] = [
  {
    code: '01',
    categoryTag: 'APPAREL & FOOTWEAR',
    title: 'Merino & Warp-Knit',
    priceRange: '₹3,499 – ₹4,599',
    summary: '19.5-micron 12-gauge Australian merino sweaters paired with 242g nitrogen-EVA runners.',
    image:
      'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?auto=format&fit=crop&w=900&q=80',
  },
  {
    code: '02',
    categoryTag: 'CARRY & OPTICS',
    title: 'Transit & Eyewear',
    priceRange: '₹2,799 – ₹3,899',
    summary: '900D DWR monsoon-ready commuter packs and CR-39 polarized bio-acetate frames.',
    image: SHOWCASE_PRODUCTS[7].image,
  },
  {
    code: '03',
    categoryTag: 'HOROLOGY & BREW',
    title: 'Steel & Stoneware',
    priceRange: '₹2,299 – ₹6,499',
    summary: '7.4mm brushed 316L sapphire watches alongside Jaipur kiln-fired V60 pour-over vessels.',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
  },
  {
    code: '04',
    categoryTag: 'AUDIO & INPUT',
    title: 'Desk Hardware',
    priceRange: '₹8,999 – ₹12,999',
    summary: '40mm beryllium -42dB ANC headphones and 1.45 kg CNC aluminum mechanical boards.',
    image:
      'https://images.unsplash.com/photo-1766338055425-e150dec44af8?auto=format&fit=crop&w=900&q=80',
  },
];

export interface LandingFlagshipItem {
  sku: string;
  title: string;
  price: number;
  summary: string;
  image: string;
  imageAlt: string;
  swatches: string[];
  specs: Array<{ label: string; value: string }>;
}

export const LANDING_FLAGSHIPS: LandingFlagshipItem[] = [
  {
    sku: 'PTN-DSK-104',
    title: 'Lumina Mechanical Wireless Keyboard',
    price: 8999,
    summary:
      'CNC machined 6063 anodized aluminum 75% board with Poron gasket isolation, double-shot matte PBT keycaps, and hot-swap 5-pin sockets.',
    image: SHOWCASE_PRODUCTS[3].image,
    imageAlt: 'Lumina 75% CNC aluminum mechanical wireless keyboard',
    swatches: ['#E84C2B', '#CBD5E1', '#4A4E54', '#171717'],
    specs: [
      { label: 'Chassis', value: 'CNC 6063 Aluminum · 1.45 kg' },
      { label: 'Layout & Caps', value: '75% (84 Keys) · Double-Shot PBT' },
      { label: 'Connectivity', value: '2.4GHz / 3-Host BT 5.2 / USB-C' },
      { label: 'Battery', value: '4,000mAh (Up to 180h)' },
    ],
  },
  {
    sku: 'PTN-AUD-101',
    title: 'AeroPulse Wireless ANC Headphones',
    price: 12999,
    summary:
      'Custom 40mm beryllium-coated dynamic drivers tuned for neutral playback with -42dB hybrid ANC, anodized aluminum yokes, and tactile volume wheel.',
    image: SHOWCASE_PRODUCTS[0].image,
    imageAlt: 'AeroPulse wireless active noise-canceling headphones',
    swatches: ['#1C1C1E', '#D4C5B3', '#EAE5DA', '#C4A56D'],
    specs: [
      { label: 'Drivers & ANC', value: '40mm Beryllium · -42dB Hybrid' },
      { label: 'Audio Modes', value: 'LDAC / AAC / USB-C 24-bit DAC' },
      { label: 'Endurance', value: '42h Bluetooth / 34h Active ANC' },
      { label: 'Ergonomics', value: '258g · Magnetic Leather or Velour' },
    ],
  },
];

export interface LandingProvenanceRow {
  code: string;
  label: string;
  title: string;
  detail: string;
}

export const LANDING_PROVENANCE: LandingProvenanceRow[] = [
  {
    code: '01',
    label: 'METALS & OPTICS',
    title: 'Brushed 316L steel, CNC aluminum & CR-39 optics',
    detail:
      'Corrosion-resistant watch cases paired with sapphire crystals, machined keyboard frames, and five-barrel riveted sunglasses built to outlast seasonal cycles.',
  },
  {
    code: '02',
    label: 'TEXTILES & CARRY',
    title: '19.5-micron merino & 900D DWR recycled ripstop',
    detail:
      'Woolmark-certified 12-gauge yarn with linked shoulder seams alongside YKK AquaGuard monsoon-sealed laptop carry and 242g breathable warp-knit runners.',
  },
  {
    code: '03',
    label: 'CERAMICS & ACOUSTICS',
    title: 'Jaipur kiln-fired stoneware & flat-response audio',
    detail:
      'Heat-retaining stoneware V60 drippers crafted for stable 93°C extraction, complemented by interchangeable magnetic acoustic ear cushions.',
  },
];

export interface LandingArchiveItem {
  id: string;
  category: string;
  name: string;
  price: number;
  specLine: string;
  image: string;
  swatches: string[];
}

export const LANDING_ARCHIVE_PREVIEW: LandingArchiveItem[] = [
  {
    id: 'showcase-103',
    category: 'HOROLOGY',
    name: 'Chrono Minimalist Analog Watch',
    price: 6499,
    specLine: 'Domed sapphire · 316L steel · 7.4mm case',
    image: SHOWCASE_PRODUCTS[2].image,
    swatches: ['#E6E8EA', '#9B6542', '#9BA2AA', '#F3EFE6'],
  },
  {
    id: 'showcase-102',
    category: 'FOOTWEAR',
    name: 'Strider Knit Running Sneakers',
    price: 4599,
    specLine: '242g · 3D warp-knit · 8mm drop EVA sole',
    image: SHOWCASE_PRODUCTS[1].image,
    swatches: ['#C62828', '#F2F0EC', '#8C9096', '#28559A'],
  },
  {
    id: 'showcase-106',
    category: 'CARRY',
    name: 'Urban Commuter Weatherproof Backpack',
    price: 3899,
    specLine: '900D recycled ripstop · 22L · 16" laptop bay',
    image: SHOWCASE_PRODUCTS[5].image,
    swatches: ['#1E2A44', '#36493A', '#6B6E75', '#7C4D33'],
  },
  {
    id: 'showcase-105',
    category: 'BREWWARE',
    name: 'Nordic Ceramic Pour-Over Coffee Set',
    price: 2299,
    specLine: 'High-fired stoneware V60 #02 · Jaipur studio',
    image: SHOWCASE_PRODUCTS[4].image,
    swatches: ['#DED7CD', '#2E2B29', '#F4F3EF', '#DFB6B2'],
  },
];
