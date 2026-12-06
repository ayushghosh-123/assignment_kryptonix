import type { ExtendedCatalogDetails, StoreProduct } from '../types/store';

const PRODUCT_DETAILS_BY_NAME: Record<string, ExtendedCatalogDetails> = {
  'AeroPulse Wireless ANC Headphones': {
    brand: 'PATTERN // AUDIO',
    sku: 'PTN-AUD-101',
    tagline: 'Hybrid -42dB active noise cancellation with 42-hour battery & lossless USB-C DAC',
    rating: 4.9,
    reviewCount: 164,
    mrp: 15499,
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
        availabilityNote: 'In stock · Ships in 24h',
      },
      {
        id: 'warm-sand',
        name: 'Warm Sandstone',
        hex: '#D4C5B3',
        image:
          'https://images.unsplash.com/photo-1766338055425-e150dec44af8?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'SND',
        availabilityNote: 'In stock · Ready to ship',
      },
      {
        id: 'ivory-cream',
        name: 'Studio Ivory',
        hex: '#EAE5DA',
        image:
          'https://images.unsplash.com/photo-1766338055584-5ffe426a7e57?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'IVR',
        availabilityNote: 'Low batch allocation',
      },
      {
        id: 'champagne-gold',
        name: 'Champagne Gold',
        hex: '#C4A56D',
        image:
          'https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'GLD',
        availabilityNote: 'Limited anodized finish',
      },
    ],
    optionLabel: 'Ear Cushion Kit',
    optionGuide: 'Interchangeable magnetic acoustic pads',
    options: [
      { value: 'protein-leather', label: 'Protein Leather', note: 'Best isolation', available: true },
      { value: 'perforated-velour', label: 'Acoustic Velour', note: 'Cooler fit', available: true },
      { value: 'studio-bundle', label: 'Both Pads + Case', note: 'Studio edition', available: true },
    ],
    highlights: [
      'Custom 40mm beryllium-coated dynamic drivers tuned for flat, fatigue-free listening',
      'Four-mic hybrid feedforward/feedback ANC cuts cabin and traffic noise by up to 42dB',
      'Rapid 10-minute USB-C charge yields 6 hours of playback; 42 hours on full charge',
      'Multipoint Bluetooth 5.3 pairs laptop and phone simultaneously with zero dropout',
    ],
    specs: [
      { label: 'Driver Size', value: '40mm Beryllium Dynamic' },
      { label: 'Noise Cancellation', value: 'Hybrid ANC (-42dB) + Transparency' },
      { label: 'Battery Runtime', value: '42 hrs (BT) / 34 hrs (ANC)' },
      { label: 'Codecs', value: 'LDAC, AAC, SBC, USB-C 24-bit/96kHz' },
      { label: 'Weight', value: '258g (Headphone only)' },
      { label: 'Materials', value: 'CNC Aluminum Yoke, Memory Foam' },
      { label: 'In the Box', value: 'Hard Case, USB-C Cable, 3.5mm Aux' },
      { label: 'Warranty', value: '2 Years Pattern India Warranty' },
    ],
    reviews: [
      {
        id: 'rev-101-1',
        author: 'Rohan Kulkarni',
        city: 'Pune',
        rating: 5,
        verified: true,
        date: '28 Nov 2026',
        variantUsed: 'Obsidian Matte Black · Protein Leather',
        comment:
          'Clamping force hits a great balance for 5-hour flights and coding blocks. USB-C DAC mode cleanly beats Bluetooth on studio monitors.',
      },
      {
        id: 'rev-101-2',
        author: 'Nandini Rao',
        city: 'Bengaluru',
        rating: 5,
        verified: true,
        date: '19 Nov 2026',
        variantUsed: 'Warm Sandstone · Acoustic Velour',
        comment:
          'Neutral mids with zero muddy bass bloat. The physical volume wheel on the earcup feels much better than capacitive touch.',
      },
    ],
    shippingEstimate: 'Free express dispatch in 24–48 hours',
    returnPolicy: '14-day hassle-free exchange or refund in original seal',
  },

  'Strider Knit Running Sneakers': {
    brand: 'PATTERN // FOOTWEAR',
    sku: 'PTN-FTW-102',
    tagline: 'One-piece 3D breathable warp-knit trainer with dual-density EVA propulsion sole',
    rating: 4.7,
    reviewCount: 218,
    mrp: 5999,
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
        availabilityNote: 'Popular shade · Ships in 24h',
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
        name: 'Cobalt / Chalk',
        hex: '#28559A',
        image:
          'https://images.unsplash.com/photo-1571008887538-b36bb32f4571?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CBL',
        availabilityNote: 'Few pairs left',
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
      'Seamless recycled yarn upper eliminates forefoot hotspots and reduces break-in time',
      'Dual-density nitrogen-infused midsole softens heel strike without losing toe-off snap',
      'Anatomical molded heel counter locks ankle alignment during lateral pivots and sprints',
      'Machine-washable OrthoLite antimicrobial sockliner',
    ],
    specs: [
      { label: 'Upper Construction', value: '3D Engineered Recycled Polyester Knit' },
      { label: 'Midsole Compound', value: 'Dual-Density Nitrogen EVA' },
      { label: 'Outsole', value: 'High-Abrasion Blown Carbon Rubber' },
      { label: 'Heel-to-Toe Drop', value: '8mm (Stack: 30mm / 22mm)' },
      { label: 'Weight', value: '242g per shoe (UK 9)' },
      { label: 'Care', value: 'Remove insole, cold gentle wash, air dry' },
    ],
    reviews: [
      {
        id: 'rev-102-1',
        author: 'Kabir Mehta',
        city: 'Mumbai',
        rating: 5,
        verified: true,
        date: '02 Dec 2026',
        variantUsed: 'Cloud White · UK 9',
        comment:
          'Light enough for 10K tempo runs along Marine Drive and breathable in humid weather. True to standard UK sizing.',
      },
    ],
    shippingEstimate: 'Complimentary delivery within 2–4 business days',
    returnPolicy: '14-day unworn size exchange & full refund',
  },

  'Chrono Minimalist Analog Watch': {
    brand: 'PATTERN // HOROLOGY',
    sku: 'PTN-HOR-103',
    tagline: 'Sapphire-crystal dress timepiece in brushed 316L steel with Italian calfskin strap',
    rating: 4.9,
    reviewCount: 94,
    mrp: 7999,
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
        availabilityNote: 'Ships in 24h',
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
        availabilityNote: 'Low stock',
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
    optionGuide: '38mm classic cuff fit · 42mm modern stance',
    options: [
      { value: '38mm', label: '38mm Case', note: 'Slender wrist / formal', available: true },
      { value: '42mm', label: '42mm Case', note: 'Balanced everyday dial', available: true },
    ],
    highlights: [
      'Domed sapphire crystal with inner anti-reflective coating resists keys and daily knocks',
      'Ultra-slim 7.4mm 316L stainless steel case slides cleanly under tailored shirt cuffs',
      'Precision Japanese Miyota 2035 quartz movement with 36-month battery endurance',
      'Tool-free spring-bar strap swaps between leather and fluoroelastomer in 10 seconds',
    ],
    specs: [
      { label: 'Case Material', value: 'Brushed 316L Surgical Stainless Steel' },
      { label: 'Crystal', value: 'Scratch-Proof Domed Sapphire' },
      { label: 'Movement', value: 'Miyota 2035 High-Accuracy Quartz' },
      { label: 'Water Resistance', value: '5 ATM / 50 Meters' },
      { label: 'Lug Width', value: '20mm Quick-Release Pins' },
      { label: 'Case Thickness', value: '7.4mm' },
      { label: 'Warranty', value: '2 Years Movement & Seal Warranty' },
    ],
    reviews: [
      {
        id: 'rev-103-1',
        author: 'Arjun Sengupta',
        city: 'Kolkata',
        rating: 5,
        verified: true,
        date: '01 Dec 2026',
        variantUsed: 'Saddle Tan Leather · 38mm Case',
        comment:
          'Cleanest dress watch dial under ₹10,000. Zero logos cluttering the face and sapphire stays spotless.',
      },
    ],
    shippingEstimate: 'Free insured courier · Ships within 24 hours',
    returnPolicy: '14-day unworn return with protective film intact',
  },

  'Lumina Mechanical Wireless Keyboard': {
    brand: 'PATTERN // HARDWARE',
    sku: 'PTN-DSK-104',
    tagline: '75% CNC aluminum gasket-mount wireless mechanical board with hot-swap PCB',
    rating: 4.9,
    reviewCount: 189,
    mrp: 10999,
    gallery: [
      'https://images.unsplash.com/photo-1760348213199-cb69ddf323d3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1777259113729-9bda92fb8ce8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1768445386364-529daf74c7fe?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=900&q=80',
    ],
    colors: [
      {
        id: 'studio-vermilion',
        name: 'Carbon / Vermilion Accent',
        hex: '#E84C2B',
        image:
          'https://images.unsplash.com/photo-1760348213199-cb69ddf323d3?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'VRM',
        availabilityNote: 'Signature studio colorway',
      },
      {
        id: 'chalk-blue',
        name: 'Chalk / Slate Legend',
        hex: '#CBD5E1',
        image:
          'https://images.unsplash.com/photo-1777259113729-9bda92fb8ce8?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CHK',
        availabilityNote: 'In stock',
      },
      {
        id: 'graphite-crimson',
        name: 'Graphite / Scarlet',
        hex: '#4A4E54',
        image:
          'https://images.unsplash.com/photo-1768445386364-529daf74c7fe?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'GRP',
        availabilityNote: 'In stock',
      },
      {
        id: 'stealth-noir',
        name: 'Matte Noir',
        hex: '#171717',
        image:
          'https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'BLK',
        availabilityNote: 'In stock',
      },
    ],
    optionLabel: 'Mechanical Switch Profile',
    optionGuide: 'Factory pre-lubed hot-swap 5-pin sockets',
    options: [
      { value: 'tactile-brown', label: 'Tactile Brown', note: '55g crisp bump', available: true },
      { value: 'linear-red', label: 'Linear Red', note: '45g smooth fast', available: true },
      { value: 'silent-tactile', label: 'Silent Tactile', note: '50g office-quiet', available: true },
    ],
    highlights: [
      'Gasket-mounted polycarbonate plate with double Poron dampening produces clean thocky acoustics',
      'Switches effortlessly across macOS and Windows via hardware toggle + QMK/VIA key remapping',
      'Tri-mode wireless (1000Hz 2.4GHz dongle, 3-host Bluetooth 5.2, braided USB-C)',
      '1.5mm thick matte PBT keycaps resist finger shine over years of coding and writing',
    ],
    specs: [
      { label: 'Form Factor', value: '75% Exploded Arrow Cluster (84 Keys)' },
      { label: 'Case Construction', value: 'CNC Machined 6063 Aluminum (1.45 kg)' },
      { label: 'Connectivity', value: '2.4GHz Wireless, BT 5.2 (3 Devices), USB-C' },
      { label: 'Battery Capacity', value: '4,000mAh Li-Po (Up to 180h w/o Backlight)' },
      { label: 'Keycap Material', value: 'Double-Shot Matte PBT (Cherry Profile)' },
      { label: 'Hot-Swappable', value: 'Yes — 3-Pin & 5-Pin MX Compatible' },
      { label: 'In the Box', value: 'Keyboard, Coiled USB-C, Keycap/Switch Puller, Mac Caps' },
    ],
    reviews: [
      {
        id: 'rev-104-1',
        author: 'Devashish Nair',
        city: 'Hyderabad',
        rating: 5,
        verified: true,
        date: '04 Dec 2026',
        variantUsed: 'Carbon / Vermilion Accent · Tactile Brown',
        comment:
          'Feels solid as a brick on the desk and zero hollow ping. Pairs between MacBook Pro and desktop PC seamlessly.',
      },
    ],
    shippingEstimate: 'Complimentary insured courier · Ships in 24h',
    returnPolicy: '14-day studio trial & 1-year electronics warranty',
  },

  'Nordic Ceramic Pour-Over Coffee Set': {
    brand: 'PATTERN // HOME',
    sku: 'PTN-HOM-105',
    tagline: 'Hand-glazed stoneware V-cone dripper & matching thermal carafe for clean morning brews',
    rating: 4.8,
    reviewCount: 112,
    mrp: 2899,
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
        name: 'Terracotta Clay Glaze',
        hex: '#DFB6B2',
        image:
          'https://images.unsplash.com/photo-1758221054731-744af4bf4d68?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'CLY',
        availabilityNote: 'Small batch left',
      },
    ],
    optionLabel: 'Brew Volume',
    optionGuide: 'Uses standard #02 paper cone filters',
    options: [
      { value: '450ml', label: '450ml Solo', note: '1–2 cups', available: true },
      { value: '700ml', label: '700ml Studio', note: '2–4 cups', available: true },
    ],
    highlights: [
      'Spiral interior ribs control water flow rate to prevent channeling or over-extraction',
      'High-thermal mass stoneware locks brew temperature at 93°C through drawdown',
      'Silicone cool-touch collar lets you lift and pour directly without scorched fingers',
      'Ships plastic-free with 40 unbleached Japanese filter papers included',
    ],
    specs: [
      { label: 'Body Material', value: 'High-Fired Lead-Free Stoneware & Borosilicate' },
      { label: 'Filter Spec', value: 'V60 #02 Size (40 Unbleached Filters Included)' },
      { label: 'Thermal Rating', value: 'Up to 150°C Direct Kettle Pour' },
      { label: 'Dishwasher Safe', value: 'Yes — Top & Bottom Rack Safe' },
      { label: 'Crafted In', value: 'Jaipur Ceramic Studio, India' },
    ],
    reviews: [
      {
        id: 'rev-105-1',
        author: 'Sanya Chatterjee',
        city: 'Kolkata',
        rating: 5,
        verified: true,
        date: '30 Nov 2026',
        variantUsed: 'Chalk Matte Glaze · 700ml Studio',
        comment:
          'Feels remarkably balanced in hand. Retains heat way better than thin glass drippers.',
      },
    ],
    shippingEstimate: 'Foam-free recycled honeycomb box · Ships in 24–48h',
    returnPolicy: '100% breakage replacement guarantee + 14-day returns',
  },

  'Urban Commuter Weatherproof Backpack': {
    brand: 'PATTERN // CARRY',
    sku: 'PTN-EDC-106',
    tagline: 'Recycled 900D DWR ripstop nylon pack with AquaGuard zips & suspended 16" laptop vault',
    rating: 4.8,
    reviewCount: 147,
    mrp: 4999,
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
        availabilityNote: 'Bestseller colorway · In stock',
      },
      {
        id: 'forest-olive',
        name: 'Moss / Obsidian',
        hex: '#36493A',
        image:
          'https://images.unsplash.com/photo-1622260614927-208cfe3f5cfd?auto=format&fit=crop&w=900&q=80',
        skuSuffix: 'OLV',
        availabilityNote: 'In stock',
      },
      {
        id: 'slate-canvas',
        name: 'Slate Heather / Leather',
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
        availabilityNote: 'Limited run',
      },
    ],
    optionLabel: 'Pack Capacity',
    optionGuide: 'Cabin carry-on compliant under all Indian airlines',
    options: [
      { value: '18L', label: '18L Compact', note: 'Fits 14" laptop', available: true },
      { value: '22L', label: '22L Commuter', note: 'Fits 16" laptop + weekend', available: true },
    ],
    highlights: [
      'PFC-free DWR finish shrugs off monsoon downpours while YKK AquaGuard zips seal laptop bay',
      'Elevated false-bottom sleeve protects up to 16-inch MacBook Pro from hard floor drops',
      'Dual hidden side pockets swallow a 750ml insulated bottle or compact tripod cleanly',
      'Contoured dual-density EVA shoulder harness & luggage roller pass-through panel',
    ],
    specs: [
      { label: 'Exterior Shell', value: '900D 100% Recycled Ripstop Nylon' },
      { label: 'Lining', value: 'High-Visibility 210D Ripstop Silver' },
      { label: 'Zippers & Hardware', value: 'YKK AquaGuard® & Duraflex Buckles' },
      { label: 'Dimensions (22L)', value: '48cm × 31cm × 16cm' },
      { label: 'Empty Weight', value: '890g' },
      { label: 'Warranty', value: '3-Year Stitching & Hardware Guarantee' },
    ],
    reviews: [
      {
        id: 'rev-106-1',
        author: 'Vikram Deshmukh',
        city: 'Pune',
        rating: 5,
        verified: true,
        date: '05 Dec 2026',
        variantUsed: 'Midnight Navy · 22L Commuter',
        comment:
          'Stands upright on its own even when half full and kept my laptop bone-dry during heavy rain commute.',
      },
    ],
    shippingEstimate: 'Complimentary express shipping · Ships within 24h',
    returnPolicy: '14-day unused return + 3-year seam warranty',
  },

  'Merino Essential Crewneck Sweater': {
    brand: 'PATTERN // APPAREL',
    sku: 'PTN-APP-107',
    tagline: '12-gauge 100% Australian extra-fine merino wool knit with linked architectural shoulder seams',
    rating: 4.9,
    reviewCount: 83,
    mrp: 4499,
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
        availabilityNote: 'Low stock · 3 units',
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
    optionGuide: 'Model is 6\'0" wearing Size M · Tailored regular block',
    options: [
      { value: 'S', label: 'S', note: 'Chest 38"', available: true },
      { value: 'M', label: 'M', note: 'Chest 40"', available: true },
      { value: 'L', label: 'L', note: 'Chest 42"', available: true },
      { value: 'XL', label: 'XL', note: 'Chest 44"', available: true },
    ],
    highlights: [
      'Spun from 19.5-micron Woolmark-certified extra-fine merino that feels itch-free on bare skin',
      '2-ply twisted yarn resists pilling on sleeves and backpack friction zones',
      '2x2 ribbed cuffs and hem recover elasticity without flaring after repeated wear',
      'Naturally breathable and odor-resistant across AC offices and cool evenings',
    ],
    specs: [
      { label: 'Fiber Content', value: '100% Australian Merino Wool (19.5 Micron)' },
      { label: 'Knit Weight', value: '12-Gauge Midweight (320g)' },
      { label: 'Collar', value: 'Double-Linked Reinforced Crewneck' },
      { label: 'Garment Fit', value: 'Architectural Regular — True to Size' },
      { label: 'Care Instructions', value: 'Hand Wash Cold / Dry Flat on Towel' },
    ],
    reviews: [
      {
        id: 'rev-107-1',
        author: 'Ananya Bose',
        city: 'Delhi',
        rating: 5,
        verified: true,
        date: '03 Dec 2026',
        variantUsed: 'Warm Espresso · M',
        comment:
          'Soft enough to wear directly over a tee without prickling. Layers cleanly under a chore coat.',
      },
    ],
    shippingEstimate: 'Complimentary shipping in 48 hours',
    returnPolicy: '14-day unworn exchange & tag-intact refund',
  },

  'Solstice Polarized Sunglasses': {
    brand: 'PATTERN // OPTICS',
    sku: 'PTN-OPT-108',
    tagline: 'Hand-carved Mazzucchelli-grade bio-acetate frames with polarized CR-39 UV400 lenses',
    rating: 4.8,
    reviewCount: 76,
    mrp: 3699,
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
        availabilityNote: 'Low stock · 4 units left',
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
        availabilityNote: 'Seasonal edition',
      },
    ],
    optionLabel: 'Frame Width',
    optionGuide: 'Measured lens · bridge · temple in mm',
    options: [
      { value: 'Medium', label: 'Medium Fit', note: '50-20-145mm', available: true },
      { value: 'Wide', label: 'Wide Fit', note: '53-21-148mm', available: true },
    ],
    highlights: [
      'CR-39 optically corrected polarized lenses eliminate road, glass, and water glare',
      'Full-length steel wire core inside acetate temples allows custom optician heat-fitting',
      'Riveted 5-barrel German-style hinges eliminate frame wobble over years of folding',
      'Blocks 100% UVA & UVB radiation (UV400 / Category 3 outdoor tint)',
    ],
    specs: [
      { label: 'Frame Material', value: 'Hand-Polished Cellulose Bio-Acetate' },
      { label: 'Lens Optics', value: 'CR-39 Polarized UV400 (Oleophobic Coated)' },
      { label: 'Hinges', value: '5-Barrel Riveted Stainless Steel' },
      { label: 'Dimensions (Medium)', value: '140mm Front · 50mm Lens · 20mm Bridge' },
      { label: 'Included', value: 'Collapsible Leather Case + Cleaning Cloth' },
    ],
    reviews: [
      {
        id: 'rev-108-1',
        author: 'Siddharth Rao',
        city: 'Bengaluru',
        rating: 5,
        verified: true,
        date: '02 Dec 2026',
        variantUsed: 'Jet Black / G-15 Smoke · Medium Fit',
        comment:
          'Hinges feel tight and substantial with crisp polarized clarity on bright noon drives.',
      },
    ],
    shippingEstimate: 'Free tracked dispatch in 24h',
    returnPolicy: '14-day trial & frame fit adjustment eligible',
  },
};

