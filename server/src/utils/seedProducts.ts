import Product from '../models/Product.js';

interface InitialProductSeed {
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  description: string;
}

const INITIAL_PRODUCTS: InitialProductSeed[] = [
  {
    name: 'AeroPulse Wireless ANC Headphones',
    price: 12999,
    category: 'Electronics',
    stock: 18,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    description:
      'Studio-grade active noise cancellation with 40-hour battery life, multipoint Bluetooth 5.3, and memory foam ear cushions.',
  },
  {
    name: 'Strider Knit Running Sneakers',
    price: 4599,
    category: 'Footwear',
    stock: 24,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    description:
      'Lightweight breathable engineered knit upper paired with responsive dual-density cushioning for daily mileage.',
  },
  {
    name: 'Chrono Minimalist Analog Watch',
    price: 6499,
    category: 'Accessories',
    stock: 9,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    description:
      'Sapphire crystal glass, brushed 316L stainless steel case, and quick-release Italian vegetable-tanned leather strap.',
  },
  {
    name: 'Lumina Mechanical Wireless Keyboard',
    price: 8999,
    category: 'Electronics',
    stock: 11,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    description:
      'Hot-swappable tactile switches, anodized aluminum frame, PBT keycaps, and tri-mode wireless connectivity.',
  },
  {
    name: 'Nordic Ceramic Pour-Over Coffee Set',
    price: 2299,
    category: 'Home & Living',
    stock: 14,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    description:
      'Hand-glazed stoneware carafe and dripper engineered for clean thermal retention and balanced coffee extraction.',
  },
  {
    name: 'Urban Commuter Weatherproof Backpack',
    price: 3899,
    category: 'Accessories',
    stock: 16,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    description:
      '22L recycled ripstop nylon shell with padded 16-inch laptop compartment and luggage pass-through.',
  },
  {
    name: 'Merino Essential Crewneck Sweater',
    price: 3499,
    category: 'Apparel',
    stock: 7,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    description:
      'Extra-fine 100% Australian merino wool knit with ribbed cuffs and breathable year-round regulation.',
  },
  {
    name: 'Solstice Polarized Sunglasses',
    price: 2799,
    category: 'Accessories',
    stock: 5,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    description:
      'Hand-finished acetate frames with UV400 polarized CR-39 lenses for glare-free outdoor clarity.',
  },
];

const ensureInitialProducts = async (): Promise<void> => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(INITIAL_PRODUCTS);
    console.log(`Seeded ${INITIAL_PRODUCTS.length} initial products into MongoDB`);
  }
};

export default ensureInitialProducts;
