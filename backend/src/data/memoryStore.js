export const sampleProducts = [
  {
    _id: 'sample-1',
    slug: 'lunar-obsidian-wayfarer-sun',
    name: 'Obsidian Classic Sunglasses (Sample)',
    category: 'Sunglasses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Classic matte-black square sunglasses silhouette from the Lunar Shades sample showcase.',
    description:
      'Represented in our collaboration preview as a timeless everyday sun frame. Final frame measurements, lens tint options, and pricing are confirmed in-store or via WhatsApp consultation.',
    frameStyle: 'Full-Rim Square Silhouette',
    fitNote: 'Sample showcase item — verify size and UV lens options with our optical team.',
    image: '/images/product-sunglasses-obsidian.svg',
    featured: true,
    active: true,
  },
  {
    _id: 'sample-2',
    slug: 'lunar-graphite-rectangle-rx',
    name: 'Graphite Rectangular Eyeglasses (Sample)',
    category: 'Eyeglasses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Clean matte-black rectangular optical frame designed for everyday prescription clarity.',
    description:
      'Shown in our official collaboration preview. Compatible with single-vision, progressive, and blue-light-filter prescription lenses fitted after your eye check-up.',
    frameStyle: 'Full-Rim Rectangular',
    fitNote: 'Sample showcase item — prescription lens pairing arranged post-consultation.',
    image: '/images/product-eyeglasses-graphite.svg',
    featured: true,
    active: true,
  },
  {
    _id: 'sample-3',
    slug: 'lunar-amber-tortoise-pantos',
    name: 'Amber Tortoise Round Frames (Sample)',
    category: 'Eyeglasses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Warm tortoiseshell-inspired round optical frame balancing classic character and light comfort.',
    description:
      'A curated sample optical style suitable for reading or full-time prescription wear. Confirm frame availability and custom lens options with our optical store team.',
    frameStyle: 'Keyhole Bridge Round',
    fitNote: 'Sample showcase item — availability confirmed on enquiry.',
    image: '/images/product-eyeglasses-tortoise.svg',
    featured: true,
    active: true,
  },
  {
    _id: 'sample-4',
    slug: 'lunar-horizon-navy-navigator',
    name: 'Horizon Navy Navigator Sunglasses (Sample)',
    category: 'Sunglasses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Sleek double-bridge navigator sunglasses pairing brushed metal with deep navy accents.',
    description:
      'Sample sun eyewear option crafted for bright outdoor glare reduction. Prescription sun lens compatibility can be reviewed during an eye consultation.',
    frameStyle: 'Brushed Metal Navigator',
    fitNote: 'Sample showcase item — enquire via WhatsApp for current stock.',
    image: '/images/product-sunglasses-navigator.svg',
    featured: true,
    active: true,
  },
  {
    _id: 'sample-5',
    slug: 'lunar-slate-titanium-minimal',
    name: 'Slate Minimal Optical Frame (Sample)',
    category: 'Eyeglasses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Lightweight slim-profile optical frame designed for understated all-day clinical and office wear.',
    description:
      'Sample minimalist optical frame highlighting balanced bridge ergonomics and clean rim geometry.',
    frameStyle: 'Slim Metallic Frame',
    fitNote: 'Sample showcase item — final specs confirmed on inventory update.',
    image: '/images/product-eyeglasses-titanium.svg',
    featured: false,
    active: true,
  },
  {
    _id: 'sample-6',
    slug: 'lunar-hydra-daily-contact-lens',
    name: 'Daily Breathable Contact Lenses (Sample)',
    category: 'Contact Lenses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Sample contact lens category preview for daily convenience following a clinical fitting.',
    description:
      'Contact lens wear always requires proper corneal evaluation and fitting guidance from an eye-care specialist at Shantushti Eye Centre before dispensing.',
    frameStyle: 'Soft Hydrogel / Silicone Options',
    fitNote: 'Requires valid prescription and fitting consultation.',
    image: '/images/product-contact-lenses.svg',
    featured: true,
    active: true,
  },
  {
    _id: 'sample-7',
    slug: 'lunar-clarity-anti-reflective-lens',
    name: 'Multi-Coated Optical Lenses (Sample)',
    category: 'Optical Lenses',
    collectionTag: 'Sample Collection',
    isSample: true,
    shortDescription:
      'Precision prescription optical lenses including single-vision, progressive, and anti-glare finishes.',
    description:
      'Tailored optical lens solutions supplied by Lunar Shades based on exact prescription measurements from Shantushti Eye Centre.',
    frameStyle: 'Single Vision / Bifocal / Progressive',
    fitNote: 'Dispensed exclusively against verified eye examination parameters.',
    image: '/images/product-optical-lenses.svg',
    featured: true,
    active: true,
  },
];

export const memoryStore = {
  appointments: [],
  contactEnquiries: [],
  campEnquiries: [],
  products: [...sampleProducts],
};
