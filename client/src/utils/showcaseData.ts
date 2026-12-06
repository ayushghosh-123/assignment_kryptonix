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

export const LANDING_DISCIPLINES = [
  {
    code: '01',
    title: 'Apparel & Knits',
    count: 'Merino & Woven Silhouettes',
    summary: 'Fine-gauge natural fibers tailored for clean layering and longevity.',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80',
  },
  {
    code: '02',
    title: 'Everyday Carry',
    count: 'Ripstop Packs & Eyewear',
    summary: 'Weatherproof waxed & recycled nylon engineered for daily transit.',
    image: SHOWCASE_PRODUCTS[5].image,
  },
  {
    code: '03',
    title: 'Studio Objects',
    count: 'Timepieces & Ceramics',
    summary: 'Brushed 316L steel instruments and hand-glazed stoneware forms.',
    image: SHOWCASE_PRODUCTS[2].image,
  },
  {
    code: '04',
    title: 'Desk & Hardware',
    count: 'Audio & Input Systems',
    summary: 'Anodized aluminum peripherals built with tactile precision.',
    image: SHOWCASE_PRODUCTS[3].image,
  },
] as const;
