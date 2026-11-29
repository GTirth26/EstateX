import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiMapPin, 
  FiTrendingUp, 
  FiSearch, 
  FiArrowRight, 
  FiShield, 
  FiGlobe, 
  FiLayers, 
  FiHome, 
  FiCheckCircle,
  FiMaximize2
} from 'react-icons/fi';
import { useCurrency } from '../contexts/CurrencyContext';

export const Locations = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');

  const territories = [
    // ================= INDIA (5 Cities) =================
    {
      id: 'mumbai',
      propertyId: 'mum_1',
      name: 'Mumbai',
      country: 'India',
      flag: '🇮🇳',
      region: 'Worli Sea Face & Malabar Hill, India',
      tag: 'Arabian Seafront Trophy Penthouses & Historic Palaces',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80',
      holdings: 520,
      avgYield: '13.2%',
      priceIndex: '₹142.5 Cr Avg',
      sampleProperty: {
        id: 'mum_1',
        title: 'Worli Seafront Horizon Mansion',
        type: 'Seafront Palace',
        price: 1850000000,
        beds: 6,
        baths: 7,
        area: 9800,
        highlight: 'Private Arabian Sea Promenade & Sky Deck'
      }
    },
    {
      id: 'ahmedabad',
      propertyId: 'amd_1',
      name: 'Ahmedabad (GIFT City)',
      country: 'India',
      flag: '🇮🇳',
      region: 'International Financial Services Centre & Bodakdev, India',
      tag: 'Global Financial Hub, Smart Penthouse Towers & SG Highway Estates',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
      holdings: 380,
      avgYield: '15.9%',
      priceIndex: '₹95.0 Cr Avg',
      sampleProperty: {
        id: 'amd_1',
        title: 'Bodakdev Sovereign Sky Penthouse',
        type: 'Sky Penthouse',
        price: 950000000,
        beds: 5,
        baths: 6,
        area: 8400,
        highlight: 'Panoramic City Views & Private Elevator'
      }
    },
    {
      id: 'bengaluru',
      propertyId: 'blr_1',
      name: 'Bengaluru',
      country: 'India',
      flag: '🇮🇳',
      region: 'Indiranagar, Sadashivnagar & Whitefield, India',
      tag: 'Tech Billionaires Smart Mansions & Forest Enclaves',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&auto=format&fit=crop&q=80',
      holdings: 410,
      avgYield: '14.1%',
      priceIndex: '₹115.0 Cr Avg',
      sampleProperty: {
        id: 'blr_1',
        title: 'Sadashivnagar Royal Botanical Estate',
        type: 'Ultra Villa',
        price: 1250000000,
        beds: 5,
        baths: 6,
        area: 7900,
        highlight: 'Solar Smart Glass & Private Swimming Pool'
      }
    },
    {
      id: 'delhi-ncr',
      propertyId: 'del_1',
      name: 'New Delhi (NCR)',
      country: 'India',
      flag: '🇮🇳',
      region: "Lutyens' Bungalow Zone & Golf Course Rd, India",
      tag: 'Diplomatic Embassy Corridors & Heritage Mansions',
      image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?w=1200&auto=format&fit=crop&q=80',
      holdings: 490,
      avgYield: '12.8%',
      priceIndex: '₹158.0 Cr Avg',
      sampleProperty: {
        id: 'del_1',
        title: "Lutyens' Heritage Diplomatic Compound",
        type: 'Grand Bungalow',
        price: 1950000000,
        beds: 7,
        baths: 8,
        area: 12500,
        highlight: '2-Acre Landscaped Garden & Bulletproof Enclosure'
      }
    },
    {
      id: 'goa',
      propertyId: 'goa_1',
      name: 'Goa',
      country: 'India',
      flag: '🇮🇳',
      region: 'North Goa Oceanfront & Assagao, India',
      tag: 'Portuguese Heritage Villas & Beachfront Sanctuaries',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&auto=format&fit=crop&q=80',
      holdings: 290,
      avgYield: '16.4%',
      priceIndex: '₹88.5 Cr Avg',
      sampleProperty: {
        id: 'goa_1',
        title: 'Assagao Portuguese Heritage Manor',
        type: 'Luxury Villa',
        price: 750000000,
        beds: 4,
        baths: 5,
        area: 6200,
        highlight: 'Private Coconut Grove & Plunge Pool'
      }
    },

    // ================= UAE (3 Cities) =================
    {
      id: 'dubai',
      propertyId: 'dxb_1',
      name: 'Dubai',
      country: 'UAE',
      flag: '🇦🇪',
      region: 'Palm Jumeirah & Downtown Dubai, UAE',
      tag: 'Zero-Tax Oceanfront Mansions & Burj Crown Penthouses',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80',
      holdings: 750,
      avgYield: '16.5%',
      priceIndex: 'AED 65M Avg',
      sampleProperty: {
        id: 'dxb_1',
        title: 'Palm Jumeirah Billionaire Frond Villa',
        type: 'Custom Villa',
        price: 2100000000,
        beds: 6,
        baths: 7,
        area: 11000,
        highlight: 'Private White Sand Beach & Yacht Dock'
      }
    },
    {
      id: 'abu-dhabi',
      propertyId: 'auh_1',
      name: 'Abu Dhabi',
      country: 'UAE',
      flag: '🇦🇪',
      region: 'Saadiyat Island & Yas Acres, UAE',
      tag: 'Louvre Cultural District & Gulf View Estates',
      image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&auto=format&fit=crop&q=80',
      holdings: 460,
      avgYield: '14.7%',
      priceIndex: 'AED 48M Avg',
      sampleProperty: {
        id: 'auh_1',
        title: 'Saadiyat Cultural Lagoon Villa',
        type: 'Oceanfront Villa',
        price: 1650000000,
        beds: 5,
        baths: 6,
        area: 8800,
        highlight: 'Direct Ocean Lagoon & Rooftop Star Deck'
      }
    },
    {
      id: 'ras-al-khaimah',
      propertyId: 'rak_1',
      name: 'Ras Al Khaimah',
      country: 'UAE',
      flag: '🇦🇪',
      region: 'Al Marjan Island & Mina Al Arab, UAE',
      tag: 'Gaming Resort Peninsula & Beachfront Investment Palaces',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&auto=format&fit=crop&q=80',
      holdings: 310,
      avgYield: '17.2%',
      priceIndex: 'AED 38M Avg',
      sampleProperty: {
        id: 'rak_1',
        title: 'Al Marjan Peninsula Beachfront Residence',
        type: 'Waterfront Estate',
        price: 1350000000,
        beds: 4,
        baths: 5,
        area: 7200,
        highlight: 'Private Marina Berth & Coral Reef Views'
      }
    },

    // ================= USA (4 Cities) =================
    {
      id: 'new-york',
      propertyId: 'nyc_1',
      name: 'New York',
      country: 'USA',
      flag: '🇺🇸',
      region: 'Central Park South & Billionaires Row, Manhattan, USA',
      tag: 'Iconic Central Park Horizon Penthouses & Historic Townhomes',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80',
      holdings: 890,
      avgYield: '12.4%',
      priceIndex: '$32.5M Avg',
      sampleProperty: {
        id: 'nyc_1',
        title: 'Billionaires Row Central Park Penthouse',
        type: 'Duplex Penthouse',
        price: 2450000000,
        beds: 5,
        baths: 6,
        area: 8200,
        highlight: '360° Manhattan Skyline & Park Terraces'
      }
    },
    {
      id: 'miami',
      propertyId: 'mia_1',
      name: 'Miami',
      country: 'USA',
      flag: '🇺🇸',
      region: 'Star Island & Biscayne Bay, Florida, USA',
      tag: 'Ultra-Luxury Waterfront Compounds & Private Megayacht Docks',
      image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&auto=format&fit=crop&q=80',
      holdings: 620,
      avgYield: '15.1%',
      priceIndex: '$28.0M Avg',
      sampleProperty: {
        id: 'mia_1',
        title: 'Star Island Biscayne Megayacht Compound',
        type: 'Bayfront Compound',
        price: 2200000000,
        beds: 7,
        baths: 8,
        area: 11500,
        highlight: '120ft Superyacht Slip & Infinity Lagoon'
      }
    },
    {
      id: 'los-angeles',
      propertyId: 'la_1',
      name: 'Los Angeles',
      country: 'USA',
      flag: '🇺🇸',
      region: 'Beverly Hills, Bel Air & Malibu, California, USA',
      tag: 'Celebrity Gated Compounds & Pacific Ocean Palisades',
      image: 'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=1200&auto=format&fit=crop&q=80',
      holdings: 580,
      avgYield: '11.9%',
      priceIndex: '$26.5M Avg',
      sampleProperty: {
        id: 'la_1',
        title: 'Bel Air Promontory Architectural Masterpiece',
        type: 'Modern Estate',
        price: 1950000000,
        beds: 6,
        baths: 8,
        area: 10400,
        highlight: 'Cantilevered Glass Pool & City Panorama'
      }
    },
    {
      id: 'aspen',
      propertyId: 'asp_1',
      name: 'Aspen',
      country: 'USA',
      flag: '🇺🇸',
      region: 'Red Mountain & Snowmass Village, Colorado, USA',
      tag: 'Alpine Ski-In Ski-Out Chalets & Private Mountain Ranches',
      image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&auto=format&fit=crop&q=80',
      holdings: 240,
      avgYield: '13.6%',
      priceIndex: '$34.0M Avg',
      sampleProperty: {
        id: 'asp_1',
        title: 'Red Mountain Billionaires Chalet',
        type: 'Alpine Chalet',
        price: 2150000000,
        beds: 6,
        baths: 7,
        area: 9100,
        highlight: 'Direct Heated Ski Trails & Wine Cellar'
      }
    },

    // ================= EUROPE (5 Cities) =================
    {
      id: 'monaco',
      propertyId: 'mco_1',
      name: 'Monaco',
      country: 'Europe',
      flag: '🇪🇺',
      region: "Monte Carlo & Larvotto, Côte d'Azur, Monaco",
      tag: 'Formula 1 Grand Prix Penthouses & Private Berth Allocation',
      image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&auto=format&fit=crop&q=80',
      holdings: 420,
      avgYield: '14.8%',
      priceIndex: '€42.5M Avg',
      sampleProperty: {
        id: 'mco_1',
        title: "L'Observatoire Hercules Harbor Penthouse",
        type: 'Grand Penthouse',
        price: 3800000000,
        beds: 6,
        baths: 8,
        area: 14500,
        highlight: 'Direct F1 Track Views & Private Heli-Berth'
      }
    },
    {
      id: 'london',
      propertyId: 'ldn_1',
      name: 'London',
      country: 'Europe',
      flag: '🇪🇺',
      region: 'Mayfair, Knightsbridge & Belgravia, London, UK',
      tag: 'Historic Crown Georgian Townhouses & Private Square Mansions',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&auto=format&fit=crop&q=80',
      holdings: 640,
      avgYield: '11.6%',
      priceIndex: '£28.5M Avg',
      sampleProperty: {
        id: 'ldn_1',
        title: 'Mayfair Grosvenor Square Mansion',
        type: 'Georgian Palace',
        price: 2750000000,
        beds: 6,
        baths: 7,
        area: 8900,
        highlight: 'Private Ballroom, Spa Suite & English Gardens'
      }
    },
    {
      id: 'paris',
      propertyId: 'par_1',
      name: 'Paris',
      country: 'Europe',
      flag: '🇪🇺',
      region: "Triangle d'Or & 8th Arrondissement, Paris, France",
      tag: 'Haussmannian Grand Palaces & Avenue Montaigne Penthouses',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80',
      holdings: 510,
      avgYield: '10.8%',
      priceIndex: '€24.0M Avg',
      sampleProperty: {
        id: 'par_1',
        title: 'Avenue Montaigne Haussmannian Palace',
        type: 'Historic Apartment',
        price: 1980000000,
        beds: 5,
        baths: 5,
        area: 6800,
        highlight: 'Eiffel Tower Panorama & Original Gilded Ceilings'
      }
    },
    {
      id: 'zurich',
      propertyId: 'zrh_1',
      name: 'Zurich',
      country: 'Europe',
      flag: '🇪🇺',
      region: 'Goldcoast & Lake Zurich, Switzerland',
      tag: 'Private Banking Havens & Lakeside Villa Sanctuaries',
      image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=1200&auto=format&fit=crop&q=80',
      holdings: 330,
      avgYield: '12.1%',
      priceIndex: 'CHF 26.5M Avg',
      sampleProperty: {
        id: 'zrh_1',
        title: 'Lake Zurich Goldcoast Waterfront Villa',
        type: 'Lakeside Villa',
        price: 1850000000,
        beds: 5,
        baths: 6,
        area: 7500,
        highlight: 'Private Boat House & Swiss Alps Backdrop'
      }
    },
    {
      id: 'geneva',
      propertyId: 'gva_1',
      name: 'Geneva',
      country: 'Europe',
      flag: '🇪🇺',
      region: 'Cologny & Lake Geneva, Switzerland',
      tag: 'Diplomatic Enclaves & Sovereign Family Office Compounds',
      image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1200&auto=format&fit=crop&q=80',
      holdings: 310,
      avgYield: '11.4%',
      priceIndex: 'CHF 29.0M Avg',
      sampleProperty: {
        id: 'gva_1',
        title: 'Cologny Lakefront Diplomatic Compound',
        type: 'Private Manor',
        price: 2100000000,
        beds: 6,
        baths: 7,
        area: 8400,
        highlight: 'Jet d’Eau Views & Maximum Privacy Security'
      }
    },

    // ================= ASIA-PACIFIC (3 Cities) =================
    {
      id: 'singapore',
      propertyId: 'sgp_1',
      name: 'Singapore',
      country: 'Asia-Pacific',
      flag: '🌏',
      region: 'Marina Bay, Nassim Road & Sentosa Cove, Singapore',
      tag: 'Good Class Bungalows & Oceanfront Sentosa Super-Villas',
      image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1200&auto=format&fit=crop&q=80',
      holdings: 530,
      avgYield: '12.9%',
      priceIndex: 'SGD 45M Avg',
      sampleProperty: {
        id: 'sgp_1',
        title: 'Nassim Road Good Class Bungalow',
        type: 'Heritage GCB',
        price: 2600000000,
        beds: 6,
        baths: 7,
        area: 12000,
        highlight: 'Conserved Rainforest Grounds & Private Lap Pool'
      }
    },
    {
      id: 'tokyo',
      propertyId: 'tky_1',
      name: 'Tokyo',
      country: 'Asia-Pacific',
      flag: '🌏',
      region: 'Roppongi Hills, Azabu & Ginza, Tokyo, Japan',
      tag: 'Metropolitan Architectural Icons & Gated Sovereign Residences',
      image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&auto=format&fit=crop&q=80',
      holdings: 480,
      avgYield: '10.5%',
      priceIndex: '¥3.8B Avg',
      sampleProperty: {
        id: 'tky_1',
        title: 'Toranomon Hills Sky Residence Penthouse',
        type: 'Tower Penthouse',
        price: 1850000000,
        beds: 4,
        baths: 5,
        area: 5900,
        highlight: 'Tokyo Tower Views & Concierge Butler Service'
      }
    },
    {
      id: 'hong-kong',
      propertyId: 'hk_1',
      name: 'Hong Kong',
      country: 'Asia-Pacific',
      flag: '🌏',
      region: 'The Peak & Deep Water Bay, Hong Kong',
      tag: 'Legendary Ridge Palaces & Victoria Harbor Panoramas',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&auto=format&fit=crop&q=80',
      holdings: 390,
      avgYield: '11.2%',
      priceIndex: 'HKD 280M Avg',
      sampleProperty: {
        id: 'hk_1',
        title: 'The Peak Ridge Super-Villa',
        type: 'Ridge Mansion',
        price: 3200000000,
        beds: 6,
        baths: 7,
        area: 9500,
        highlight: 'Unobstructed Victoria Harbour Skyline Views'
      }
    }
  ];

  const countries = [
    { label: 'All Territories', key: 'All', flag: '🌍' },
    { label: 'India', key: 'India', flag: '🇮🇳' },
    { label: 'UAE', key: 'UAE', flag: '🇦🇪' },
    { label: 'USA', key: 'USA', flag: '🇺🇸' },
    { label: 'Europe', key: 'Europe', flag: '🇪🇺' },
    { label: 'Asia-Pacific', key: 'Asia-Pacific', flag: '🌏' }
  ];

  const filtered = territories.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCountry = selectedCountry === 'All' || t.country === selectedCountry;
    return matchesSearch && matchesCountry;
  });

  return (
    <div className="min-h-screen bg-[#fafaf9] text-slate-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-4 py-1.5 rounded-full bg-[#f4ece1] border border-[#e2d5c3] text-[#a18259] text-xs font-bold uppercase tracking-widest inline-flex items-center gap-1.5 shadow-xs">
            <FiGlobe /> Global Private Territories
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-slate-900 tracking-tight">
            Explore Prime Real Estate Territories
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Curated luxury estates across 20 premier financial capitals in 5 global territories with verified ownership, architecture, and yield indices.
          </p>

          {/* Search Box */}
          <div className="max-w-md mx-auto pt-4">
            <div className="relative">
              <FiSearch className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search territory (e.g. Mumbai, Dubai, New York, Monaco)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-full py-3.5 pl-12 pr-4 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880] shadow-sm transition"
              />
            </div>
          </div>
        </div>

        {/* Territory Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {countries.map((c) => {
            const count = c.key === 'All' ? territories.length : territories.filter(t => t.country === c.key).length;
            const isSelected = selectedCountry === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setSelectedCountry(c.key)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition cursor-pointer flex items-center gap-2 shadow-xs ${
                  isSelected 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#c5a880] hover:bg-slate-50'
                }`}
              >
                <span>{c.flag} {c.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${isSelected ? 'bg-slate-800 text-[#c5a880]' : 'bg-slate-100 text-slate-600'}`}>
                  {count} Cities
                </span>
              </button>
            );
          })}
        </div>

        {/* Territories Grid with Rich Property Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map(item => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#c5a880] transition-all duration-300 flex flex-col justify-between group"
            >
              {/* City & Property Image Header - Click opens Property Details */}
              <div 
                onClick={() => navigate(`/property/${item.sampleProperty?.id || item.propertyId || item.id}`)}
                className="relative h-64 overflow-hidden cursor-pointer"
                title={`View ${item.sampleProperty.title} Details`}
              >
                <img
                  src={item.image}
                  alt={item.sampleProperty.title || item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                
                {/* Badges on Image */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-slate-900/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/10 shadow-md">
                    {item.holdings}+ Holdings
                  </span>
                  <span className="bg-[#c5a880] text-slate-900 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase shadow-sm">
                    {item.flag} {item.country}
                  </span>
                </div>

                <span className="absolute top-4 right-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase shadow-sm">
                  {item.avgYield} Avg Yield
                </span>

                {/* City & Property Title on Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-medium text-slate-300 block truncate">
                    {item.region}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-white mt-0.5 truncate">
                    {item.name}
                  </h3>
                </div>
              </div>

              {/* City Description & Real Property Showcase */}
              <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.tag}
                  </p>

                  {/* FEATURED PROPERTY EMBEDDED IN CARD - Clickable to /property/:id */}
                  <div 
                    onClick={() => navigate(`/property/${item.sampleProperty?.id || item.propertyId || item.id}`)}
                    className="bg-[#fafaf9] hover:bg-[#f5ede2]/50 hover:border-[#c5a880] rounded-2xl p-4 border border-slate-200/90 space-y-2.5 transition-all cursor-pointer group/prop shadow-xs"
                    title={`Click to view full property specifications for ${item.sampleProperty.title}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#a18259] bg-[#f4ece1] px-2 py-0.5 rounded flex items-center gap-1">
                        <FiHome size={10} /> Featured Estate
                      </span>
                      <span className="text-xs font-bold text-slate-900 font-sans">
                        {formatPrice ? formatPrice(item.sampleProperty.price) : item.priceIndex}
                      </span>
                    </div>

                    <h4 className="text-sm font-serif font-bold text-slate-900 group-hover/prop:text-[#a18259] transition-colors truncate">
                      {item.sampleProperty.title}
                    </h4>

                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-medium border-t border-slate-200/60 pt-2">
                      <span>{item.sampleProperty.beds} Beds</span>
                      <span>•</span>
                      <span>{item.sampleProperty.baths} Baths</span>
                      <span>•</span>
                      <span>{item.sampleProperty.area.toLocaleString()} SqFt</span>
                    </div>

                    <div className="text-[11px] text-slate-600 flex items-center justify-between pt-0.5">
                      <div className="flex items-center gap-1.5 truncate">
                        <FiCheckCircle className="text-emerald-600 shrink-0" size={13} />
                        <span className="truncate">{item.sampleProperty.highlight}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-[#a18259] shrink-0 flex items-center gap-0.5 group-hover/prop:translate-x-0.5 transition-transform">
                        Details <FiArrowRight size={10} />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Links */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs gap-2">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">City Index</span>
                    <span className="text-slate-800 font-bold">{item.priceIndex}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/property/${item.sampleProperty?.id || item.propertyId || item.id}`)}
                      className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-[#a18259] text-white font-semibold text-xs transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                      title="View complete property specs and purchase details"
                    >
                      Property Specs <FiArrowRight size={12} />
                    </button>
                    <button
                      onClick={() => navigate(`/locations/${item.id}`)}
                      className="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-all flex items-center gap-1 cursor-pointer"
                      title="Explore city market insights"
                    >
                      City Node
                    </button>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Locations;
