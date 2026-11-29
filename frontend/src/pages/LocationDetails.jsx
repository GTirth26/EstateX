import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { useWishlist } from '../contexts/WishlistContext';
import { FiMapPin, FiTrendingUp, FiHome, FiCheckCircle, FiArrowLeft, FiHeart, FiCpu, FiSearch, FiSliders } from 'react-icons/fi';

export const LocationDetails = () => {
  const { city } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const formattedCityName = city ? city.charAt(0).toUpperCase() + city.slice(1).toLowerCase() : 'Monaco';

  useEffect(() => {
    document.title = `${formattedCityName} Real Estate Telemetry | EstateX AI`;
  }, [formattedCityName]);

  // City Data Dictionary
  const cityDataDict = {
    monaco: {
      name: 'Monaco',
      country: 'Monaco',
      tagline: 'Formula 1 & Superyacht Capital',
      description: 'Monte Carlo Hercules Harbor represents the world\'s most exclusive coastal real estate node. Renowned for zero income tax, formula 1 street circuits, and subterranean superyacht harbors.',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1600',
      popularTypes: ['Penthouses', 'Superyacht Waterfront Mansions', 'Formula 1 Terrace Duplexes'],
      insights: {
        avgPriceSqFt: '₹1,20,000/sqft',
        cagrGrowth: '+14.8%',
        rentalYield: '4.2% Net',
        investmentRating: 'Tier 1 Sovereign',
        familySuitability: 'High (24/7 Security Patrols)'
      },
      popularAreas: [
        { name: 'Monte Carlo Harbor', desc: 'Frontline superyacht berths with Formula 1 track views.', startPrice: 1500000000 },
        { name: 'Larvotto Beach Front', desc: 'Direct Mediterranean beach access penthouses.', startPrice: 1200000000 },
        { name: 'Fontvieille Marine Node', desc: 'Helipad proximity sky residences with private moorings.', startPrice: 850000000 }
      ]
    },
    'new york': {
      name: 'New York',
      country: 'United States',
      tagline: 'Manhattan Sky High Penthouses',
      description: 'Perched 1,400 feet above Central Park, Billionaires\' Row features the tallest residential sky mansions on Earth. Global capital refuge with unprecedented architectural engineering.',
      image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1600',
      popularTypes: ['Central Park Penthouses', 'Tribeca Historic Lofts', 'Upper East Side Townhomes'],
      insights: {
        avgPriceSqFt: '₹95,000/sqft',
        cagrGrowth: '+11.2%',
        rentalYield: '5.1% Net',
        investmentRating: 'Global Capital Anchor',
        familySuitability: 'High (Private Schools & Museums)'
      },
      popularAreas: [
        { name: 'Billionaires\' Row (57th St)', desc: 'Ultra-tall supertalls overlooking Central Park South.', startPrice: 2500000000 },
        { name: 'Tribeca Tech Corridor', desc: 'Cobblestone loft sanctuaries preferred by tech founders.', startPrice: 950000000 },
        { name: 'Hudson Yards West', desc: 'High-rise sky gardens with private vessel moorings.', startPrice: 750000000 }
      ]
    },
    london: {
      name: 'London',
      country: 'United Kingdom',
      tagline: 'Knightsbridge & Mayfair Estates',
      description: 'Historic sovereign capital featuring Victorian architectural heritage, private garden square access, and direct proximity to Hyde Park and the Serpentine.',
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1600',
      popularTypes: ['Mayfair Townhomes', 'Knightsbridge Penthouse Duplexes', 'Belgravia Estates'],
      insights: {
        avgPriceSqFt: '₹90,000/sqft',
        cagrGrowth: '+10.5%',
        rentalYield: '4.8% Net',
        investmentRating: 'Institutional Sovereign',
        familySuitability: 'High (Historic Colleges & Parks)'
      },
      popularAreas: [
        { name: 'Knightsbridge Square', desc: 'Steps from Harrods and Hyde Park South.', startPrice: 1800000000 },
        { name: 'Mayfair Heritage District', desc: 'Restored Georgian mansions with private subterranean pools.', startPrice: 2100000000 },
        { name: 'Kensington Palace Gardens', desc: 'Embassies row private security estate compounds.', startPrice: 3200000000 }
      ]
    },
    dubai: {
      name: 'Dubai',
      country: 'United Arab Emirates',
      tagline: 'Downtown & Palm Jumeirah Sky Villas',
      description: 'Tax-free international financial capital featuring climate-controlled outdoor terraces, private plunge pools, and zero capital gains taxes on international capital.',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600',
      popularTypes: ['Palm Jumeirah Water Mansions', 'Downtown Sky Penthouses', 'Emirates Hills Estates'],
      insights: {
        avgPriceSqFt: '₹80,000/sqft',
        cagrGrowth: '+15.8%',
        rentalYield: '7.2% Net',
        investmentRating: 'Tax-Free Surge Node',
        familySuitability: 'High (Gated Communities & International Schools)'
      },
      popularAreas: [
        { name: 'Palm Jumeirah Fronds', desc: 'Private beach access frond villas with mega-yacht docks.', startPrice: 1600000000 },
        { name: 'Downtown Burj District', desc: 'Direct views of Burj Khalifa with private concierge elevators.', startPrice: 850000000 },
        { name: 'Dubai Hills Estate', desc: 'Championship golf course fairway luxury mansions.', startPrice: 920000000 }
      ]
    },
    mumbai: {
      name: 'Mumbai',
      country: 'India',
      tagline: 'Marine Drive & Worli Sea Front',
      description: 'Arabian Sea frontage sea-facing sky villas and heritage Art Deco mansions in India\'s financial capital. Home to major corporate headquarters and ultra-high-net-worth families.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600',
      popularTypes: ['Sea Facing Sky Mansions', 'Art Deco Heritage Flats', 'Worli High-Rise Duplexes'],
      insights: {
        avgPriceSqFt: '₹65,000/sqft',
        cagrGrowth: '+13.4%',
        rentalYield: '3.8% Net',
        investmentRating: 'High Appreciation Growth',
        familySuitability: 'High (Coastal Promenade & Clubs)'
      },
      popularAreas: [
        { name: 'Marine Drive Queen\'s Necklace', desc: 'Uninterrupted Arabian Sea view heritage properties.', startPrice: 800000000 },
        { name: 'Worli Sea Link Corridor', desc: 'High-rise ultra-luxury towers with helipads.', startPrice: 650000000 },
        { name: 'Bandra Bandstand Front', desc: 'Celebrity seafront mansions with private elevated decks.', startPrice: 750000000 }
      ]
    },
    ahmedabad: {
      name: 'Ahmedabad',
      country: 'India',
      tagline: 'GIFT City International Tech Corridor',
      description: 'India\'s premier smart city financial tech zone (Gujarat International Finance Tec-City). Features integrated district cooling, automated pneumatic waste collection, and zero-emission solar grids.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600',
      popularTypes: ['Smart City Tech Towers', 'SG Highway Villa Estates', 'GIFT City High-Rises'],
      insights: {
        avgPriceSqFt: '₹45,000/sqft',
        cagrGrowth: '+16.2%',
        rentalYield: '6.4% Net',
        investmentRating: 'Top Smart City Node',
        familySuitability: 'High (Zero Emission Parks & Metro Access)'
      },
      popularAreas: [
        { name: 'GIFT City Financial Zone', desc: 'International financial services tech hub sky apartments.', startPrice: 250000000 },
        { name: 'SG Highway Corridor', desc: 'Spacious gated villa compounds near commercial nodes.', startPrice: 180000000 },
        { name: 'Bodakdev Luxury Sector', desc: 'Established high-end residential neighborhood with top amenities.', startPrice: 150000000 }
      ]
    }
  };

  // Resolve current city info
  const cityKey = (city || 'monaco').toLowerCase();
  const currentCityData = cityDataDict[cityKey] || {
    name: formattedCityName,
    country: 'International Territory',
    tagline: 'Global Real Estate Node',
    description: `Explore verified luxury holdings, spatial telemetry, and predictive growth forecasts in ${formattedCityName}.`,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600',
    popularTypes: ['Penthouses', 'Luxury Villas', 'Apartments'],
    insights: {
      avgPriceSqFt: '₹55,000/sqft',
      cagrGrowth: '+12.5%',
      rentalYield: '5.0% Net',
      investmentRating: 'Verified Active Node',
      familySuitability: 'High'
    },
    popularAreas: [
      { name: `${formattedCityName} Central Node`, desc: 'Prime downtown residential district.', startPrice: 350000000 },
      { name: `${formattedCityName} Coastal West`, desc: 'Scenic waterfront luxury residences.', startPrice: 450000000 },
      { name: `${formattedCityName} North Sector`, desc: 'Gated villa estate developments.', startPrice: 280000000 }
    ]
  };

  // Filter properties matching this city safely
  const cityProperties = mockProperties.filter(p => {
    if (!p.city) return false;
    const pCity = p.city.toLowerCase();
    return pCity === cityKey || pCity.includes(cityKey) || cityKey.includes(pCity);
  });

  // Unique properties deduplication
  const uniqueCityProps = cityProperties.filter(
    (property, index, self) => index === self.findIndex(p => p._id === property._id)
  );

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800">
      
      {/* BREADCRUMB NAV */}
      <div className="pt-24 px-6 max-w-6xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <span>/</span>
        <Link to="/locations" className="hover:text-blue-600">Locations</Link>
        <span>/</span>
        <span className="text-blue-600 font-bold uppercase">{currentCityData.name}</span>
      </div>

      {/* CITY HERO */}
      <section className="relative py-16 px-6 max-w-6xl mx-auto space-y-6">
        <div className="relative h-96 rounded-3xl overflow-hidden border border-slate-200 shadow-2xl flex flex-col justify-end p-8">
          <img src={currentCityData.image} alt={currentCityData.name} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/60 to-transparent" />
          
          <div className="relative z-10 space-y-3 max-w-3xl">
            <button 
              onClick={() => navigate('/locations')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-200 border border-slate-200 text-xs font-mono font-bold uppercase backdrop-blur-md hover:bg-white/20 transition inline-flex items-center gap-1.5 cursor-pointer mb-2"
            >
              <FiArrowLeft size={14} /> Back to Locations Index
            </button>

            <span className="px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
              {currentCityData.tagline}
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold uppercase font-display">{currentCityData.name}, {currentCityData.country}</h1>
            <p className="text-xs sm:text-sm text-slate-600 font-mono leading-relaxed line-clamp-2">{currentCityData.description}</p>
            
            <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs">
              <button 
                onClick={() => navigate(`/properties?query=${encodeURIComponent(currentCityData.name)}`)}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold uppercase tracking-widest shadow-lg transition cursor-pointer"
              >
                Explore {uniqueCityProps.length > 0 ? uniqueCityProps.length : ''} Available Holdings
              </button>
              <button 
                onClick={() => navigate('/ai-assistant')}
                className="px-6 py-3 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-900 font-bold uppercase tracking-widest backdrop-blur-md transition cursor-pointer flex items-center gap-1.5"
              >
                <FiCpu className="text-blue-600" /> Ask AI About {currentCityData.name}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: CITY OVERVIEW & LIFESTYLE */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <div className="p-8 rounded-3xl bg-white/90 border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6">
          <div className="border-b border-slate-200 pb-4 space-y-1">
            <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest">Territory Intelligence</span>
            <h2 className="text-2xl font-extrabold uppercase font-display text-slate-900">{currentCityData.name} Real Estate Environment</h2>
          </div>

          <p className="text-xs text-slate-600 font-mono leading-relaxed">{currentCityData.description}</p>

          <div className="space-y-3">
            <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-wider">Popular Property Types in {currentCityData.name}:</h3>
            <div className="flex gap-3 flex-wrap text-xs font-mono">
              {currentCityData.popularTypes.map((type, idx) => (
                <span key={idx} className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-blue-600 font-bold">
                  ✓ {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: REAL ESTATE SNAPSHOT / INSIGHTS */}
      <section className="py-12 px-6 max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-blue-600 font-mono font-bold text-xs uppercase tracking-widest">Market Telemetry</span>
          <h2 className="text-2xl font-extrabold uppercase font-display">Real Estate Snapshot: {currentCityData.name}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 font-mono text-xs">
          <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1">
            <span className="text-slate-500 text-[10px] uppercase">Avg Price / SqFt</span>
            <p className="text-lg font-bold text-blue-600">{currentCityData.insights.avgPriceSqFt}</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1">
            <span className="text-slate-500 text-[10px] uppercase">5Y Projected CAGR</span>
            <p className="text-lg font-bold text-emerald-400">{currentCityData.insights.cagrGrowth}</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1">
            <span className="text-slate-500 text-[10px] uppercase">Estimated Rental Yield</span>
            <p className="text-lg font-bold text-purple-400">{currentCityData.insights.rentalYield}</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1">
            <span className="text-slate-500 text-[10px] uppercase">Investment Rating</span>
            <p className="text-sm font-bold text-slate-900 truncate">{currentCityData.insights.investmentRating}</p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-1">
            <span className="text-slate-500 text-[10px] uppercase">Family Suitability</span>
            <p className="text-sm font-bold text-emerald-400">{currentCityData.insights.familySuitability}</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED CITY PROPERTIES */}
      <section className="py-12 px-6 max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-end border-b border-slate-200 pb-4">
          <div>
            <span className="text-[10px] font-mono text-blue-600 uppercase font-bold tracking-widest block">Indexed Assets</span>
            <h2 className="text-2xl font-extrabold uppercase font-display text-slate-900">Featured Properties in {currentCityData.name}</h2>
          </div>
          <span className="text-xs font-mono text-slate-500">{uniqueCityProps.length} Available Holdings</span>
        </div>

        {uniqueCityProps.length === 0 ? (
          <div className="p-12 rounded-3xl bg-white/90 border border-slate-200 text-center space-y-4 font-mono">
            <FiHome className="h-12 w-12 text-blue-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 uppercase font-display">No direct listings indexed for {currentCityData.name} yet</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Our AI telemetry engine is actively acquiring off-market municipal registry deeds in this territory.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button onClick={() => navigate('/properties')} className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest cursor-pointer">
                Browse All Global Properties
              </button>
              <button onClick={() => navigate('/locations')} className="px-5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 font-bold text-xs uppercase tracking-widest cursor-pointer">
                Explore Other Locations
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {uniqueCityProps.map(prop => (
              <div key={prop._id} className="p-4 rounded-3xl bg-white/90 border border-slate-200 hover:border-blue-400/40 transition space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                  <img src={prop.images?.[0]} alt={prop.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-blue-600 text-slate-900 font-mono text-[9px] font-bold uppercase">
                    {prop.category === 'buy' ? 'For Sale' : 'For Rent'}
                  </span>
                  <button 
                    onClick={() => toggleWishlist(prop)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition cursor-pointer ${
                      isInWishlist(prop._id) ? 'bg-rose-500 text-slate-900' : 'bg-black/40 text-slate-900 hover:text-rose-400'
                    }`}
                  >
                    <FiHeart size={14} />
                  </button>
                </div>

                <div className="space-y-2 font-mono">
                  <h3 className="text-sm font-bold text-slate-900 uppercase truncate">{prop.title}</h3>
                  <p className="text-[10px] text-slate-500"><FiMapPin className="inline text-blue-600 mr-1" /> {prop.city}, {prop.country}</p>
                  <p className="text-base font-bold text-blue-600">{formatPrice(prop.price)}</p>

                  <div className="flex justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-600">
                    <span>{prop.bedrooms} Beds</span>
                    <span>{prop.bathrooms} Baths</span>
                    <span>{prop.area?.toLocaleString()} sqft</span>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button 
                      onClick={() => navigate(`/property/${prop._id}`)}
                      className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-[10px] uppercase tracking-widest transition cursor-pointer"
                    >
                      View Property
                    </button>
                    <button 
                      onClick={() => navigate('/compare')}
                      className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-900 font-bold text-[10px] uppercase cursor-pointer"
                    >
                      Compare
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SECTION 4: POPULAR AREAS */}
      <section className="py-12 px-6 max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-blue-600 font-mono font-bold text-xs uppercase tracking-widest">Neighborhoods</span>
          <h2 className="text-2xl font-extrabold uppercase font-display">Popular Areas in {currentCityData.name}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
          {currentCityData.popularAreas.map((area, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase font-display">{area.name}</h3>
              <p className="text-[11px] text-slate-600 leading-relaxed">{area.desc}</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-[10px]">
                <span className="text-slate-500">Starting Price:</span>
                <span className="font-bold text-blue-600">{formatPrice(area.startPrice)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: AI CITY ASSISTANT */}
      <section className="py-12 px-6 max-w-4xl mx-auto">
        <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-900/40 via-[#101d30] to-purple-900/40 border border-blue-400/30 text-center space-y-6 shadow-2xl">
          <div className="space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1">
              <FiCpu /> Context Aware Assistant
            </span>
            <h2 className="text-2xl font-extrabold uppercase font-display text-slate-900">Ask EstateX AI About {currentCityData.name}</h2>
            <p className="text-xs text-slate-600 font-mono max-w-lg mx-auto">
              Get instant answers on school quality, walkability ratings, tax incentives, and investment yields for {currentCityData.name}.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 text-xs font-mono">
            <button 
              onClick={() => navigate('/ai-assistant')}
              className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-gray-200 cursor-pointer"
            >
              "Which areas are best for families in {currentCityData.name}?"
            </button>
            <button 
              onClick={() => navigate('/ai-assistant')}
              className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-gray-200 cursor-pointer"
            >
              "What is the 5-year CAGR forecast for {currentCityData.name}?"
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 6: CITY PROPERTY SEARCH CTA */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold uppercase font-display">Find Properties in {currentCityData.name}</h2>
          <p className="text-xs text-slate-500 font-mono">Filter catalog holdings specifically in {currentCityData.name}.</p>
        </div>

        <div className="flex justify-center gap-4 text-xs font-mono">
          <button 
            onClick={() => navigate(`/properties?query=${encodeURIComponent(currentCityData.name)}&category=buy`)}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold uppercase tracking-widest shadow-lg cursor-pointer"
          >
            Buy Holdings in {currentCityData.name}
          </button>
          <button 
            onClick={() => navigate(`/properties?query=${encodeURIComponent(currentCityData.name)}&category=rent`)}
            className="px-6 py-3 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-900 font-bold uppercase tracking-widest cursor-pointer"
          >
            Rent Holdings in {currentCityData.name}
          </button>
        </div>
      </section>

    </div>
  );
};
