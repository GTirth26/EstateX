import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { useWishlist } from '../contexts/WishlistContext';
import { 
  FiMapPin, FiShare2, FiHeart, 
  FiPrinter, FiDownload, FiCheck, FiInfo, FiTrendingUp, FiShield,
  FiUser, FiSend, FiX, FiCompass, FiCpu, FiLock, FiArrowRight
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [activePlan, setActivePlan] = useState(() => {
    const currentUserStr = localStorage.getItem('estatex_current_user');
    if (!currentUserStr) return 'starter';
    try {
      const u = JSON.parse(currentUserStr);
      return u?.plan || localStorage.getItem('estatex_plan') || 'starter';
    } catch (e) {
      return 'starter';
    }
  });

  useEffect(() => {
    const handlePlanUpdate = () => {
      const currentUserStr = localStorage.getItem('estatex_current_user');
      if (!currentUserStr) {
        setActivePlan('starter');
        return;
      }
      try {
        const u = JSON.parse(currentUserStr);
        setActivePlan(u?.plan || localStorage.getItem('estatex_plan') || 'starter');
      } catch (e) {
        setActivePlan('starter');
      }
    };

    handlePlanUpdate();
    window.addEventListener('storage', handlePlanUpdate);
    window.addEventListener('estatex_plan_change', handlePlanUpdate);
    return () => {
      window.removeEventListener('storage', handlePlanUpdate);
      window.removeEventListener('estatex_plan_change', handlePlanUpdate);
    };
  }, []);

  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  
  // Interactive Mortgage Calculator State
  const [downPayment, setDownPayment] = useState(0);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  // Booking Visit Modal
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Digital Twin 3D View Simulation
  const [spatialActive, setSpatialActive] = useState(false);
  const [simulationRoom, setSimulationRoom] = useState('Grand Entrance');

  // Direct Agent Inquiry Drawer
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'advisor', content: 'Greetings. Portfolio Director assigned to this verified listing is available to assist you.', time: 'Now' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Property Purchase & Locking State
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [buyerNameInput, setBuyerNameInput] = useState('');
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [isLockedState, setIsLockedState] = useState(false);

  useEffect(() => {
    if (property) {
      const lockedList = JSON.parse(localStorage.getItem('estatex_locked_properties') || '[]');
      if (property.isLocked || lockedList.includes(property._id) || property.status === 'SOLD' || property.status === 'RESERVED') {
        setIsLockedState(true);
      }
    }
  }, [property]);

  const handleConfirmPurchase = async (e) => {
    e.preventDefault();
    if (!buyerNameInput) {
      alert("Please enter buyer name.");
      return;
    }

    // 1. Lock in localStorage
    const lockedList = JSON.parse(localStorage.getItem('estatex_locked_properties') || '[]');
    if (!lockedList.includes(property._id)) {
      lockedList.push(property._id);
      localStorage.setItem('estatex_locked_properties', JSON.stringify(lockedList));
    }

    // 2. Call backend API with token if present
    try {
      const token = localStorage.getItem('estatex_token');
      await fetch(`http://localhost:5000/api/properties/${property._id}/buy`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        },
        body: JSON.stringify({ buyerName: buyerNameInput })
      });
    } catch (e) {}

    setIsLockedState(true);
    setPurchaseSuccess(true);
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('estatex_plan_change'));
  };

  useEffect(() => {
    setLoading(true);
    setNotFound(false);

    // 1. Direct match by _id or id in local catalog
    const customProps = JSON.parse(localStorage.getItem('estatex_custom_properties') || '[]');
    const allLocal = [...customProps, ...mockProperties];
    let found = allLocal.find(p => p._id === id || p.id === id);

    // 2. Fuzzy match by normalized city / slug if user passed city name
    if (!found && id) {
      const cleanId = id.toLowerCase().replace(/-/g, ' ');
      found = allLocal.find(p => {
        const c = p.city ? p.city.toLowerCase() : '';
        return c === cleanId || cleanId.includes(c) || c.includes(cleanId);
      });
    }

    if (found) {
      setProperty(found);
      setActiveImage(found.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200');
      setDownPayment(Math.round(found.price * 0.2));
      setLoading(false);
    } else {
      fetch(`http://localhost:5000/api/properties/${id}`)
        .then(res => {
          if (!res.ok) throw new Error('Not found');
          return res.json();
        })
        .then(data => {
          if (data && data._id) {
            setProperty(data);
            setActiveImage(data.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200');
            setDownPayment(Math.round(data.price * 0.2));
            setNotFound(false);
          } else {
            setNotFound(true);
          }
        })
        .catch(() => {
          setNotFound(true);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id]);

  useEffect(() => {
    if (!property) return;
    const principal = property.price - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (principal <= 0) {
      setMonthlyPayment(0);
      return;
    }

    if (monthlyRate === 0) {
      setMonthlyPayment(Math.round(principal / numberOfPayments));
      return;
    }

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    setMonthlyPayment(Math.round(emi));
  }, [property, downPayment, loanTerm, interestRate]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!visitDate || !visitTime || !visitName || !visitPhone) {
      alert("Please fill all booking fields.");
      return;
    }
    setBookingSuccess(true);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMsg = { sender: 'user', content: chatInput, time: 'Now' };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    
    setTimeout(() => {
      const agentMsg = {
        sender: 'advisor',
        content: `Analyzing vector telemetry for "${chatInput}". Lead advisor Kabir Singhania is coordinating priority access.`,
        time: 'Now'
      };
      setChatMessages(prev => [...prev, agentMsg]);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc] text-blue-600 font-sans text-xs">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-400 border-t-transparent shadow-lg text-blue-500"></div>
          <span className="tracking-widest uppercase font-semibold">Loading Property Portfolio...</span>
        </div>
      </div>
    );
  }

  if (notFound || !property) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center space-y-4 pt-32">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-2xl font-bold border border-blue-100">
          <FiInfo />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Property Not Found</h2>
        <p className="text-sm text-slate-500 max-w-md">
          The requested property reference could not be found or is no longer listed in our active catalog.
        </p>
        <Link 
          to="/properties" 
          className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition uppercase tracking-wider"
        >
          Browse Available Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 relative bg-[#f8fafc] text-slate-800">
      
      {/* ================= HEADER SECTION (Executive Luxury Card) ================= */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 font-sans">
              <FiCheck className="text-blue-600" /> Verified Exclusive Listing
            </span>
            <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 font-bold text-[10px] uppercase tracking-wider font-sans">
              {property.type}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[10px] uppercase tracking-wider font-sans">
              {property.category === 'buy' ? 'Available For Purchase' : 'Available For Lease'}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono">
            <button 
              onClick={() => toggleWishlist(property)}
              className={`px-3 py-1.5 rounded-xl border font-bold text-xs uppercase transition flex items-center gap-1.5 cursor-pointer ${
                isInWishlist(property._id) ? 'bg-rose-500/20 border-rose-500/40 text-rose-400' : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900'
              }`}
            >
              <FiHeart size={13} className={isInWishlist(property._id) ? 'fill-current' : ''} /> Wishlist
            </button>
            <button 
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs font-bold uppercase transition flex items-center gap-1.5 cursor-pointer"
            >
              <FiPrinter size={13} /> Print
            </button>
            <button 
              onClick={() => { navigator.clipboard.writeText(window.location.href); alert("Property telemetry link copied!"); }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs font-bold uppercase transition flex items-center gap-1.5 cursor-pointer"
            >
              <FiShare2 size={13} /> Share
            </button>
            <button 
              onClick={() => alert("Downloading PDF Asset Brochure...")}
              className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase transition flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              <FiDownload size={13} /> Brochure
            </button>
          </div>
        </div>

        {/* Title and Executive Valuation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-slate-200 pt-6">
          
          {/* Left: Title & Location */}
          <div className="lg:col-span-8 space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight font-display">
              {property.title}
            </h1>
            <p className="text-sm text-slate-500 font-mono flex items-center gap-2">
              <FiMapPin className="text-blue-600 shrink-0" /> {property.address}, {property.city}, {property.country}
            </p>
          </div>

          {/* Right: Price & Growth Executive Badge & Buy Button */}
          <div className="lg:col-span-4 bg-slate-100 border border-slate-200 p-5 rounded-2xl flex flex-col justify-center items-end text-right space-y-3">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Asset Valuation</span>
            <p className="text-3xl font-extrabold text-blue-600 font-mono tracking-tight">{formatPrice(property.price)}</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-[10px] font-bold">
              <FiTrendingUp size={12} /> +14.8% Projected 5Y Growth
            </div>

            {/* Buy / Acquire Property Lock Action */}
            <div className="w-full pt-2">
              {isLockedState ? (
                <div className="w-full py-2.5 bg-amber-500 text-slate-950 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-md font-mono">
                  <FiLock size={15} /> 🔒 PROPERTY LOCKED & ACQUIRED
                </div>
              ) : (
                <button 
                  onClick={() => setBuyModalOpen(true)}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer shadow-md transition flex items-center justify-center gap-2 font-mono"
                >
                  <FiCheck size={16} /> Buy / Acquire Property
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Key Specs Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200 pt-6 text-center font-mono">
          <div className="p-3 bg-slate-100 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-500 uppercase block">Bedrooms</span>
            <span className="text-base font-bold text-slate-900">{property.bedrooms} Beds</span>
          </div>
          <div className="p-3 bg-slate-100 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-500 uppercase block">Bathrooms</span>
            <span className="text-base font-bold text-slate-900">{property.bathrooms} Baths</span>
          </div>
          <div className="p-3 bg-slate-100 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-500 uppercase block">Total Area</span>
            <span className="text-base font-bold text-slate-900">{property.area?.toLocaleString()} sqft</span>
          </div>
          <div className="p-3 bg-slate-100 rounded-xl border border-slate-200">
            <span className="text-[10px] text-slate-500 uppercase block">Asset Type</span>
            <span className="text-base font-bold text-blue-600">{property.type}</span>
          </div>
        </div>

        {/* Verified Dates & Authentic Ownership */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 pt-6 text-center font-mono">
          {/* 1. Villa Opening Date */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1 shadow-xs">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
              <i className="fa-regular fa-calendar-check text-blue-600"></i> Opening Date
            </span>
            <span className="text-lg font-black text-slate-900">{property.openingDate || 'Not specified'}</span>
            <span className="text-[9px] text-emerald-600 font-bold uppercase">● Catalog Verified</span>
          </div>

          {/* 2. Premium Closing Date */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1 shadow-xs">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
              <i className="fa-regular fa-clock text-amber-500"></i> Closing Date
            </span>
            <span className="text-lg font-black text-slate-800">{property.closingDate || 'Not available'}</span>
            <span className="text-[9px] text-slate-500 font-bold uppercase">
              {property.closingDate ? '⏳ Allocation Window Active' : '● Open Market Listing'}
            </span>
          </div>

          {/* 3. Ownership / Acquisition Status */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col items-center justify-center space-y-1 shadow-xs">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1.5">
              <i className="fa-solid fa-user-shield text-purple-600"></i> Ownership Status
            </span>
            {property.status === 'SOLD' ? (
              <div className="space-y-0.5">
                <span className="text-sm font-black text-rose-700 truncate block max-w-full px-2" title={property.buyerName || 'Private Acquisition'}>
                  {property.isPublicSale && property.buyerName ? property.buyerName : 'Private Acquisition'}
                </span>
                <span className="text-[9px] text-rose-600 font-bold uppercase block">
                  ACQUISITION: COMPLETED • REF #{property._id?.slice(-4) || '1042'}
                </span>
              </div>
            ) : property.status === 'RESERVED' ? (
              <div className="space-y-0.5">
                <span className="text-sm font-black text-amber-700 truncate block max-w-full px-2">
                  Reserved by Client
                </span>
                <span className="text-[9px] text-amber-600 font-bold uppercase block">
                  UNDER CONTRACT • REF #{property._id?.slice(-4) || '1042'}
                </span>
              </div>
            ) : (
              <div className="space-y-0.5">
                <span className="text-sm font-black text-emerald-700 truncate block max-w-full px-2">
                  Available for Purchase
                </span>
                <span className="text-[9px] text-emerald-600 font-bold uppercase block">
                  OPEN TO OFFERS • REF #{property._id?.slice(-4) || '1042'}
                </span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ================= GALLERY & YIELD ANALYTICS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Gallery */}
        <div className="lg:col-span-8 space-y-4">
          <div className="aspect-[16/9] rounded-3xl overflow-hidden border border-slate-200 relative shadow-2xl group">
            <img src={activeImage} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-transparent to-transparent opacity-80" />
            
            <div className="absolute bottom-6 right-6">
              <button
                onClick={() => setSpatialActive(true)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 text-xs font-bold uppercase tracking-widest shadow-2xl flex items-center gap-2 cursor-pointer transition"
              >
                <FiCompass className="animate-spin" /> Initiate 3D Digital Twin
              </button>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {(property.images || []).map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`shrink-0 h-16 w-24 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  activeImage === img ? 'border-blue-400 scale-105 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Investment Analytics */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-3">
              <FiTrendingUp className="text-blue-600" /> Yield Telemetry & Scores
            </h3>

            <div className="space-y-4 font-mono text-xs">
              {[
                { label: "Compound Growth (5Y CAGR)", val: "+14.8%", color: "text-blue-600" },
                { label: "Walkability Index", val: "92/100", color: "text-slate-900" },
                { label: "Neighborhood Security", val: "Grade A+", color: "text-emerald-400" },
                { label: "Energy Efficiency", val: "9.4/10", color: "text-purple-400" }
              ].map((score, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <span className="text-slate-500">{score.label}</span>
                  <span className={`font-bold ${score.color}`}>{score.val}</span>
                </div>
              ))}
            </div>
            
            <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 text-[11px] text-slate-600 leading-relaxed font-mono flex items-start gap-2.5">
              <FiInfo className="text-blue-600 shrink-0 mt-0.5" />
              <span>Investment metrics are calculated in real-time from municipal land registry logs.</span>
            </div>
          </div>

          {/* Lead Agent Contact */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">Listing Representative</h3>
            <div className="flex items-center gap-4">
              <img src={property.agent?.avatar || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150'} alt="" className="h-12 w-12 rounded-full object-cover border-2 border-blue-400" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">{property.agent?.name || 'Kabir Singhania'}</h4>
                <p className="text-[10px] text-blue-600 font-mono uppercase">{property.agent?.agencyName || 'Singhania Luxury Estates'}</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(true)}
              className="w-full py-2.5 rounded-xl border border-blue-400/40 hover:bg-blue-400/10 text-blue-600 font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Direct Agent Consultation
            </button>
          </div>
        </div>
      </div>

      {/* ================= BIOGRAPHY & MORTGAGE CALCULATOR ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-8 space-y-8">
          {/* Biography */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-4">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">Asset Biography</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">{property.description}</p>
          </div>

          {/* Mortgage EMI Calculator */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-3">Quantum Mortgage Advisory</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase">
                  <span>Down Payment</span>
                  <span className="text-blue-600 font-bold">{formatPrice(downPayment)}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max={property.price}
                  step="1000000"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-blue-500 bg-slate-100 h-1.5 rounded cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase">
                  <span>Loan Tenure</span>
                  <span className="text-blue-600 font-bold">{loanTerm} Years</span>
                </div>
                <select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-900"
                >
                  <option value={15}>15 Years</option>
                  <option value={20}>20 Years</option>
                  <option value={25}>25 Years</option>
                  <option value={30}>30 Years</option>
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-mono text-slate-500 uppercase">
                  <span>Interest Rate</span>
                  <span className="text-blue-600 font-bold">{interestRate}%</span>
                </div>
                <input
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl p-2 text-xs text-slate-900"
                />
              </div>

            </div>

            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block">Estimated Monthly Outlay</span>
                <span className="text-2xl font-extrabold text-blue-600 font-mono">{formatPrice(monthlyPayment)} /mo</span>
              </div>
              <button
                onClick={() => navigate('/mortgage')}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-white/20 text-xs font-bold font-mono uppercase transition"
              >
                Detailed Schedule →
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar: Booking Visit Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block">Exclusive Site Access</span>
              <h3 className="text-sm font-bold text-slate-900 uppercase">Book Private Inspection</h3>
            </div>

            {bookingSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono text-center space-y-2">
                <FiCheck className="mx-auto text-2xl" />
                <p className="font-bold">Inspection Request Authenticated!</p>
                <p className="text-[10px] text-slate-500">Advisory team will confirm credentials via phone.</p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-3 font-mono">
                <div>
                  <label className="text-[10px] text-slate-500 uppercase block mb-1">Target Date</label>
                  <input
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 uppercase focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono block mb-1">Preferred Time</label>
                  <input
                    type="time"
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono block mb-1">Visitor Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-500 uppercase font-mono block mb-1">Contact Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 234 567 890"
                    value={visitPhone}
                    onChange={(e) => setVisitPhone(e.target.value)}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-400"
                  />
                </div>
                <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg">
                  Confirm Site Entrance
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ================= 3D DIGITAL TWIN MODAL ================= */}
      <AnimatePresence>
        {spatialActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="w-full max-w-4xl p-6 bg-[#f8fafc] border border-blue-400/40 rounded-3xl space-y-6 shadow-2xl">
              <div className="flex justify-between items-center border-b border-slate-200 pb-4">
                <div>
                  <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest">Digital Twin Spatial Telemetry</span>
                  <h3 className="text-sm font-bold text-slate-900 uppercase mt-0.5">3D Interactive Panoramic Tour</h3>
                </div>
                <button onClick={() => setSpatialActive(false)} className="text-slate-500 hover:text-slate-900 cursor-pointer p-1">
                  <FiX size={18} />
                </button>
              </div>

              <div className="aspect-[16/9] rounded-2xl border border-slate-200 bg-black relative overflow-hidden flex items-center justify-center">
                <img src={activeImage} alt="" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-blue-500/10 pointer-events-none" />
                <div className="absolute top-4 left-4 p-3 rounded-xl bg-black/80 border border-slate-200 text-[10px] font-mono text-blue-600">
                  Room Node: {simulationRoom}
                </div>

                <p className="absolute bottom-6 text-xs font-mono uppercase tracking-widest text-slate-900 bg-black/70 px-4 py-2 rounded-full border border-slate-200">
                  [Simulated 3D Spatial Environment: {simulationRoom}]
                </p>
              </div>

              <div className="flex gap-3 overflow-x-auto">
                {['Grand Entrance', 'Infinity Pool Deck', 'Grand Observatory', 'Master Suite'].map(room => (
                  <button
                    key={room}
                    onClick={() => setSimulationRoom(room)}
                    className={`px-4 py-2 rounded-xl text-[10px] uppercase tracking-wider font-bold transition border cursor-pointer ${
                      simulationRoom === room
                        ? 'bg-blue-600 border-blue-400 text-slate-900'
                        : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    {room}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= DIRECT AGENT CHAT DRAWER ================= */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] z-50 bg-slate-50 border-l border-slate-200 shadow-2xl flex flex-col justify-between"
          >
            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <FiUser className="text-blue-600 animate-pulse" size={20} />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase">Direct Advisor Node</h4>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Agent Kabir Singhania</span>
                </div>
              </div>
              <button onClick={() => setChatOpen(false)} className="text-slate-500 hover:text-slate-900 cursor-pointer">
                <FiX size={18} />
              </button>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              <div className="p-3.5 rounded-2xl bg-slate-100 border border-slate-200 text-[11px] text-slate-600 leading-relaxed font-mono">
                Pipeline active. Direct link established with Kabir Singhania (Singhania Luxury Estates).
              </div>
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-slate-900'
                        : 'bg-slate-100 border border-slate-200 text-slate-600 font-mono'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 bg-slate-50 flex gap-2">
              <input
                type="text"
                placeholder="Log message..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-400"
              />
              <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-slate-900 p-2.5 rounded-xl flex items-center justify-center cursor-pointer">
                <FiSend size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= ACQUIRE / BUY PROPERTY MODAL ================= */}
      {buyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 font-mono">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 relative">
            <button 
              onClick={() => setBuyModalOpen(false)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <FiX size={20} />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] text-blue-600 uppercase font-bold tracking-widest block">Sovereign Property Acquisition</span>
              <h3 className="text-xl font-extrabold uppercase font-display text-slate-900">Confirm Purchase & Lock Asset</h3>
              <p className="text-xs text-slate-500 font-sans">
                Asset: <strong className="text-slate-900">{property.title}</strong> ({formatPrice(property.price)})
              </p>
            </div>

            {purchaseSuccess ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 font-sans">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto text-2xl shadow-md">
                  <FiCheck />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-900 uppercase">Property Purchased & Locked!</h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Congratulations! This property has been acquired by <strong>{buyerNameInput}</strong> and is now <strong>🔒 LOCKED</strong> across the platform.
                  </p>
                </div>
                <button
                  onClick={() => { setBuyModalOpen(false); navigate('/properties'); }}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md"
                >
                  Return to Properties Catalog →
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmPurchase} className="space-y-4 font-sans">
                <div>
                  <label className="text-[11px] text-slate-700 uppercase font-bold block mb-1">Purchaser Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Choudhary Chirag"
                    value={buyerNameInput}
                    onChange={(e) => setBuyerNameInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500 font-bold"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-slate-600">
                    <span>Valuation:</span>
                    <strong className="text-blue-600">{formatPrice(property.price)}</strong>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Lock Guarantee:</span>
                    <strong className="text-emerald-600">Immediate Sovereign Lock</strong>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-2 font-mono transition"
                >
                  <FiLock size={15} /> Authorize & Lock Acquisition
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
