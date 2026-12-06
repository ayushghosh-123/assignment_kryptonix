import type { ExtendedCatalogDetails, StoreProduct } from '../types/store';

const PRODUCT_DETAILS_BY_NAME: Record<string, ExtendedCatalogDetails> = {
  'AeroPulse Wireless ANC Headphones': {
    brand: 'PATTERN ELECTRONICS',
    sku: 'PTN-AUD-101',
    tagline: 'Hybrid -42dB active noise cancellation with 42-hour battery life and USB-C DAC input',
    gallery: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1766338055425-e150dec44af8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1766338055584-5ffe426a7e57?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'obsidian-black',
        name: 'Obsidian Matte Black',
        hex: '#1C1C1E',
        image:
          'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'BLK',
        availabilityNote: 'In stock',
      },
      {
        id: 'warm-sand',
        name: 'Warm Sandstone',
        hex: '#D4C5B3',
        image:
          'https://images.unsplash.com/photo-1766338055425-e150dec44af8?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'SND',
        availabilityNote: 'In stock',
      },
      {
        id: 'ivory-cream',
        name: 'Ivory Stone',
        hex: '#EAE5DA',
        image:
          'https://images.unsplash.com/photo-1766338055584-5ffe426a7e57?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'IVR',
        availabilityNote: 'In stock',
      },
      {
        id: 'champagne-gold',
        name: 'Champagne Gold',
        hex: '#C4A56D',
        image:
          'https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'GLD',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Ear Cushion Kit',
    optionGuide: 'Interchangeable magnetic acoustic pads',
    options: [
      { value: 'protein-leather', label: 'Protein Leather', note: 'Acoustic isolation', available: true },
      { value: 'perforated-velour', label: 'Acoustic Velour', note: 'Breathable fit', available: true },
      { value: 'leather-and-velour', label: 'Dual Pad Kit', note: 'Both cushion sets', available: true },
    ],
    highlights: [
      '40mm beryllium-coated dynamic drivers tuned for accurate frequency response',
      'Four-microphone hybrid ANC reduces ambient cabin and traffic noise by up to 42dB',
      '10-minute USB-C fast charge provides 6 hours of playback; 42 hours total battery life',
      'Multipoint Bluetooth 5.3 maintains simultaneous connections across laptop and phone',
    ],
    specs: [
      { label: 'Driver Size', value: '40mm Beryllium Dynamic' },
      { label: 'Noise Cancellation', value: 'Hybrid ANC (-42dB) + Transparency' },
      { label: 'Battery Runtime', value: '42 hrs (BT) / 34 hrs (ANC)' },
      { label: 'Codecs', value: 'LDAC, AAC, SBC, USB-C 24-bit/96kHz' },
      { label: 'Weight', value: '258g (Headphone only)' },
      { label: 'Materials', value: 'CNC Aluminum Yoke, Memory Foam' },
      { label: 'In the Box', value: 'Carry Case, USB-C Cable, 3.5mm Aux Cable' },
      { label: 'Warranty', value: '2-Year Standard Warranty' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary dispatch within 24–48 hours',
    returnPolicy: '14-day return or exchange in unused condition',
  },

  'Strider Knit Running Sneakers': {
    brand: 'PATTERN FOOTWEAR',
    sku: 'PTN-FTW-102',
    tagline: 'Breathable 3D warp-knit trainer with dual-density EVA cushioning',
    gallery: [
      'https://images.unsplash.com/photo-1746206673199-5b75dcec1018?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1597892657493-6847b9640bac?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'crimson-knit',
        name: 'Signal Crimson',
        hex: '#C62828',
        image:
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CRM',
        availabilityNote: 'In stock',
      },
      {
        id: 'chalk-white',
        name: 'Cloud White',
        hex: '#F2F0EC',
        image:
          'https://images.unsplash.com/photo-1746206673199-5b75dcec1018?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'WHT',
        availabilityNote: 'In stock',
      },
      {
        id: 'asphalt-grey',
        name: 'Fog Asphalt',
        hex: '#8C9096',
        image:
          'https://images.unsplash.com/photo-1597892657493-6847b9640bac?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'GRY',
        availabilityNote: 'In stock',
      },
      {
        id: 'cobalt-blue',
        name: 'Cobalt & Chalk',
        hex: '#28559A',
        image:
          'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CBL',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Footwear Size (UK / India)',
    optionGuide: 'True to size · Standard D width',
    options: [
      { value: 'UK-7', label: 'UK 7', note: '25.8 cm', available: true },
      { value: 'UK-8', label: 'UK 8', note: '26.6 cm', available: true },
      { value: 'UK-9', label: 'UK 9', note: '27.5 cm', available: true },
      { value: 'UK-10', label: 'UK 10', note: '28.3 cm', available: true },
      { value: 'UK-11', label: 'UK 11', note: '29.2 cm', available: true },
    ],
    highlights: [
      'One-piece recycled yarn upper reduces seam friction across high-flex forefoot zones',
      'Dual-density nitrogen-infused EVA midsole balances impact absorption and stability',
      'Molded internal heel counter supports ankle alignment during road runs',
      'Removable antimicrobial OrthoLite insole',
    ],
    specs: [
      { label: 'Upper Construction', value: '3D Engineered Recycled Polyester Knit' },
      { label: 'Midsole Compound', value: 'Dual-Density Nitrogen EVA' },
      { label: 'Outsole', value: 'High-Abrasion Carbon Rubber' },
      { label: 'Heel-to-Toe Drop', value: '8mm (Stack: 30mm / 22mm)' },
      { label: 'Weight', value: '242g per shoe (UK 9)' },
      { label: 'Care', value: 'Remove insole, cold gentle wash, air dry' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary delivery within 2–4 business days',
    returnPolicy: '14-day unworn size exchange & full refund',
  },

  'Chrono Minimalist Analog Watch': {
    brand: 'PATTERN ACCESSORIES',
    sku: 'PTN-HOR-103',
    tagline: 'Sapphire-crystal wristwatch in brushed 316L steel with Italian calfskin strap',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1590995505834-e5380bba1865?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1580226223521-5412ec88237a?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'glacier-white',
        name: 'Glacier Silicone / Silver',
        hex: '#E6E8EA',
        image:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'GLC',
        availabilityNote: 'In stock',
      },
      {
        id: 'saddle-cognac',
        name: 'Saddle Tan Leather',
        hex: '#9B6542',
        image:
          'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'TAN',
        availabilityNote: 'In stock',
      },
      {
        id: 'brushed-steel',
        name: 'Brushed Steel Mesh',
        hex: '#9BA2AA',
        image:
          'https://images.unsplash.com/photo-1590995505834-e5380bba1865?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'STL',
        availabilityNote: 'In stock',
      },
      {
        id: 'alabaster-dial',
        name: 'Alabaster Dress Dial',
        hex: '#F3EFE6',
        image:
          'https://images.unsplash.com/photo-1580226223521-5412ec88237a?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'ALB',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Case Diameter',
    optionGuide: '38mm classic cuff fit · 42mm standard diameter',
    options: [
      { value: '38mm', label: '38mm Case', note: 'Slender wrist profile', available: true },
      { value: '42mm', label: '42mm Case', note: 'Standard everyday dial', available: true },
    ],
    highlights: [
      'Domed sapphire crystal with inner anti-reflective coating resists everyday scratches',
      'Slim 7.4mm brushed 316L stainless steel case fits easily under buttoned cuffs',
      'Japanese Miyota 2035 quartz movement with 36-month battery life',
      'Tool-free 20mm spring-bar pins allow fast strap changes',
    ],
    specs: [
      { label: 'Case Material', value: 'Brushed 316L Surgical Stainless Steel' },
      { label: 'Crystal', value: 'Domed Sapphire Crystal' },
      { label: 'Movement', value: 'Miyota 2035 Japanese Quartz' },
      { label: 'Water Resistance', value: '5 ATM / 50 Meters' },
      { label: 'Lug Width', value: '20mm Quick-Release Pins' },
      { label: 'Case Thickness', value: '7.4mm' },
      { label: 'Warranty', value: '2-Year Movement & Seal Warranty' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary insured dispatch within 24 hours',
    returnPolicy: '14-day unworn return with protective film intact',
  },

  'Lumina Mechanical Wireless Keyboard': {
    brand: 'PATTERN ELECTRONICS',
    sku: 'PTN-DSK-104',
    tagline: '75% CNC aluminum gasket-mount wireless mechanical keyboard with hot-swap PCB',
    gallery: [
      'https://images.unsplash.com/photo-1760348213199-cb69ddf323d3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1777259113729-9bda92fb8ce8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1768445386364-529daf74c7fe?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'studio-vermilion',
        name: 'Carbon & Vermilion Accent',
        hex: '#E84C2B',
        image:
          'https://images.unsplash.com/photo-1760348213199-cb69ddf323d3?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'VRM',
        availabilityNote: 'In stock',
      },
      {
        id: 'chalk-blue',
        name: 'Chalk & Slate',
        hex: '#CBD5E1',
        image:
          'https://images.unsplash.com/photo-1777259113729-9bda92fb8ce8?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CHK',
        availabilityNote: 'In stock',
      },
      {
        id: 'graphite-crimson',
        name: 'Graphite & Scarlet',
        hex: '#4A4E54',
        image:
          'https://images.unsplash.com/photo-1768445386364-529daf74c7fe?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'GRP',
        availabilityNote: 'In stock',
      },
      {
        id: 'stealth-noir',
        name: 'Matte Black',
        hex: '#171717',
        image:
          'https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'BLK',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Switch Profile',
    optionGuide: 'Factory pre-lubed hot-swap 5-pin sockets',
    options: [
      { value: 'tactile-brown', label: 'Tactile Brown', note: '55g tactile bump', available: true },
      { value: 'linear-red', label: 'Linear Red', note: '45g linear travel', available: true },
      { value: 'silent-tactile', label: 'Silent Tactile', note: '50g damped travel', available: true },
    ],
    highlights: [
      'Gasket-mounted polycarbonate plate with Poron sound-dampening foam layers',
      'Physical macOS and Windows layout switch with QMK/VIA key remapping support',
      'Tri-mode connectivity via 1000Hz 2.4GHz dongle, 3-host Bluetooth 5.2, and USB-C',
      '1.5mm double-shot matte PBT keycaps resist surface wear over extended use',
    ],
    specs: [
      { label: 'Form Factor', value: '75% Exploded Arrow Cluster (84 Keys)' },
      { label: 'Case Construction', value: 'CNC Machined 6063 Aluminum (1.45 kg)' },
      { label: 'Connectivity', value: '2.4GHz Wireless, BT 5.2 (3 Devices), USB-C' },
      { label: 'Battery Capacity', value: '4,000mAh Li-Po (Up to 180h w/o Backlight)' },
      { label: 'Keycap Material', value: 'Double-Shot Matte PBT (Cherry Profile)' },
      { label: 'Hot-Swappable', value: '3-Pin & 5-Pin MX Compatible' },
      { label: 'In the Box', value: 'Keyboard, Coiled USB-C Cable, Puller, Mac Keycaps' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary insured courier within 24 hours',
    returnPolicy: '14-day return & 1-year hardware warranty',
  },

  'Nordic Ceramic Pour-Over Coffee Set': {
    brand: 'PATTERN HOME',
    sku: 'PTN-HOM-105',
    tagline: 'Glazed stoneware V-cone dripper and matching thermal server carafe',
    gallery: [
      'https://images.unsplash.com/photo-1758221052634-33f352d1318b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1759259639356-7c6e74eed1ec?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1582768772255-7fb8066357ce?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'natural-stone',
        name: 'Glass & Natural Linen',
        hex: '#DED7CD',
        image:
          'https://images.unsplash.com/photo-1758221052634-33f352d1318b?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'NST',
        availabilityNote: 'In stock',
      },
      {
        id: 'espresso-smoke',
        name: 'Smoked Charcoal Ceramic',
        hex: '#2E2B29',
        image:
          'https://images.unsplash.com/photo-1759259639356-7c6e74eed1ec?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'SMK',
        availabilityNote: 'In stock',
      },
      {
        id: 'chalk-porcelain',
        name: 'Chalk Matte Glaze',
        hex: '#F4F3EF',
        image:
          'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CHK',
        availabilityNote: 'In stock',
      },
      {
        id: 'blush-clay',
        name: 'Terracotta Glaze',
        hex: '#DFB6B2',
        image:
          'https://images.unsplash.com/photo-1758221054731-744af4bf4d68?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CLY',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Brew Volume',
    optionGuide: 'Uses standard #02 paper cone filters',
    options: [
      { value: '450ml', label: '450ml Carafe', note: '1–2 cups', available: true },
      { value: '700ml', label: '700ml Carafe', note: '2–4 cups', available: true },
    ],
    highlights: [
      'Spiral interior ribs maintain steady drawdown speed and prevent filter channeling',
      'High-thermal-mass stoneware holds brew slurry temperatures consistently at 93°C',
      'Removable silicone collar allows comfortable pouring directly from the carafe',
      'Includes 40 unbleached Japanese #02 paper cone filters in recyclable packaging',
    ],
    specs: [
      { label: 'Material', value: 'High-Fired Lead-Free Stoneware & Borosilicate' },
      { label: 'Filter Compatibility', value: 'V60 #02 Cone (40 Filters Included)' },
      { label: 'Thermal Rating', value: 'Up to 150°C Direct Pour' },
      { label: 'Dishwasher Safe', value: 'Top & Bottom Rack Safe' },
      { label: 'Origin', value: 'India' },
    ],
    reviews: [],
    shippingEstimate: 'Recycled protective packaging · Ships in 24–48h',
    returnPolicy: 'Transit breakage replacement & 14-day unused returns',
  },

  'Urban Commuter Weatherproof Backpack': {
    brand: 'PATTERN CARRY',
    sku: 'PTN-EDC-106',
    tagline: 'Recycled 900D DWR ripstop nylon pack with AquaGuard zippers and 16-inch laptop sleeve',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1577733975197-3b950ca5cabe?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1602845860431-35374f24f48d?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'midnight-navy',
        name: 'Midnight Navy',
        hex: '#1E2A44',
        image:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'NVY',
        availabilityNote: 'In stock',
      },
      {
        id: 'forest-olive',
        name: 'Moss & Obsidian',
        hex: '#36493A',
        image:
          'https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'OLV',
        availabilityNote: 'In stock',
      },
      {
        id: 'slate-canvas',
        name: 'Slate Heather',
        hex: '#6B6E75',
        image:
          'https://images.unsplash.com/photo-1577733975197-3b950ca5cabe?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'SLT',
        availabilityNote: 'In stock',
      },
      {
        id: 'field-sienna',
        name: 'Harvest Sienna',
        hex: '#7C4D33',
        image:
          'https://images.unsplash.com/photo-1602845860431-35374f24f48d?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'SNA',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Pack Capacity',
    optionGuide: 'Meets standard domestic cabin carry-on dimensions',
    options: [
      { value: '18L', label: '18L Compact', note: 'Fits 14" laptop', available: true },
      { value: '22L', label: '22L Commuter', note: 'Fits 16" laptop', available: true },
    ],
    highlights: [
      'PFC-free DWR weather-resistant finish and YKK AquaGuard zippers protect contents in rain',
      'Suspended padded laptop compartment shields devices up to 16 inches from base impacts',
      'Dual concealed side sleeves accommodate a 750ml bottle or compact umbrella',
      'Contoured EVA shoulder straps and rear luggage pass-through strap',
    ],
    specs: [
      { label: 'Exterior Shell', value: '900D 100% Recycled Ripstop Nylon' },
      { label: 'Interior Lining', value: '210D Light-Grey Ripstop Nylon' },
      { label: 'Zippers & Hardware', value: 'YKK AquaGuard & Duraflex Buckles' },
      { label: 'Dimensions (22L)', value: '48cm × 31cm × 16cm' },
      { label: 'Empty Weight', value: '890g' },
      { label: 'Warranty', value: '3-Year Seam & Hardware Warranty' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary express shipping within 24 hours',
    returnPolicy: '14-day unused return + 3-year seam warranty',
  },

  'Merino Essential Crewneck Sweater': {
    brand: 'PATTERN APPAREL',
    sku: 'PTN-APP-107',
    tagline: '12-gauge 100% Australian extra-fine merino wool sweater with linked shoulder seams',
    gallery: [
      'https://images.unsplash.com/photo-1773747310662-e7cc9e681226?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1773747203295-dc002c421c33?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1641642231157-0849081598a2?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'espresso-wool',
        name: 'Warm Espresso',
        hex: '#69493A',
        image:
          'https://images.unsplash.com/photo-1773747310662-e7cc9e681226?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'ESP',
        availabilityNote: 'In stock',
      },
      {
        id: 'terracotta-rust',
        name: 'Terracotta Rust',
        hex: '#9E4229',
        image:
          'https://images.unsplash.com/photo-1773747203295-dc002c421c33?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'RST',
        availabilityNote: 'In stock',
      },
      {
        id: 'heather-stone',
        name: 'Heather Slate',
        hex: '#8C8E92',
        image:
          'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'STN',
        availabilityNote: 'In stock',
      },
      {
        id: 'oatmeal-natural',
        name: 'Undyed Oatmeal',
        hex: '#DDD6C8',
        image:
          'https://images.unsplash.com/photo-1641642231157-0849081598a2?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'OAT',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Apparel Size',
    optionGuide: 'Regular fit · True to size',
    options: [
      { value: 'S', label: 'S', note: 'Chest 38"', available: true },
      { value: 'M', label: 'M', note: 'Chest 40"', available: true },
      { value: 'L', label: 'L', note: 'Chest 42"', available: true },
      { value: 'XL', label: 'XL', note: 'Chest 44"', available: true },
    ],
    highlights: [
      'Knitted from 19.5-micron Woolmark-certified extra-fine merino wool for next-to-skin comfort',
      '2-ply high-twist yarn minimizes surface pilling at high-friction areas',
      '2x2 ribbed collar, cuffs, and hem retain shape across repeated wear',
      'Naturally breathable fiber regulates warmth in air-conditioned interiors and cool evenings',
    ],
    specs: [
      { label: 'Fiber Content', value: '100% Australian Merino Wool (19.5 Micron)' },
      { label: 'Knit Weight', value: '12-Gauge Midweight (320g)' },
      { label: 'Collar', value: 'Double-Linked Crewneck' },
      { label: 'Fit', value: 'Regular Fit — True to Size' },
      { label: 'Care Instructions', value: 'Hand Wash Cold / Dry Flat' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary shipping within 48 hours',
    returnPolicy: '14-day unworn exchange & tag-intact refund',
  },

  'Solstice Polarized Sunglasses': {
    brand: 'PATTERN ACCESSORIES',
    sku: 'PTN-OPT-108',
    tagline: 'Hand-polished bio-acetate frames with polarized CR-39 UV400 lenses',
    gallery: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1610136649349-0f646f318053?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'jet-smoke',
        name: 'Jet Black / G-15 Smoke',
        hex: '#161616',
        image:
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'JET',
        availabilityNote: 'In stock',
      },
      {
        id: 'obsidian-matte',
        name: 'Matte Graphite Frame',
        hex: '#2C2F33',
        image:
          'https://images.unsplash.com/photo-1610136649349-0f646f318053?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'OBS',
        availabilityNote: 'In stock',
      },
      {
        id: 'chalk-amber',
        name: 'Chalk / Warm Amber Tint',
        hex: '#ECE7DF',
        image:
          'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'AMB',
        availabilityNote: 'In stock',
      },
      {
        id: 'brushed-brass',
        name: 'Brushed Brass Wire',
        hex: '#B89B5E',
        image:
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'BRS',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Frame Width',
    optionGuide: 'Measured lens · bridge · temple in mm',
    options: [
      { value: 'Medium', label: 'Medium Fit', note: '50-20-145mm', available: true },
      { value: 'Wide', label: 'Wide Fit', note: '53-21-148mm', available: true },
    ],
    highlights: [
      'Optically ground CR-39 polarized lenses reduce road, glass, and water glare',
      'Embedded steel wire core allows optician temple heat-adjustment for custom fit',
      'Riveted five-barrel stainless steel hinges maintain tension over years of folding',
      'Full UVA and UVB protection (UV400 / Category 3 filter)',
    ],
    specs: [
      { label: 'Frame Material', value: 'Hand-Polished Cellulose Bio-Acetate' },
      { label: 'Lens Optics', value: 'CR-39 Polarized UV400 (Oleophobic Coated)' },
      { label: 'Hinges', value: '5-Barrel Riveted Stainless Steel' },
      { label: 'Dimensions (Medium)', value: '140mm Front · 50mm Lens · 20mm Bridge' },
      { label: 'Included', value: 'Protective Leather Case + Microfiber Cloth' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary tracked dispatch in 24h',
    returnPolicy: '14-day unused return & frame fit adjustment',
  },
};

export function getProductExtendedDetails(product: StoreProduct): ExtendedCatalogDetails {
  const exact = PRODUCT_DETAILS_BY_NAME[product.name];
  if (exact) {
    return exact;
  }

  const baseImage =
    product.image ||
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';

  return {
    brand: `PATTERN ${product.category.toUpperCase()}`,
    sku: `PTN-${(product._id || product.id || '001').slice(-6).toUpperCase()}`,
    tagline: product.description.slice(0, 120),
    gallery: [baseImage],
    colors: [
      {
        id: 'standard',
        name: 'Standard Finish',
        hex: '#141413',
        image: baseImage,
        skuSuffix: 'STD',
        availabilityNote: product.stock > 0 ? 'In stock' : 'Out of stock',
      },
    ],
    optionLabel: product.category === 'Apparel' ? 'Size' : product.category === 'Footwear' ? 'UK Size' : 'Specification',
    options:
      product.category === 'Apparel'
        ? [
            { value: 'S', label: 'S', available: true },
            { value: 'M', label: 'M', available: true },
            { value: 'L', label: 'L', available: true },
          ]
        : [{ value: 'Standard', label: 'Standard Edition', available: true }],
    highlights: [
      `Cataloged under PATTERN ${product.category}`,
      'Prices are inclusive of applicable GST',
      'Insured pan-India shipping with Razorpay checkout protection',
    ],
    specs: [
      { label: 'Category', value: product.category },
      { label: 'Availability', value: product.stock > 0 ? `${product.stock} Units in Stock` : 'Out of Stock' },
      { label: 'Dispatch Window', value: '1–2 Business Days' },
      { label: 'Warranty', value: '1-Year Standard Warranty' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary dispatch on orders over ₹2,999',
    returnPolicy: '14-day unworn / unused return window',
  };
}
