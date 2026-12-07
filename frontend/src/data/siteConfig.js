const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '917428544657';
const MAP_QUERY = import.meta.env.VITE_CLINIC_MAP_QUERY || '';

export const buildWhatsAppUrl = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const SITE_CONFIG = {
  collaborationName: 'Lunar Shades × Shantushti Eye Centre',
  tagline: 'See Better. Live Brighter.',
  brands: {
    lunarShades: {
      name: 'Lunar Shades',
      subtitle: 'Premium Optical Solutions',
      tagline: 'See Better. Live Brighter.',
      role: 'Marketing, Eyewear & Community Outreach',
      services: [
        'Spectacles',
        'Sunglasses',
        'Contact lenses',
        'Optical lenses',
        'Optical product supply',
        'Brand promotion and outreach',
      ],
    },
    shantushti: {
      name: 'Shantushti Eye Centre',
      subtitle: 'Professional Eye Care',
      doctorName: 'Dr. Abhishek Dagar',
      role: 'Medical Consultation, Diagnosis & Treatment',
      services: [
        'Eye examinations',
        'Expert consultations',
        'Diagnosis',
        'Medical treatment',
        'Surgery where required',
        'Follow-up care',
      ],
    },
  },
  contact: {
    // Verified phone numbers sourced from the supplied clinic signage reference (Page 8)
    phones: [
      { label: 'Dr. Abhishek Dagar (Consultation)', display: '+91 97172 93827', href: 'tel:+919717293827' },
      { label: 'Admin — Irfan', display: '+91 93555 41103', href: 'tel:+919355541103' },
      { label: 'Admin — Nadeem', display: '+91 93194 49316', href: 'tel:+919319449316' },
    ],
    whatsappNumber: WHATSAPP_NUMBER,
    // Placeholders clearly marked for replacement with verified details
    addressPlaceholder: '[Verified Clinic Street Address — Update before launch]',
    emailPlaceholder: '[Verified Clinic Email — Update before launch]',
    hoursPlaceholder: '[Verified Clinic Hours — Update before launch]',
    mapQuery: MAP_QUERY,
    socialLinks: [
      { label: 'Instagram', href: '#social-placeholder', status: 'Placeholder' },
      { label: 'Facebook', href: '#social-placeholder', status: 'Placeholder' },
      { label: 'YouTube', href: '#social-placeholder', status: 'Placeholder' },
    ],
  },
  navigation: [
    { label: 'Home', to: '/' },
    { label: 'Eye Care', to: '/eye-care' },
    { label: 'Optical Store', to: '/optical-store' },
    { label: 'Eye Camps', to: '/eye-camps' },
    { label: 'About Us', to: '/about-us' },
    { label: 'Contact', to: '/contact' },
  ],
  appointmentServices: [
    'Comprehensive Eye Check-up',
    'Consultation with Dr. Abhishek Dagar',
    'Medical Eye Care & Diagnosis',
    'Surgical Evaluation',
    'Spectacles & Optical Lens Consultation',
    'Contact Lens Fitting',
    'Post-Camp Referral Consultation',
  ],
  servicesList: [
    {
      id: 'eye-checkups',
      number: '01',
      title: 'Comprehensive Eye Check-ups',
      partner: 'Shantushti Eye Centre',
      description:
        'Thorough vision testing and refractive assessment to establish an accurate baseline for your ocular health.',
      image: '/images/service-eye-exam.svg',
      to: '/eye-care#examinations',
      featured: true,
    },
    {
      id: 'expert-consultation',
      number: '02',
      title: 'Expert Consultation',
      partner: 'Dr. Abhishek Dagar',
      description:
        'Direct one-on-one medical evaluation and diagnostic guidance with Dr. Abhishek Dagar at Shantushti Eye Centre.',
      image: '/images/service-consultation.svg',
      to: '/eye-care#consultation',
    },
    {
      id: 'medical-eye-care',
      number: '03',
      title: 'Medical Eye Care',
      partner: 'Shantushti Eye Centre',
      description:
        'Clinical diagnosis, targeted medical management, surgical care where required, and structured follow-up.',
      image: '/images/hero-consultation.svg',
      to: '/eye-care#treatment',
    },
    {
      id: 'premium-spectacles',
      number: '04',
      title: 'Premium Spectacles',
      partner: 'Lunar Shades',
      description:
        'Thoughtfully selected optical frames paired with precision lenses tailored to your prescription.',
      image: '/images/product-eyeglasses-graphite.svg',
      to: '/optical-store?category=Eyeglasses',
    },
    {
      id: 'sunglasses-collection',
      number: '05',
      title: 'Sunglasses Collection',
      partner: 'Lunar Shades',
      description:
        'Timeless sun eyewear styles built for daily glare protection and effortless visual comfort outdoors.',
      image: '/images/product-sunglasses-obsidian.svg',
      to: '/optical-store?category=Sunglasses',
    },
    {
      id: 'contact-lenses',
      number: '06',
      title: 'Contact Lenses',
      partner: 'Lunar Shades × Shantushti',
      description:
        'Breathable contact lens solutions supported by proper clinical fitting and care guidance.',
      image: '/images/product-contact-lenses.svg',
      to: '/optical-store?category=Contact%20Lenses',
    },
    {
      id: 'community-eye-camps',
      number: '07',
      title: 'Community Eye Camps',
      partner: 'Outreach Initiative',
      description:
        'Accessible screening camps and awareness campaigns helping schools, workplaces, and neighbourhoods detect eye needs early.',
      image: '/images/service-eye-camp.svg',
      to: '/eye-camps',
    },
    {
      id: 'mobile-eye-clinic',
      number: '08',
      title: 'Mobile Eye Clinic',
      partner: 'Coming Soon',
      badge: 'Coming Soon',
      description:
        'An upcoming mobile eye-care unit designed to bring preliminary vision screening closer to communities.',
      image: '/images/mobile-eye-clinic.svg',
      to: '/eye-camps#mobile-clinic',
    },
  ],
  patientJourney: [
    {
      step: '01',
      title: 'Discover',
      owner: 'Lunar Shades',
      description:
        'Customers discover Lunar Shades through community awareness, brand outreach, and thoughtfully curated eyewear.',
    },
    {
      step: '02',
      title: 'Screen',
      owner: 'Joint Outreach',
      description:
        'Community eye camps and screening initiatives help identify potential vision or eye-health needs early.',
    },
    {
      step: '03',
      title: 'Consult',
      owner: 'Seamless Referral',
      description:
        'Patients requiring professional medical evaluation are referred directly to Shantushti Eye Centre.',
    },
    {
      step: '04',
      title: 'Treat',
      owner: 'Shantushti Eye Centre',
      description:
        'Patients receive expert consultation with Dr. Abhishek Dagar, diagnosis, medical care, or surgery if required.',
    },
    {
      step: '05',
      title: 'See Better',
      owner: 'Lunar Shades',
      description:
        'Once clinical needs are addressed, customers explore suitable spectacles, lenses, or sunglasses through Lunar Shades.',
    },
  ],
  whyChooseUs: [
    {
      index: '01',
      title: 'Integrated Eye Care',
      description:
        'One connected pathway linking community screening, medical diagnosis, and precision eyewear without fragmented handoffs.',
    },
    {
      index: '02',
      title: 'Trusted Medical Expertise',
      description:
        'Professional eye examinations, diagnosis, medical treatment, and follow-up care led by Dr. Abhishek Dagar at Shantushti Eye Centre.',
    },
    {
      index: '03',
      title: 'Quality Optical Solutions',
      description:
        'Curated spectacles, sunglasses, contact lenses, and optical lenses from Lunar Shades designed for everyday clarity.',
    },
    {
      index: '04',
      title: 'Community-Focused Outreach',
      description:
        'Proactive eye camps, awareness programmes, and an upcoming Mobile Eye Clinic bringing vision care closer to people.',
    },
  ],
  sampleProducts: [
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
    },
  ],
  eyeCareFaqs: [
    {
      question: 'How do Lunar Shades and Shantushti Eye Centre work together?',
      answer:
        'Shantushti Eye Centre, led by Dr. Abhishek Dagar, handles all clinical eye examinations, medical diagnosis, treatments, surgeries where required, and follow-up care. Lunar Shades manages optical product supply—spectacles, sunglasses, contact lenses, and optical lenses—as well as community awareness and screening referrals.',
    },
    {
      question: 'Can I book an eye examination and get my prescription spectacles in one place?',
      answer:
        'Yes. Once Dr. Abhishek Dagar completes your eye check-up and finalises your prescription, you can explore suitable frames and optical lenses through Lunar Shades with seamless guidance.',
    },
    {
      question: 'What happens if a screening camp identifies a serious eye condition?',
      answer:
        'Any participant whose screening indicates a potential medical concern is referred directly to Shantushti Eye Centre for a detailed clinical evaluation and appropriate medical or surgical care.',
    },
    {
      question: 'Is the Mobile Eye Clinic currently operating?',
      answer:
        'The Mobile Eye Clinic is an upcoming initiative marked as Coming Soon. Organisations can already submit an enquiry on our Eye Camps page to plan future community screening drives.',
    },
  ],
};
