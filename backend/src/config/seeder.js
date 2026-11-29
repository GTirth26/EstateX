import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Property from '../models/Property.js';

const mockProperties = [
  {
    title: "The Central Park Tower Penthouse",
    description: "Spanning three full floors at the pinnacle of the world's tallest residential building, this extraordinary 17,545 sq ft triplex offers 360-degree views of Central Park and the Manhattan skyline. Features a grand ballroom, private observatory, and bespoke luxury finishes.",
    price: 250000000,
    address: "225 W 57th St",
    city: "New York",
    state: "NY",
    country: "United States",
    bedrooms: 7,
    bathrooms: 11,
    kitchens: 2,
    parking: 4,
    swimmingPool: true,
    garden: false,
    balcony: true,
    gym: true,
    security: true,
    floor: 129,
    area: 17545,
    category: "buy",
    type: "Penthouse",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
    ],
    featured: true,
    luxuryCollection: true,
    nearbySchools: "Collegiate School (0.4 miles)",
    nearbyHospitals: "Mount Sinai West (0.3 miles)",
    nearbyMetro: "59 St - Columbus Circle (0.1 miles)"
  },
  {
    title: "The One Estate Bel Air",
    description: "The largest modern residential estate in the United States, spanning 105,000 square feet of architectural masterwork. Elevated on a promontory with 360-degree views of the Pacific Ocean and downtown Los Angeles. Features 5 pools, a private nightclub, bowling alley, and a 40-seat theater.",
    price: 141000000,
    address: "944 Airole Way",
    city: "Los Angeles",
    state: "California",
    country: "United States",
    bedrooms: 21,
    bathrooms: 42,
    kitchens: 3,
    parking: 30,
    swimmingPool: true,
    garden: true,
    balcony: true,
    gym: true,
    security: true,
    floor: 1,
    area: 105000,
    category: "buy",
    type: "Villa",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1000"
    ],
    featured: true,
    luxuryCollection: true,
    nearbySchools: "Bel Air Presbyterian School (1.2 miles)",
    nearbyHospitals: "UCLA Medical Center (2.5 miles)",
    nearbyMetro: "Westwood / Rancho Park (4.2 miles)"
  },
  {
    title: "Palazzo di Amore Beverly Hills",
    description: "A majestic 53,000 sq ft Mediterranean-style villa nestled on 25 private acres in Beverly Hills. Features a state-of-the-art vineyard producing award-winning wines, a grand ballroom for 250 guests, a 50-seat screening room, reflecting pools, and manicured gardens.",
    price: 129000000,
    address: "9505 Lania Ln",
    city: "Beverly Hills",
    state: "California",
    country: "United States",
    bedrooms: 12,
    bathrooms: 23,
    kitchens: 2,
    parking: 15,
    swimmingPool: true,
    garden: true,
    balcony: true,
    gym: true,
    security: true,
    floor: 2,
    area: 53000,
    category: "buy",
    type: "Villa",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
    ],
    featured: false,
    luxuryCollection: true,
    nearbySchools: "El Rodeo School (1.8 miles)",
    nearbyHospitals: "Cedars-Sinai Medical Center (3.1 miles)",
    nearbyMetro: "Wilshire / La Cienega (3.8 miles)"
  },
  {
    title: "Historic Villa Les Cèdres French Riviera",
    description: "Built in 1830, this historic 18,000 sq ft mansion is located on the exclusive Saint-Jean-Cap-Ferrat peninsula. Surrounded by one of the most beautiful private botanical gardens in the world with over 14,000 tropical plant species. Features high ceilings, chandeliers, and classical portraits.",
    price: 200000000,
    address: "18 Avenue Denis Semeria",
    city: "Nice",
    state: "Alpes-Maritimes",
    country: "France",
    bedrooms: 14,
    bathrooms: 15,
    kitchens: 1,
    parking: 8,
    swimmingPool: true,
    garden: true,
    balcony: true,
    gym: false,
    security: true,
    floor: 3,
    area: 18000,
    category: "buy",
    type: "House",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1000"
    ],
    featured: false,
    luxuryCollection: true,
    nearbySchools: "International School of Nice (6.5 miles)",
    nearbyHospitals: "Lenval Children Hospital (4.8 miles)",
    nearbyMetro: "Nice Riquier Railway Station (2.1 miles)"
  },
  {
    title: "L'Observatoire Penthouse Monaco",
    description: "A rare double penthouse offering panoramic vistas of the Mediterranean Sea and the Monaco harbor. Beautifully finished with white marble, custom brass fittings, and private infinity edge sky pools. Includes 24/7 dedicated concierge and valet services.",
    price: 385000000,
    address: "Avenue de l'Annonciade",
    city: "Monte Carlo",
    state: "Monte Carlo",
    country: "Monaco",
    bedrooms: 5,
    bathrooms: 7,
    kitchens: 1,
    parking: 3,
    swimmingPool: true,
    garden: false,
    balcony: true,
    gym: true,
    security: true,
    floor: 49,
    area: 8500,
    category: "buy",
    type: "Penthouse",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000"
    ],
    featured: true,
    luxuryCollection: true,
    nearbySchools: "International School of Monaco (0.6 miles)",
    nearbyHospitals: "Princess Grace Hospital Centre (1.2 miles)",
    nearbyMetro: "Monaco Monte Carlo Station (0.4 miles)"
  },
  {
    title: "The Manor Holmby Hills Mansion",
    description: "A spectacular French chateau-style residence spanning 56,500 sq ft, built by Aaron Spelling. Includes a professional bowling alley, a beauty salon, gift-wrapping rooms, and a double-height foyer leading to manicured grounds, tennis court, and pool house.",
    price: 165000000,
    address: "594 S Mapleton Dr",
    city: "Los Angeles",
    state: "California",
    country: "United States",
    bedrooms: 14,
    bathrooms: 27,
    kitchens: 2,
    parking: 20,
    swimmingPool: true,
    garden: true,
    balcony: true,
    gym: true,
    security: true,
    floor: 2,
    area: 56500,
    category: "buy",
    type: "House",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000"
    ],
    featured: false,
    luxuryCollection: true,
    nearbySchools: "Harvard-Westlake School (3.4 miles)",
    nearbyHospitals: "UCLA Medical Center (1.2 miles)",
    nearbyMetro: "Westwood Metro Station (1.5 miles)"
  }
];

