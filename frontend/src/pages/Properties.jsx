import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { useWishlist } from '../contexts/WishlistContext';
import { FiHeart, FiLayers, FiX, FiCheck, FiFilter, FiTrendingUp } from 'react-icons/fi';

export const Properties = () => {
  const [searchParams] = useSearchParams();
  const getStoredProperties = () => {
    try {
      const customProps = JSON.parse(localStorage.getItem('estatex_custom_properties') || '[]');
      return [...customProps, ...mockProperties];
    } catch (e) {
      return mockProperties;
    }
  };
  const [properties, setProperties] = useState(getStoredProperties);
  const [filteredProperties, setFilteredProperties] = useState(getStoredProperties);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const { formatPrice } = useCurrency();
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();

  // Active filters states
  const [query, setQuery] = useState(searchParams.get('query') || '');
  const [type, setType] = useState(searchParams.get('type') || 'all');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [beds, setBeds] = useState(searchParams.get('beds') || 'all');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : 5000000000);
  const [sortBy, setSortBy] = useState('featured');

  // Compare List
  const [compareList, setCompareList] = useState([]);

  const [activePlan, setActivePlan] = useState(() => localStorage.getItem('estatex_plan') || 'starter');

  // Sync state with URL search params whenever URL changes
  useEffect(() => {
    setQuery(searchParams.get('query') || '');
    if (searchParams.get('type')) setType(searchParams.get('type'));
    if (searchParams.get('category')) setCategory(searchParams.get('category'));
    if (searchParams.get('beds')) setBeds(searchParams.get('beds'));
    if (searchParams.get('maxPrice')) setMaxPrice(Number(searchParams.get('maxPrice')));
  }, [searchParams]);

  useEffect(() => {
    const handlePlanUpdate = () => {
      setActivePlan(localStorage.getItem('estatex_plan') || 'starter');
    };
    window.addEventListener('storage', handlePlanUpdate);
    window.addEventListener('estatex_plan_change', handlePlanUpdate);
    return () => {
      window.removeEventListener('storage', handlePlanUpdate);
      window.removeEventListener('estatex_plan_change', handlePlanUpdate);
    };
  }, []);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      const customProps = JSON.parse(localStorage.getItem('estatex_custom_properties') || '[]');
      try {
        const response = await fetch('http://localhost:5000/api/properties');
        if (!response.ok) throw new Error('API offline');
        const data = await response.json();
        const customIds = new Set(customProps.map(c => c._id));
        const nonDuplicateApi = data.filter(d => !customIds.has(d._id));
        setProperties([...customProps, ...nonDuplicateApi]);
      } catch (err) {
        setProperties([...customProps, ...mockProperties]);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
    window.addEventListener('estatex_properties_updated', fetchListings);
    return () => window.removeEventListener('estatex_properties_updated', fetchListings);
  }, []);

  useEffect(() => {
    let result = [...properties];

    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }
    if (type !== 'all') {
      result = result.filter(p => p.type === type);
    }
    if (beds !== 'all') {
      const minBeds = parseInt(beds, 10);
      if (!isNaN(minBeds)) {
        result = result.filter(p => (p.bedrooms || 0) >= minBeds);
      }
    }
    if (query) {
      const q = query.toLowerCase().trim();
      const cleanTokens = q.replace(/[(),]/g, ' ').split(/\s+/).filter(t => t.length > 2 && t !== 'the' && t !== 'and');

      result = result.filter(p => {
        const fullSearchable = `${p.title} ${p.description || ''} ${p.city} ${p.country || ''} ${p.address || ''} ${p.type || ''}`.toLowerCase();
        
        // 1. Direct full substring match
        if (fullSearchable.includes(q)) return true;

        // 2. Word-boundary token match for composite city names (e.g. "Ahmedabad", "GIFT", "Tokyo", "Delhi")
        if (cleanTokens.length > 0) {
          return cleanTokens.some(token => {
            const regex = new RegExp('\\b' + token + '\\b', 'i');
            return regex.test(fullSearchable);
          });
        }

        return false;
      });
    }

    if (maxPrice && maxPrice > 0) {
      result = result.filter(p => p.price <= maxPrice);
    }

    if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'area-desc') {
      result.sort((a, b) => (b.area || 0) - (a.area || 0));
    }

    setFilteredProperties(result);
  }, [properties, category, type, query, beds, maxPrice, sortBy]);

  const handleCompareToggle = (property) => {
    setCompareList(prev => {
      const exists = prev.find(p => p._id === property._id);
      if (exists) {
        return prev.filter(p => p._id !== property._id);
      }
      if (prev.length >= 3) {
        alert("Maximum comparison limit is 3 properties.");
        return prev;
      }
      return [...prev, property];
    });
  };

  return (
    <div className="properties-wrapper max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 bg-[#f8fafc] text-slate-800">
      
      {/* Page Title Header */}
      <div className="text-center space-y-2">
        <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
          Property Catalog
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 uppercase font-display">
          Luxury Properties & Estates
        </h1>
        <p className="text-xs text-slate-500 font-mono">
          Explore verified luxury estates, sky penthouses, and residential investments across prime global locations.
        </p>
      </div>

      {/* Filter Control Bar */}
      <div className="p-6 rounded-3xl bg-white/90 border border-slate-200 backdrop-blur-xl shadow-2xl space-y-4 text-slate-900">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 items-end">
          
          <div className="lg:col-span-2">
            <label className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Search Keywords</label>
            <input 
              type="text" 
              placeholder="Search by city, title, country..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400 font-mono"
            />
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Asset Category</label>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400 cursor-pointer font-mono font-bold"
            >
              <option value="all">All Property Types</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Mansion">Mansion</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Bedrooms</label>
            <select 
              value={beds} 
              onChange={(e) => setBeds(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400 cursor-pointer font-mono font-bold"
            >
              <option value="all">Any Bedrooms</option>
              <option value="1">1+ Bedrooms</option>
              <option value="2">2+ Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 font-mono uppercase block mb-1">Max Budget</label>
            <select 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400 cursor-pointer font-mono font-bold"
            >
              <option value="5000000000">Any Budget</option>
              <option value="10000000">Under ₹1 Cr</option>
              <option value="50000000">Under ₹5 Cr</option>
              <option value="150000000">Under ₹15 Cr</option>
              <option value="500000000">Under ₹50 Cr</option>
              <option value="1000000000">Under ₹100 Cr</option>
            </select>
          </div>

          <div>
            <button 
              onClick={() => { setQuery(''); setType('all'); setCategory('all'); setBeds('all'); setMaxPrice(5000000000); }}
              className="w-full py-3 bg-slate-100 border border-slate-200 hover:bg-slate-200 rounded-xl text-xs font-bold uppercase transition text-slate-600 cursor-pointer font-mono"
            >
              Reset Filters
            </button>
          </div>

        </div>
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center text-xs font-mono text-slate-500 border-b border-slate-200 pb-4">
        <span>Displaying <strong className="text-slate-900 font-bold">{filteredProperties.length}</strong> Curated Holdings</span>
        <div className="flex gap-2">
          <button 
            onClick={() => setCategory('all')} 
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition cursor-pointer ${category === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:text-slate-900'}`}
          >
            All
          </button>
          <button 
            onClick={() => setCategory('buy')} 
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition cursor-pointer ${category === 'buy' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:text-slate-900'}`}
          >
            Buy
          </button>
          <button 
            onClick={() => setCategory('rent')} 
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition cursor-pointer ${category === 'rent' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:text-slate-900'}`}
          >
            Rent
          </button>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map(prop => (
          <div 
            key={prop._id} 
            className="property-card group cursor-pointer"
            onClick={() => navigate(`/property/${prop._id}`)}
          >
            <div className="property-image relative">
              <img src={prop.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'} alt={prop.title} />
              <span className="badge font-mono font-bold uppercase">{prop.category === 'buy' ? 'Buy' : 'Rent'}</span>
            </div>
            
            <div className="property-info p-6 space-y-3">
              <h3 className="text-lg font-bold uppercase truncate text-slate-900">{prop.title}</h3>
              <p className="text-xs text-slate-500 font-mono"><i className="fa-solid fa-location-dot text-blue-600 mr-1.5"></i> {prop.address}, {prop.city}</p>
              <h4 className="text-2xl font-extrabold text-blue-600 font-mono">{formatPrice(prop.price)}</h4>
              
              <div className="property-details font-mono text-xs border-t border-slate-200 pt-3">
                <span><i className="fa-solid fa-bed text-blue-600 mr-1"></i> {prop.bedrooms} Beds</span>
                <span><i className="fa-solid fa-bath text-blue-600 mr-1"></i> {prop.bathrooms} Baths</span>
                <span><i className="fa-solid fa-ruler-combined text-blue-600 mr-1"></i> {prop.area?.toLocaleString()} sqft</span>
              </div>

              {/* Verified Dates & Authentic Ownership */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 space-y-1.5 font-mono text-[11px] my-2">
                {/* Opening Date */}
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-slate-500 flex items-center gap-1 font-bold">
                    <i className="fa-regular fa-calendar-check text-blue-600"></i> Opening Date:
                  </span>
                  <span className="font-extrabold text-slate-900">{prop.openingDate || 'Not specified'}</span>
                </div>

                {/* Closing Date */}
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-slate-500 flex items-center gap-1 font-bold">
                    <i className="fa-regular fa-clock text-amber-500"></i> Closing Date:
                  </span>
                  <span className="font-extrabold text-slate-700">
                    {prop.closingDate || 'Not available'}
                  </span>
                </div>

                {/* Acquisition Status & Buyer Name */}
                <div className="flex justify-between items-center text-slate-700 pt-1 border-t border-slate-200/80">
                  <span className="text-slate-500 flex items-center gap-1 font-bold">
                    <i className="fa-solid fa-user-shield text-purple-600"></i> Acquisition:
                  </span>
                  {prop.status === 'SOLD' ? (
                    <span className="font-extrabold text-rose-600 truncate max-w-[140px]">
                      {prop.isPublicSale && prop.buyerName ? `Sold: ${prop.buyerName}` : 'Sold (Private)'}
                    </span>
                  ) : prop.status === 'RESERVED' ? (
                    <span className="font-extrabold text-amber-600">Reserved</span>
                  ) : (
                    <span className="font-extrabold text-emerald-600">Available</span>
                  )}
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-200">
                <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => toggleWishlist(prop)}
                    className={`p-2.5 rounded-xl border transition cursor-pointer ${
                      isInWishlist(prop._id)
                        ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                        : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="Toggle Wishlist"
                  >
                    <FiHeart size={14} className={isInWishlist(prop._id) ? 'fill-current' : ''} />
                  </button>
                  <button
                    onClick={() => handleCompareToggle(prop)}
                    className={`p-2.5 rounded-xl border transition cursor-pointer ${
                      compareList.some(p => p._id === prop._id)
                        ? 'bg-blue-500/20 border-blue-400/40 text-blue-600'
                        : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="Compare Asset"
                  >
                    <FiLayers size={14} />
                  </button>
                </div>

                <button 
                  onClick={(e) => { e.stopPropagation(); navigate(`/property/${prop._id}`); }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-lg font-mono"
                >
                  View Details
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Compare Floating Matrix Trigger Bar */}
      {compareList.length > 0 && (
        <div className="fixed bottom-6 left-6 right-6 max-w-4xl mx-auto z-50 p-4 bg-slate-50/95 border border-slate-200 rounded-3xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-slate-900 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <FiLayers className="text-blue-600" size={20} />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Compare Matrix ({compareList.length}/3)</h4>
              <p className="text-[10px] text-slate-500 font-mono">Select up to 3 holdings for side-by-side spec contrast.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {compareList.map(item => (
              <div key={item._id} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs">
                <span className="text-[10px] font-bold truncate max-w-[110px] uppercase text-slate-900">{item.title}</span>
                <button onClick={() => handleCompareToggle(item)} className="text-slate-500 hover:text-rose-500 cursor-pointer">
                  <FiX size={12} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => setCompareList([])} className="text-[10px] font-bold uppercase text-slate-500 hover:text-slate-900 cursor-pointer font-mono">
              Clear
            </button>
            <Link
              to="/compare"
              state={{ properties: compareList }}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 transition font-mono shadow-lg"
            >
              <FiCheck size={14} /> Open Matrix
            </Link>
          </div>
        </div>
      )}

    </div>
  );
};
