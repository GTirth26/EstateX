export const mockProperties = [
  // ================= AHMEDABAD (Budget & Luxury Houses: ₹25L - ₹4.5 Cr) =================
  {
    _id: 'amd1',
    title: 'GIFT City Smart 2BHK Apartment',
    description: 'Modern budget-friendly 2BHK residence in GIFT City. Smart home automation, solar power backup, and 24/7 security.',
    price: 2500000, // ₹25 Lakhs
    address: 'GIFT City Road, Sector 1',
    city: 'Ahmedabad',
    country: 'India',
    bedrooms: 2,
    bathrooms: 2,
    area: 1150,
    category: 'buy',
    type: 'Apartment',
    status: 'RESERVED',
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200'
    ],
    featured: true,
    luxuryCollection: false,
    openingDate: '10 Oct 2026',
    closingDate: '15 Dec 2026',
    buyerName: 'Choudhary Chirag',
    isLocked: true
  },
  {
    _id: 'amd2',
    title: 'SG Highway Eco Villa Sanctuary',
    description: 'Spacious private villa compound featuring solar power arrays, organic botanical gardens, indoor pool, and private security.',
    price: 8500000, // ₹85 Lakhs
    address: 'SG Highway, Bodakdev',
    city: 'Ahmedabad',
    country: 'India',
    bedrooms: 4,
    bathrooms: 4,
    area: 3800,
    category: 'buy',
    type: 'Villa',
    status: 'SOLD',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '01 Nov 2026',
    closingDate: '20 Jan 2027',
    buyerName: 'Gandhi Tirth',
    isLocked: true
  },
  {
    _id: 'amd3',
    title: 'Bodakdev Royal Sky Penthouse',
    description: 'Exclusive sky penthouse featuring double-height ceiling lounge, private deck jacuzzi, and automated smart security.',
    price: 45000000, // ₹4.5 Crore
    address: 'Bodakdev Prime Avenue',
    city: 'Ahmedabad',
    country: 'India',
    bedrooms: 5,
    bathrooms: 5,
    area: 6200,
    category: 'buy',
    type: 'Penthouse',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=1200',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200'
    ],
    featured: false,
    luxuryCollection: true,
    openingDate: '15 Jan 2024',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },

  // ================= BENGALURU (Budget & Luxury Houses: ₹45L - ₹6.5 Cr) =================
  {
    _id: 'blr1',
    title: 'Whitefield Budget Tech Residency',
    description: 'Affordable 2BHK modern home located near IT parks. Gated community with clubhouse, gym, and jogging track.',
    price: 4500000, // ₹45 Lakhs
    address: 'Whitefield Main Road',
    city: 'Bengaluru',
    country: 'India',
    bedrooms: 2,
    bathrooms: 2,
    area: 1350,
    category: 'buy',
    type: 'Apartment',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'
    ],
    featured: false,
    luxuryCollection: false,
    openingDate: '05 Nov 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'blr2',
    title: 'Indiranagar Premium Garden Villa',
    description: 'Contemporary 4BHK architectural villa with private terrace garden, Italian marble flooring, and EV charging station.',
    price: 28000000, // ₹2.8 Crore
    address: '100 Feet Road, Indiranagar',
    city: 'Bengaluru',
    country: 'India',
    bedrooms: 4,
    bathrooms: 5,
    area: 4500,
    category: 'buy',
    type: 'Villa',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '20 Oct 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'blr3',
    title: 'Sadashivnagar Royal Mansion',
    description: 'High-security estate in Sadashivnagar with swimming pool, private elevator, home theater, and 6-car basement garage.',
    price: 65000000, // ₹6.5 Crore
    address: 'Sadashivnagar Enclave',
    city: 'Bengaluru',
    country: 'India',
    bedrooms: 6,
    bathrooms: 7,
    area: 8900,
    category: 'buy',
    type: 'Mansion',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '15 Jan 2024',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },

  // ================= MUMBAI (Live Rates: ₹1.2 Cr - ₹45 Cr) =================
  {
    _id: 'bom1',
    title: 'Bandra Executive Sea-View Suite',
    description: 'Modern luxury 3BHK residence overlooking Carter Road. Biometric lift access, sea view balcony, and concierge service.',
    price: 12000000, // ₹1.2 Crore
    address: 'Carter Road, Bandra West',
    city: 'Mumbai',
    country: 'India',
    bedrooms: 3,
    bathrooms: 3,
    area: 1850,
    category: 'buy',
    type: 'Apartment',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?w=1200',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200'
    ],
    featured: true,
    luxuryCollection: false,
    openingDate: '01 Nov 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'bom2',
    title: 'Worli Sea Face Triplex Penthouse',
    description: 'Panoramic views of the Arabian Sea & Sea Link. Private infinity pool deck, automated climate control, and 24/7 valet.',
    price: 85000000, // ₹8.5 Crore
    address: 'Worli Sea Face Tower',
    city: 'Mumbai',
    country: 'India',
    bedrooms: 5,
    bathrooms: 6,
    area: 7200,
    category: 'buy',
    type: 'Penthouse',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '20 Oct 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'bom3',
    title: 'Malabar Hill Sovereign Estate',
    description: 'Private gated mansion in Malabar Hill featuring private helipad clearance, lush garden grounds, and security enclave.',
    price: 450000000, // ₹45.0 Crore
    address: 'Malabar Hill Heights',
    city: 'Mumbai',
    country: 'India',
    bedrooms: 7,
    bathrooms: 9,
    area: 14500,
    category: 'buy',
    type: 'Mansion',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '15 Jan 2024',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },

  // ================= GOA (Budget & Luxury Villas: ₹75L - ₹3.8 Cr) =================
  {
    _id: 'goa1',
    title: 'North Goa Budget Garden Villa',
    description: 'Serene 3BHK holiday home in North Goa with private garden, plunge pool, and coconut grove views.',
    price: 7500000, // ₹75 Lakhs
    address: 'Assagao Valley Road',
    city: 'Goa',
    country: 'India',
    bedrooms: 3,
    bathrooms: 3,
    area: 2400,
    category: 'buy',
    type: 'Villa',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
    ],
    featured: false,
    luxuryCollection: false,
    openingDate: '10 Oct 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'goa2',
    title: 'Anjuna Oceanfront Portuguese Manor',
    description: 'Restored 18th-century Portuguese heritage estate with private cliffside pool, teakwood verandas, and direct beach trail.',
    price: 38000000, // ₹3.8 Crore
    address: 'Anjuna Cliffside',
    city: 'Goa',
    country: 'India',
    bedrooms: 5,
    bathrooms: 6,
    area: 5800,
    category: 'buy',
    type: 'Villa',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '01 Nov 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },

  // ================= GLOBAL TERRAIN (Dubai, London, New York: ₹12.5 Cr - ₹65 Cr) =================
  {
    _id: 'dxb1',
    title: 'Palm Jumeirah Signature Beachfront Villa',
    description: 'Private beachfront villa on Palm Jumeirah with direct Arabian Gulf access, infinity pool, and smart terrace.',
    price: 185000000, // ₹18.5 Crore
    address: 'Frond M, Palm Jumeirah',
    city: 'Dubai',
    country: 'UAE',
    bedrooms: 6,
    bathrooms: 7,
    area: 9800,
    category: 'buy',
    type: 'Villa',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '15 Jan 2024',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'ldn1',
    title: 'Mayfair Grosvenor Square Townhome',
    description: 'Grade II listed Georgian townhome in Mayfair featuring private underground pool, wine cellar, and manicured garden access.',
    price: 280000000, // ₹28.0 Crore
    address: '14 Grosvenor Square, Mayfair',
    city: 'London',
    country: 'UK',
    bedrooms: 6,
    bathrooms: 7,
    area: 11200,
    category: 'buy',
    type: 'Mansion',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '01 Nov 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'ny1',
    title: 'Central Park Tower Sky Mansion',
    description: 'Three-story sky penthouse perched high above Central Park with 360-degree skyline views and bespoke interior styling.',
    price: 650000000, // ₹65.0 Crore
    address: '217 W 57th St, Penthouse',
    city: 'New York',
    country: 'USA',
    bedrooms: 7,
    bathrooms: 8,
    area: 16800,
    category: 'buy',
    type: 'Penthouse',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=1200',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '10 Nov 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  },
  {
    _id: 'mon1',
    title: 'Monte Carlo Harbor Sky Penthouse',
    description: 'Panoramic Formula 1 track & Mediterranean yacht harbor penthouse with private rooftop infinity pool and helipad access.',
    price: 420000000, // ₹42.0 Crore
    address: 'Port Hercule, Monte Carlo',
    city: 'Monaco',
    country: 'Monaco',
    bedrooms: 5,
    bathrooms: 6,
    area: 8900,
    category: 'buy',
    type: 'Penthouse',
    status: 'AVAILABLE',
    images: [
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200'
    ],
    featured: true,
    luxuryCollection: true,
    openingDate: '18 Nov 2026',
    closingDate: null,
    buyerName: null,
    isLocked: false
  }
];