export const seedDatabase = async () => {
  if (process.env.NODE_ENV === 'production') {
    console.log('Production environment: Demo accounts auto-seeding is disabled.');
    return;
  }
  try {
    // 1. Check and seed users
    const userCount = await User.countDocuments();
    let seedAgentId = null;

    if (userCount === 0) {
      console.log('Seeding default users...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);

      const buyer = await User.create({
        name: 'Ayaan Sharma',
        email: 'buyer@estatex.com',
        password: hashedPassword,
        role: 'buyer',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
        phone: '+1 234 567 801'
      });

      const seller = await User.create({
        name: 'Kabir Singhania',
        email: 'seller@estatex.com',
        password: hashedPassword,
        role: 'seller',
        isVerified: true,
        agencyName: 'Singhania Luxury Estates',
        avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150',
        phone: '+1 234 567 802'
      });
      seedAgentId = seller._id;

      const admin = await User.create({
        name: 'Riya Sen',
        email: 'admin@estatex.com',
        password: hashedPassword,
        role: 'admin',
        isVerified: true,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
        phone: '+1 234 567 803'
      });

      console.log('Users seeded successfully!');
    } else {
      const existingSeller = await User.findOne({ role: 'seller' });
      if (existingSeller) seedAgentId = existingSeller._id;
    }

    // 2. Check and seed properties
    const propertyCount = await Property.countDocuments();
    if (propertyCount === 0) {
      console.log('Seeding luxury properties...');
      
      const propertiesWithAgent = mockProperties.map(p => ({
        ...p,
        agent: seedAgentId
      }));

      await Property.insertMany(propertiesWithAgent);
      console.log('Properties seeded successfully!');
    }
  } catch (error) {
    console.error('Seeding database failed:', error.message);
  }
};
