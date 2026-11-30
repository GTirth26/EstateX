import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { getAssetUrl } from '../utils/assets';
import { FiCpu, FiShield, FiTrendingUp, FiHeadphones, FiArrowRight, FiCheckCircle, FiMail, FiSend } from 'react-icons/fi';

export const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [locationInput, setLocationInput] = useState('');
  const [typeSelect, setTypeSelect] = useState('Villa');
  const [budgetSelect, setBudgetSelect] = useState('100000000');
  const [bedsSelect, setBedsSelect] = useState('3');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const navigate = useNavigate();

  const { formatPrice } = useCurrency();

  const [activePlan, setActivePlan] = useState(() => localStorage.getItem('estatex_plan') || 'starter');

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

  const [realStats, setRealStats] = useState({
    propertiesCount: 14,
    clientsCount: 3,
    agentsCount: 4,
    citiesCount: 6
  });
  const [statsLoading, setStatsLoading] = useState(true);

  // Newsletter states
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccessMsg, setNewsletterSuccessMsg] = useState('');

  useEffect(() => {
    const fetchFeaturedAndStats = async () => {
      try {
        const [propsRes, statsRes] = await Promise.all([
          fetch('http://localhost:5000/api/properties'),
          fetch('http://localhost:5000/api/properties/stats')
        ]);

        if (propsRes.ok) {
          const data = await propsRes.json();
          if (Array.isArray(data)) {
            const featured = data.filter(p => p.featured);
            setFeaturedProperties(featured.length > 0 ? featured.slice(0, 3) : data.slice(0, 3));
          }
        } else {
          setFeaturedProperties(mockProperties.filter(p => p.featured).slice(0, 3));
        }

        if (statsRes.ok) {
          const stats = await statsRes.json();
          setRealStats({
            propertiesCount: stats.propertiesCount ?? 14,
            clientsCount: stats.clientsCount ?? 3,
            agentsCount: stats.agentsCount ?? 4,
            citiesCount: stats.citiesCount ?? 6
          });
        }
      } catch (err) {
        setFeaturedProperties(mockProperties.filter(p => p.featured).slice(0, 3));
      } finally {
        setStatsLoading(false);
      }
    };
    fetchFeaturedAndStats();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (locationInput.trim()) params.append('query', locationInput.trim());
    if (typeSelect && typeSelect !== 'all') params.append('type', typeSelect);
    if (budgetSelect && budgetSelect !== 'all') params.append('maxPrice', budgetSelect);
    if (bedsSelect && bedsSelect !== 'all') params.append('beds', bedsSelect);
    navigate(`/properties?${params.toString()}`);
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/^\S+@\S+\.\S+$/.test(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }

    setNewsletterLoading(true);
    setNewsletterError('');

    try {
      const res = await fetch('http://localhost:5000/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Subscription failed. Please try again.');
      }
      setNewsletterSuccessMsg(data.message || 'Your subscription request has been recorded.');
      setNewsletterSubmitted(true);
    } catch (err) {
      setNewsletterError(err.message || 'Network error. Please try again later.');
    } finally {
      setNewsletterLoading(false);
    }
  };

  const smartCities = [
    { name: 'Monaco', tag: 'Formula 1 & Superyacht Node', count: '420+ Holdings', image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800' },
    { name: 'New York', tag: 'Billionaires Row Manhattan', count: '890+ Holdings', image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800' },
    { name: 'London', tag: 'Knightsbridge & Mayfair', count: '640+ Holdings', image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800' },
    { name: 'Dubai', tag: 'Downtown & Palm Jumeirah', count: '750+ Holdings', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800' },
    { name: 'Mumbai', tag: 'Marine Drive & Worli Sea Front', count: '520+ Holdings', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800' },
    { name: 'Ahmedabad', tag: 'GIFT City International Tech Zone', count: '380+ Holdings', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800' }
  ];

  const displayList = featuredProperties.length > 0 ? featuredProperties : mockProperties.slice(0, 3);

  return (
    <div className="w-full bg-[#f8fafc] text-slate-800">
      
      {/* ================= HERO SECTION ================= */}
      <section className="hero">
        <div className="hero-content max-w-4xl text-center">
          <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block mb-3 shadow-sm">
            Premier International Real Estate
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight uppercase font-display text-slate-900">
            Find Your Dream Home with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">EstateX</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-sans max-w-2xl mx-auto leading-relaxed mt-2">
            Discover bespoke luxury penthouses, waterfront villas, and prime architectural estates across global capitals.
          </p>

          <form onSubmit={handleSearch} className="search-card">
            <div className="search-box">
              <label><i className="fa-solid fa-location-dot"></i> Location</label>
              <input 
                type="text" 
                placeholder="Monaco, New York, Mumbai..." 
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
              />
            </div>

            <div className="search-box">
              <label><i className="fa-solid fa-house"></i> Property Type</label>
              <select value={typeSelect} onChange={(e) => setTypeSelect(e.target.value)}>
                <option value="Villa">Villa / Mansion</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Apartment">Apartment</option>
              </select>
            </div>

            <div className="search-box">
              <label><i className="fa-solid fa-dollar-sign"></i> Target Budget</label>
              <select value={budgetSelect} onChange={(e) => setBudgetSelect(e.target.value)}>
                <option value="50000000">₹5.00 Crore</option>
                <option value="100000000">₹10.00 Crore</option>
                <option value="250000000">₹25.00 Crore</option>
                <option value="500000000">₹50.00 Crore+</option>
              </select>
            </div>

            <div className="search-box">
              <label><i className="fa-solid fa-bed"></i> Bedrooms</label>
              <select value={bedsSelect} onChange={(e) => setBedsSelect(e.target.value)}>
                <option value="1">1 BHK</option>
                <option value="2">2 BHK</option>
                <option value="3">3 BHK</option>
                <option value="4">4+ BHK</option>
              </select>
            </div>

            <button type="submit" className="search-btn cursor-pointer">
              <i className="fa-solid fa-magnifying-glass"></i> Search
            </button>
          </form>

          <div className="hero-buttons flex gap-4 mt-6 justify-center">
            <button onClick={() => navigate('/properties')} className="btn-primary cursor-pointer">Browse Properties</button>
            <button onClick={() => navigate('/agents')} className="btn-secondary cursor-pointer">Meet Our Advisors</button>
          </div>
        </div>
      </section>

      

      {/* ================= REAL PLATFORM STATS COUNTERS ================= */}
      <section className="py-16 max-w-6xl mx-auto px-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-500"></span>
            </span>
            <span className="text-xs font-sans text-blue-600 font-bold uppercase tracking-wider">
              Verified Platform Records
            </span>
          </div>
          <span className="text-xs font-sans text-slate-500">
            EstateX International Holdings · Real-Time Platform Inventory
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md space-y-2 text-center group hover:border-blue-400/50 transition">
            <span className="text-xs text-blue-600 uppercase font-sans font-bold tracking-wider block">Available Properties</span>
            <h2 className="text-4xl font-extrabold text-blue-600 font-sans tracking-tight group-hover:scale-105 transition">
              {statsLoading ? '...' : `${realStats.propertiesCount}+`}
            </h2>
            <p className="text-xs font-sans text-slate-600">Active Verified Listings</p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md space-y-2 text-center group hover:border-emerald-400/50 transition">
            <span className="text-xs text-emerald-600 uppercase font-sans font-bold tracking-wider block">Registered Clients</span>
            <h2 className="text-4xl font-extrabold text-emerald-600 font-sans tracking-tight group-hover:scale-105 transition">
              {statsLoading ? '...' : `${realStats.clientsCount}+`}
            </h2>
            <p className="text-xs font-sans text-slate-600">Active Buyers & Investors</p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md space-y-2 text-center group hover:border-purple-400/50 transition">
            <span className="text-xs text-purple-600 uppercase font-sans font-bold tracking-wider block">Verified Advisors</span>
            <h2 className="text-4xl font-extrabold text-purple-600 font-sans tracking-tight group-hover:scale-105 transition">
              {statsLoading ? '...' : realStats.agentsCount}
            </h2>
            <p className="text-xs font-sans text-slate-600">Licensed Managing Partners</p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-md space-y-2 text-center group hover:border-yellow-400/50 transition">
            <span className="text-xs text-amber-500 uppercase font-sans font-bold tracking-wider block">Key Territories</span>
            <h2 className="text-4xl font-extrabold text-amber-500 font-sans tracking-tight group-hover:scale-105 transition">
              {statsLoading ? '...' : `${realStats.citiesCount}+`}
            </h2>
            <p className="text-xs font-sans text-slate-600">Global Financial Hubs</p>
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROPERTY ================= */}
      <section className="featured py-12 px-6 max-w-6xl mx-auto">
        <div className="section-title text-center space-y-2 mb-12">
          <p className="text-blue-600 font-sans font-bold text-xs uppercase tracking-widest">Handpicked Selection</p>
          <h2 className="text-3xl font-extrabold uppercase font-display text-slate-900">Featured Luxury Properties</h2>
        </div>
        
        <div className="property-grid">
          {displayList.map(prop => (
            <div key={prop._id} className="property-card">
              <div className="property-image">
                <img src={prop.images?.[0]} alt={prop.title} />
                <span className="badge font-sans font-bold uppercase text-[10px]">
                  {prop.category === 'buy' ? 'For Sale' : 'For Rent'}
                </span>
              </div>
              <div className="property-info space-y-3 p-6">
                <h3 className="text-xl font-bold uppercase truncate text-slate-900">{prop.title}</h3>
                <p className="text-xs text-slate-500 font-sans"><i className="fa-solid fa-location-dot text-blue-600 mr-1"></i> {prop.city}, {prop.country}</p>
                <h4 className="text-2xl font-extrabold text-blue-600 font-sans">{formatPrice(prop.price)}</h4>
                
                <div className="property-details font-sans text-xs border-t border-slate-200 pt-3">
                  <span><i className="fa-solid fa-bed text-blue-600 mr-1"></i> {prop.bedrooms} Beds</span>
                  <span><i className="fa-solid fa-bath text-blue-600 mr-1"></i> {prop.bathrooms} Baths</span>
                  <span><i className="fa-solid fa-ruler-combined text-blue-600 mr-1"></i> {prop.area?.toLocaleString()} sqft</span>
                </div>

                {/* 📅 Opening Date, Closing Date, Acquisition Status */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 space-y-2 font-sans text-[11px] my-2">
                  {/* Opening Date */}
                  <div className="flex justify-between items-center text-slate-700">
                    <span className="text-slate-500 flex items-center gap-1.5 font-bold">
                      <i className="fa-regular fa-calendar-check text-blue-600"></i> Opening Date:
                    </span>
                    <span className="font-extrabold text-slate-900">{prop.openingDate || 'Not specified'}</span>
                  </div>

                  {/* Closing Date (Wealth & Sovereign) */}
                  <div className="flex justify-between items-center text-slate-700">
                    <span className="text-slate-500 flex items-center gap-1.5 font-bold">
                      <i className="fa-regular fa-clock text-amber-500"></i> Closing Date:
                    </span>
                    {activePlan === 'wealth' || activePlan === 'sovereign' ? (
                      <span className="font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        {prop.closingDate || 'Not available'}
                      </span>
                    ) : (
                      <Link to="/pricing" className="text-[10px] font-bold text-amber-600 bg-amber-50/80 hover:bg-amber-100 border border-amber-200 px-2 py-0.5 rounded flex items-center gap-1 transition">
                        <i className="fa-solid fa-lock text-[9px]"></i> Wealth Plan Req.
                      </Link>
                    )}
                  </div>

                  {/* Acquisition Status (Sovereign Only) */}
                  <div className="flex justify-between items-center text-slate-700 pt-1.5 border-t border-slate-200/80">
                    <span className="text-slate-500 flex items-center gap-1.5 font-bold">
                      <i className="fa-solid fa-user-shield text-purple-600"></i> Acquisition Status:
                    </span>
                    {activePlan === 'sovereign' ? (
                      <span className="font-extrabold text-purple-700 truncate max-w-[140px]">
                        {prop.status === 'SOLD' && (prop.buyerName || prop.purchasedBy)
                          ? (prop.isPublicSale !== false ? (prop.buyerName || prop.purchasedBy) : 'Private Client')
                          : prop.status === 'RESERVED'
                          ? 'Reserved by Client'
                          : 'Available for Purchase'}
                      </span>
                    ) : (
                      <Link to="/pricing" className="text-[10px] font-bold text-purple-700 bg-purple-50/80 hover:bg-purple-100 border border-purple-200 px-2 py-0.5 rounded flex items-center gap-1 transition">
                        <i className="fa-solid fa-lock text-[9px]"></i> Sovereign Plan Req.
                      </Link>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => navigate(`/property/${prop._id}`)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-md"
                >
                  View Property Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= EXPLORE SMART CITIES ================= */}
      <section className="py-20 bg-slate-100/70/50 border-y border-slate-200 space-y-12">
        <div className="section-title text-center space-y-2">
          <p className="text-blue-600 font-mono font-bold text-xs uppercase tracking-widest">Global Locations</p>
          <h2 className="text-3xl font-extrabold uppercase font-display text-slate-900">Explore Smart Cities</h2>
        </div>
        <div className="city-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
          {smartCities.map((city, idx) => (
            <div 
              key={idx} 
              onClick={() => navigate(`/properties?query=${encodeURIComponent(city.name)}`)}
              className="group relative h-64 rounded-3xl overflow-hidden cursor-pointer border border-slate-200 shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
            >
              <img src={city.image} alt={city.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <span className="text-[10px] font-mono uppercase text-blue-600 font-bold tracking-widest block">{city.tag}</span>
                <h3 className="text-2xl font-extrabold text-slate-900 uppercase font-display">{city.name}</h3>
                <span className="text-xs font-mono text-slate-600 block">{city.count}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= BROWSE CATEGORY ================= */}
      <section className="category py-20 px-6 max-w-6xl mx-auto space-y-12">
        <div className="section-title text-center space-y-2">
          <p className="text-blue-600 font-mono font-bold text-xs uppercase tracking-widest">Browse Category</p>
          <h2 className="text-3xl font-extrabold uppercase font-display text-slate-900">Choose Your Property Type</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            onClick={() => navigate('/properties?type=Mansion')}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4 cursor-pointer group hover:border-blue-400/50 hover:-translate-y-2 transition duration-300"
          >
            <div className="h-16 w-16 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl group-hover:scale-110 transition">
              <i className="fa-solid fa-house-chimney-window"></i>
            </div>
            <h3 className="text-lg font-bold uppercase font-display text-slate-900">Villa & Mansions</h3>
            <p className="text-xs text-blue-600 font-mono font-bold">256 Verified Holdings</p>
          </div>

          <div 
            onClick={() => navigate('/properties?type=Penthouse')}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4 cursor-pointer group hover:border-blue-400/50 hover:-translate-y-2 transition duration-300"
          >
            <div className="h-16 w-16 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl group-hover:scale-110 transition">
              <i className="fa-solid fa-building-columns"></i>
            </div>
            <h3 className="text-lg font-bold uppercase font-display text-slate-900">Penthouses</h3>
            <p className="text-xs text-blue-600 font-mono font-bold">840 Verified Holdings</p>
          </div>

          <div 
            onClick={() => navigate('/properties?type=Apartment')}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4 cursor-pointer group hover:border-blue-400/50 hover:-translate-y-2 transition duration-300"
          >
            <div className="h-16 w-16 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl group-hover:scale-110 transition">
              <i className="fa-solid fa-city"></i>
            </div>
            <h3 className="text-lg font-bold uppercase font-display text-slate-900">Commercial Towers</h3>
            <p className="text-xs text-blue-600 font-mono font-bold">135 Verified Holdings</p>
          </div>

          <div 
            onClick={() => navigate('/properties?type=Apartment')}
            className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm text-center space-y-4 cursor-pointer group hover:border-blue-400/50 hover:-translate-y-2 transition duration-300"
          >
            <div className="h-16 w-16 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl group-hover:scale-110 transition">
              <i className="fa-solid fa-tree-city"></i>
            </div>
            <h3 className="text-lg font-bold uppercase font-display text-slate-900">Plots & Islands</h3>
            <p className="text-xs text-blue-600 font-mono font-bold">90 Verified Holdings</p>
          </div>
        </div>
      </section>

      {/* ================= WHY ESTATEX ================= */}
      <section className="why py-20 bg-slate-100/70/50 border-y border-slate-200 space-y-12">
        <div className="section-title text-center space-y-2">
          <p className="text-blue-600 font-mono font-bold text-xs uppercase tracking-widest">Why Choose Us</p>
          <h2 className="text-3xl font-extrabold uppercase font-display text-slate-900">Why EstateX?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 text-center group hover:border-blue-400/50 transition">
            <FiCpu className="h-12 w-12 text-blue-600 mx-auto group-hover:scale-110 transition" />
            <h3 className="text-base font-bold text-slate-900 uppercase font-display">Curated Portfolio</h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">Hand-selected luxury estates tailored to your bespoke lifestyle and design preferences.</p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 text-center group hover:border-blue-400/50 transition">
            <FiShield className="h-12 w-12 text-blue-600 mx-auto group-hover:scale-110 transition" />
            <h3 className="text-base font-bold text-slate-900 uppercase font-display">Verified Titles</h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">100% legally vetted land deeds, clean title transfers, and municipal clearances.</p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 text-center group hover:border-blue-400/50 transition">
            <FiTrendingUp className="h-12 w-12 text-blue-600 mx-auto group-hover:scale-110 transition" />
            <h3 className="text-base font-bold text-slate-900 uppercase font-display">Proven Growth</h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">High-conviction capital appreciation forecasts based on 10+ years of municipal transaction records.</p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 text-center group hover:border-blue-400/50 transition">
            <FiHeadphones className="h-12 w-12 text-blue-600 mx-auto group-hover:scale-110 transition" />
            <h3 className="text-base font-bold text-slate-900 uppercase font-display">Private Concierge</h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">Dedicated relationship managers, private chauffeur viewings, and confidential escrows.</p>
          </div>
        </div>
      </section>

      {/* ================= CLIENT EXPERIENCE & LEADERSHIP ================= */}
      <section className="testimonials py-20 px-6 max-w-6xl mx-auto space-y-12">
        <div className="section-title text-center space-y-2">
          <p className="text-blue-600 font-mono font-bold text-xs uppercase tracking-widest">Client Experience</p>
          <h2 className="text-3xl font-extrabold uppercase font-display text-slate-900">Leadership & Advisory Board</h2>
          <span className="text-xs text-slate-500 font-sans block">Direct guidance from our managing partners and global real estate investors.</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Founder 1: Gandhi Tirth */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-400/40 backdrop-blur-xl shadow-2xl space-y-6 flex flex-col justify-between transition">
            <div className="space-y-4">
              <div className="flex text-amber-500 gap-1 text-sm">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-xs text-slate-600 font-sans leading-relaxed italic">
                "EstateX was founded on transparent, white-glove client advisory. We ensure every luxury acquisition is backed by vetted municipal records and solid yields."
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
              <img 
                src={getAssetUrl('images/Tirth 2.jpg')} 
                alt="Gandhi Tirth" 
                onError={(e) => { e.target.onerror = null; e.target.src = getAssetUrl('Tirth 2.jpg'); }} 
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-400 shrink-0 shadow-lg" 
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase font-display">Gandhi Tirth</h4>
                <p className="text-[10px] text-blue-600 font-mono uppercase font-bold">Chief Executive Officer & Founder</p>
              </div>
            </div>
          </div>

          {/* Founder 2: Shaikh Zaid */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-400/40 backdrop-blur-xl shadow-2xl space-y-6 flex flex-col justify-between transition">
            <div className="space-y-4">
              <div className="flex text-amber-500 gap-1 text-sm">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-xs text-slate-600 font-sans leading-relaxed italic">
                "Our client onboarding and tailored portfolio curation are best-in-class. Finding off-market penthouses in Monaco and New York has never felt so personal."
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
              <img 
                src={getAssetUrl('images/Shaikh Zaid.jpeg')} 
                alt="Shaikh Zaid" 
                onError={(e) => { e.target.onerror = null; e.target.src = getAssetUrl('Shaikh Zaid.jpeg'); }} 
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-400 shrink-0 shadow-lg" 
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase font-display">Shaikh Zaid</h4>
                <p className="text-[10px] text-blue-600 font-mono uppercase font-bold">Principal Managing Director & Partner</p>
              </div>
            </div>
          </div>

          {/* Partner 3: Choudhary Chirag */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-blue-400/40 backdrop-blur-xl shadow-2xl space-y-6 flex flex-col justify-between transition">
            <div className="space-y-4">
              <div className="flex text-amber-500 gap-1 text-sm">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-xs text-slate-600 font-sans leading-relaxed italic">
                "Directing high-value private client acquisitions across India, Dubai and London requires uncompromising discretion, verified legal titles, and prompt closing."
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
              <img 
                src={getAssetUrl('images/chirag.png')} 
                alt="Choudhary Chirag" 
                onError={(e) => { e.target.onerror = null; e.target.src = getAssetUrl('chirag.png'); }} 
                className="w-14 h-14 rounded-full object-cover border-2 border-blue-400 shrink-0 shadow-lg" 
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase font-display">Choudhary Chirag</h4>
                <p className="text-[10px] text-blue-600 font-mono uppercase font-bold">Vice President - Global Transactions & Development</p>
              </div>
            </div>
          </div>

          {/* Investor 4 */}
          <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm hover:border-emerald-400/40 backdrop-blur-xl shadow-2xl space-y-6 flex flex-col justify-between transition">
            <div className="space-y-4">
              <div className="flex text-amber-500 gap-1 text-sm">
                <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
              </div>
              <p className="text-xs text-slate-600 font-sans leading-relaxed italic">
                "Evaluating prime commercial assets in Mumbai and waterfront estates in Dubai used to take months. The EstateX advisory team made the process straightforward and transparent."
              </p>
            </div>
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80" 
                alt="Vikramaditya Roy" 
                onError={(e) => { e.target.onerror = null; e.target.src = getAssetUrl('Shaikh Zaid.jpeg'); }} 
                className="w-14 h-14 rounded-full object-cover border-2 border-emerald-400 shrink-0 shadow-lg" 
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase font-display">Vikramaditya Roy</h4>
                <p className="text-[10px] text-emerald-600 font-mono uppercase font-bold">Managing Partner, Apex Private Equity</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= SUBSCRIBE TO PRIVATE CATALOG ================= */}
      <section className="newsletter py-20 px-6 max-w-4xl mx-auto">
        <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-6 shadow-xl relative overflow-hidden">
          <div className="space-y-2">
            <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
              Private Client Dispatch
            </span>
            <h2 className="text-3xl font-extrabold uppercase font-display text-slate-900">Subscribe to Off-Market Listings</h2>
            <p className="text-xs text-slate-600 font-sans max-w-xl mx-auto">
              Receive confidential monthly digests of off-market luxury listings and prime capital acquisitions.
            </p>
          </div>

          {newsletterSubmitted ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-sans text-xs font-bold inline-flex items-center gap-2">
              <FiCheckCircle size={16} /> {newsletterSuccessMsg || 'Your subscription request has been recorded.'}
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="space-y-3 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  required 
                  aria-label="Email address for off-market listings"
                  placeholder="Enter email address..." 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  disabled={newsletterLoading}
                  className="flex-1 bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-sans"
                />
                <button 
                  type="submit" 
                  disabled={newsletterLoading}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer shadow-md flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                >
                  <FiSend size={14} /> {newsletterLoading ? 'Saving...' : 'Subscribe'}
                </button>
              </div>
              {newsletterError && (
                <p className="text-xs text-rose-600 font-sans text-left">{newsletterError}</p>
              )}
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