export function getProductExtendedDetails(product: StoreProduct): ExtendedCatalogDetails {
  const exact = PRODUCT_DETAILS_BY_NAME[product.name];
  if (exact) {
    return exact;
  }

  // Fallback for admin-created custom products while keeping real specs & options intact
  const baseImage =
    product.image ||
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80';

  return {
    brand: `PATTERN // ${product.category.toUpperCase()}`,
    sku: `PTN-${(product._id || product.id || '001').slice(-6).toUpperCase()}`,
    tagline: product.description.slice(0, 110),
    rating: 4.8,
    reviewCount: 24,
    mrp: Math.round((Number(product.price) || 1000) * 1.22),
    gallery: [baseImage],
    colors: [
      {
        id: 'studio-edition',
        name: 'Studio Default Finish',
        hex: '#141413',
        image: baseImage,
        skuSuffix: 'STD',
        availabilityNote: product.stock > 0 ? 'In stock · Ships in 48h' : 'Out of stock',
      },
      {
        id: 'warm-bone',
        name: 'Natural Bone Archive',
        hex: '#DDD6C8',
        image: baseImage,
        skuSuffix: 'BON',
        availabilityNote: 'Made-to-order batch',
      },
    ],
    optionLabel: product.category === 'Apparel' ? 'Size' : product.category === 'Footwear' ? 'UK Size' : 'Edition',
    options:
      product.category === 'Apparel'
        ? [
            { value: 'S', label: 'S', available: true },
            { value: 'M', label: 'M', available: true },
            { value: 'L', label: 'L', available: true },
          ]
        : [
            { value: 'Standard', label: 'Standard Spec', available: true },
            { value: 'Gift-Box', label: 'Studio Gift Pack', available: true },
          ],
    highlights: [
      `Authentically stocked in PATTERN // ${product.category} catalog`,
      'Server-verified stock reservation and encrypted Razorpay checkout',
      'Recycled plastic-free dispatch packaging from Kolkata studio',
    ],
    specs: [
      { label: 'Category', value: product.category },
      { label: 'Availability', value: product.stock > 0 ? `${product.stock} Units` : 'Sold Out' },
      { label: 'Dispatch SLA', value: '24–48 Business Hours' },
      { label: 'Warranty', value: '1-Year Studio Guarantee' },
    ],
    reviews: [],
    shippingEstimate: 'Complimentary dispatch over ₹2,999',
    returnPolicy: '14-day unworn / unused return window',
  };
}
