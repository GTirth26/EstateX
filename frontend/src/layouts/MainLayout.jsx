import React, { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { useWishlist } from '../contexts/WishlistContext';
import { FiGlobe, FiHeart, FiUser, FiX, FiCpu, FiPlusCircle, FiChevronDown, FiCheck, FiMenu, FiHome, FiGrid, FiMapPin, FiUsers, FiDollarSign, FiFileText, FiHelpCircle } from 'react-icons/fi';

export const MainLayout = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { currency, setCurrency, RATES } = useCurrency();
  const { wishlist, toggleWishlist } = useWishlist();
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCurrencyOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
    setCurrencyOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      
      {/* ================= PROZAVLLY NEXT-GEN GLASS CAPSULE DOCK ================= */}
      <header className="fixed top-0 left-0 w-full z-50 pt-1.5 sm:pt-3 px-1.5 xs:px-2 sm:px-4 md:px-6 pointer-events-none transition-all duration-300">
        <nav className="max-w-7xl 2xl:max-w-[1400px] mx-auto rounded-full bg-white/95 backdrop-blur-2xl border border-slate-200/90 shadow-[0_12px_35px_-8px_rgba(0,0,0,0.08)] px-2 sm:px-3 lg:px-2.5 xl:px-4 2xl:px-5 py-1.5 sm:py-2 xl:py-2.5 flex items-center justify-between gap-1 sm:gap-2 xl:gap-2.5 2xl:gap-4 pointer-events-auto">
          
          {/* Left: Brand Identity (EstateX AI) */}
          <Link to="/" className="flex items-center gap-1 sm:gap-1.5 xl:gap-2 group text-decoration-none shrink-0 min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 xl:w-9 xl:h-9 2xl:w-10 2xl:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-blue-600 via-sky-500 to-cyan-400 p-0.5 shadow-md group-hover:scale-105 transition-all duration-300 shrink-0">
              <div className="w-full h-full bg-white rounded-[10px] sm:rounded-[14px] flex items-center justify-center text-blue-600 font-extrabold text-xs sm:text-sm xl:text-sm 2xl:text-base shadow-xs">
                <i className="fa-solid fa-building"></i>
              </div>
            </div>
            <div className="flex flex-col text-left min-w-0">
              <div className="flex items-center gap-0.5 sm:gap-1">
                <span className="text-xs sm:text-sm lg:text-sm xl:text-base 2xl:text-xl font-extrabold uppercase font-display tracking-tight text-slate-900 whitespace-nowrap">
                  EstateX <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Luxury</span>
                </span>
              </div>
              <span className="hidden 2xl:block text-[7.5px] sm:text-[9px] font-sans tracking-widest text-slate-500 uppercase font-bold -mt-0.5 whitespace-nowrap truncate">
                Private Client Advisory
              </span>
            </div>
          </Link>

          {/* Center: Liquid Floating Capsule Dock with AI ADVISOR (ON A SINGLE LINE) */}
          <div className="hidden lg:flex items-center relative bg-slate-100/90 border border-slate-200/80 rounded-full p-0.5 xl:p-1 shadow-inner font-sans shrink-0 gap-0.5 xl:gap-1">
            
            {/* 1. Home */}
            <Link
              to="/"
              className={`relative z-10 px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full text-[9.5px] xl:text-[11px] 2xl:text-xs font-bold uppercase transition-all duration-300 flex items-center gap-1 xl:gap-1.5 shrink-0 whitespace-nowrap transform hover:scale-105 ${
                location.pathname === '/' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {location.pathname === '/' && (
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.4)] -z-10 animate-pulse"></span>
              )}
              <FiHome size={12} className="shrink-0" />
              <span className="whitespace-nowrap">Home</span>
            </Link>

            {/* 2. Properties */}
            <Link
              to="/properties"
              className={`relative z-10 px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full text-[9.5px] xl:text-[11px] 2xl:text-xs font-bold uppercase transition-all duration-300 flex items-center gap-1 xl:gap-1.5 shrink-0 whitespace-nowrap transform hover:scale-105 ${
                location.pathname === '/properties' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {location.pathname === '/properties' && (
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.4)] -z-10 animate-pulse"></span>
              )}
              <FiGrid size={12} className="shrink-0" />
              <span className="whitespace-nowrap">Properties</span>
            </Link>

            {/* 3. Locations */}
            <Link
              to="/locations"
              className={`relative z-10 px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full text-[9.5px] xl:text-[11px] 2xl:text-xs font-bold uppercase transition-all duration-300 flex items-center gap-1 xl:gap-1.5 shrink-0 whitespace-nowrap transform hover:scale-105 ${
                location.pathname.startsWith('/locations') ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {location.pathname.startsWith('/locations') && (
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.4)] -z-10 animate-pulse"></span>
              )}
              <FiMapPin size={12} className="shrink-0" />
              <span className="whitespace-nowrap">Locations</span>
            </Link>

            {/* ⭐ 4. AI ADVISOR (ON A SINGLE LINE, WHITESPACE-NOWRAP) ⭐ */}
            <Link
              to="/ai-assistant"
              className={`relative z-10 mx-0.5 px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full font-extrabold text-[9px] xl:text-[10px] 2xl:text-[11px] tracking-wider flex items-center gap-1 xl:gap-1.5 transition-all transform hover:scale-105 shrink-0 whitespace-nowrap ${
                location.pathname === '/ai-assistant'
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                  : 'bg-purple-100/70 border border-purple-300 text-purple-700 hover:bg-purple-600 hover:text-white'
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
              </span>
              <FiCpu size={11} className="shrink-0" />
              <span className="whitespace-nowrap">AI Advisor</span>
              <span className="px-1 py-0.2 rounded bg-purple-200 text-[8px] text-purple-800 font-bold shrink-0">PRO</span>
            </Link>

            {/* 5. Agents */}
            <Link
              to="/agents"
              className={`relative z-10 px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full text-[9.5px] xl:text-[11px] 2xl:text-xs font-bold uppercase transition-all duration-300 flex items-center gap-1 xl:gap-1.5 shrink-0 whitespace-nowrap transform hover:scale-105 ${
                location.pathname.startsWith('/agent') ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {location.pathname.startsWith('/agent') && (
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.4)] -z-10 animate-pulse"></span>
              )}
              <FiUsers size={12} className="shrink-0" />
              <span className="whitespace-nowrap">Agents</span>
            </Link>

            {/* 6. Pricing */}
            <Link
              to="/pricing"
              className={`relative z-10 px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full text-[9.5px] xl:text-[11px] 2xl:text-xs font-bold uppercase transition-all duration-300 flex items-center gap-1 xl:gap-1.5 shrink-0 whitespace-nowrap transform hover:scale-105 ${
                location.pathname === '/pricing' ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {location.pathname === '/pricing' && (
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-600 rounded-full shadow-[0_4px_14px_rgba(2,132,199,0.4)] -z-10 animate-pulse"></span>
              )}
              <FiDollarSign size={12} className="shrink-0" />
              <span className="whitespace-nowrap">Pricing</span>
            </Link>

            {/* 7. List Property Link */}
            <Link
              to="/sell"
              className="px-1.5 xl:px-2.5 2xl:px-3 py-1 xl:py-1.5 rounded-full text-[9.5px] xl:text-[11px] 2xl:text-xs font-bold uppercase transition flex items-center gap-1 text-emerald-700 hover:bg-emerald-50 shrink-0 whitespace-nowrap"
            >
              <FiPlusCircle size={11} className="shrink-0" />
              <span className="whitespace-nowrap">Sell</span>
            </Link>
          </div>

          {/* Right: Currency, Wishlist & User Profile */}
          <div className="flex items-center gap-1 sm:gap-1.5 xl:gap-2 2xl:gap-2.5 shrink-0 min-w-0">
            
            {/* Currency Selector (visible on sm-md and xl+, hidden on xs and lg to optimize space) */}
            <div className="relative hidden sm:block lg:hidden xl:block shrink-0" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setCurrencyOpen(!currencyOpen)}
                className="flex items-center gap-1 sm:gap-1.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 px-2 sm:px-2.5 xl:px-3 py-1 sm:py-1.5 rounded-full text-[11px] xl:text-xs text-slate-800 font-sans font-bold shadow-xs transition cursor-pointer whitespace-nowrap"
              >
                <FiGlobe className="text-blue-600 shrink-0" size={12} />
                <span className="whitespace-nowrap">{RATES[currency]?.label || currency}</span>
                <FiChevronDown className={`text-slate-500 transition-transform duration-200 shrink-0 ${currencyOpen ? 'rotate-180 text-blue-600' : ''}`} size={11} />
              </button>

              {currencyOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-2xl shadow-xl p-1.5 z-50 space-y-1 font-sans text-xs animate-fadeIn">
                  <div className="px-3 py-1.5 text-[9px] uppercase tracking-widest text-slate-400 font-bold border-b border-slate-100">
                    Select Currency
                  </div>
                  {Object.keys(RATES || {}).map(code => {
                    const isSelected = currency === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          setCurrency(code);
                          setCurrencyOpen(false);
                        }}
                        className={`w-full text-left px-3 py-1.5 rounded-xl flex items-center justify-between transition cursor-pointer ${
                          isSelected 
                            ? 'bg-blue-50 text-blue-600 font-bold' 
                            : 'hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <span className="font-bold">{RATES[code].label}</span>
                        {isSelected && <FiCheck className="text-blue-600 shrink-0" size={14} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="relative p-1 sm:p-1.5 xl:p-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 hover:text-rose-500 transition cursor-pointer shrink-0"
              title="Saved Properties"
            >
              <FiHeart size={14} />
              {wishlist && wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-rose-500 text-white font-bold text-[8px] sm:text-[9px] flex items-center justify-center animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* User Profile / Authenticated Dropdown */}
            {isAuthenticated ? (
              <div className="relative shrink-0 min-w-0" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-1 sm:gap-1.5 xl:gap-2 px-1.5 sm:px-2.5 xl:px-3 py-1 sm:py-1.5 rounded-full bg-blue-50/90 hover:bg-blue-100/90 border border-blue-200/90 transition group shadow-xs cursor-pointer min-w-0 shrink-0"
                  title="User Profile Menu"
                  aria-expanded={profileOpen}
                >
                  <div className="w-5 h-5 xl:w-6 xl:h-6 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-[9px] sm:text-[10px] shadow-xs uppercase shrink-0">
                    {user?.name ? user.name.slice(0, 2).toUpperCase() : <FiUser size={11} />}
                  </div>
                  <span className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition truncate max-w-[36px] xs:max-w-[55px] sm:max-w-[85px] md:max-w-[105px] lg:max-w-[60px] xl:max-w-[85px] 2xl:max-w-[110px] whitespace-nowrap min-w-0">
                    {user?.name || user?.email?.split('@')[0] || 'User'}
                  </span>
                  <FiChevronDown className={`text-slate-500 transition-transform duration-200 shrink-0 ${profileOpen ? 'rotate-180 text-blue-600' : ''}`} size={11} />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 sm:w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-50 space-y-1 font-sans text-xs animate-fadeIn">
                    <div className="px-3 py-2 border-b border-slate-100">
                      <p className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Signed in as</p>
                      <p className="text-xs font-extrabold text-slate-900 truncate" title={user?.name}>
                        {user?.name || 'User'}
                      </p>
                      <p className="text-[10px] text-slate-500 truncate" title={user?.email}>
                        {user?.email}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-blue-100 text-blue-700">
                        {user?.role || 'buyer'}
                      </span>
                    </div>

                    <Link
                      to={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                      onClick={() => setProfileOpen(false)}
                      className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-bold transition"
                    >
                      <FiGrid size={14} className="text-blue-600 shrink-0" />
                      <span>Dashboard</span>
                    </Link>

                    <Link
                      to="/reports"
                      onClick={() => setProfileOpen(false)}
                      className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-bold transition"
                    >
                      <FiFileText size={14} className="text-indigo-600 shrink-0" />
                      <span>Market Reports</span>
                    </Link>

                    <Link
                      to="/help"
                      onClick={() => setProfileOpen(false)}
                      className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-2 text-slate-700 hover:bg-blue-50 hover:text-blue-600 font-bold transition"
                    >
                      <FiHelpCircle size={14} className="text-emerald-600 shrink-0" />
                      <span>Help & Support</span>
                    </Link>

                    {user?.role === 'admin' && (
                      <Link
                        to="/admin/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-2 text-slate-700 hover:bg-slate-50 transition font-medium"
                      >
                        <FiUsers size={14} className="text-slate-500 shrink-0" />
                        <span>Manage Users</span>
                      </Link>
                    )}

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileOpen(false);
                          handleLogout();
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-2 text-rose-600 hover:bg-rose-50 font-bold transition cursor-pointer"
                      >
                        <FiX size={14} className="text-rose-600 shrink-0" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button 
                type="button"
                onClick={() => navigate('/login')} 
                className="px-2 sm:px-3.5 xl:px-4 py-1 sm:py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider transition cursor-pointer shadow-md font-sans whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1 sm:p-1.5 rounded-xl bg-slate-100 border border-slate-300 text-slate-700 hover:text-slate-900 transition cursor-pointer shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>

          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 max-w-7xl mx-auto rounded-3xl border border-slate-200 bg-white/95 backdrop-blur-2xl p-5 sm:p-6 space-y-4 font-sans shadow-xl pointer-events-auto animate-fadeIn">
            <Link
              to="/ai-assistant"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md whitespace-nowrap"
            >
              <FiCpu size={16} className="shrink-0" />
              <span className="whitespace-nowrap">LAUNCH AI REAL-ESTATE ADVISOR</span>
              <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9px] font-bold shrink-0">PRO</span>
            </Link>

            <div className="grid grid-cols-2 gap-2 text-xs font-bold uppercase text-slate-800">
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 whitespace-nowrap text-center">Home</Link>
              <Link to="/properties" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 whitespace-nowrap text-center">Properties</Link>
              <Link to="/locations" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 whitespace-nowrap text-center">Locations</Link>
              <Link to="/ai-assistant" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 whitespace-nowrap text-center">AI Advisor</Link>
              <Link to="/reports" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 whitespace-nowrap text-center">Reports</Link>
              <Link to="/help" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 whitespace-nowrap text-center">Help Desk</Link>
              <Link to="/agents" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 whitespace-nowrap text-center">Agents</Link>
              <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 whitespace-nowrap text-center">Pricing</Link>
              <Link to="/sell" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-700 col-span-2 text-center whitespace-nowrap">+ List Property</Link>
            </div>

            {/* Mobile Currency & Account Actions */}
            <div className="pt-3 border-t border-slate-200 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs sm:hidden">
                <span className="text-slate-500 font-bold uppercase text-[10px]">Currency:</span>
                <div className="flex flex-wrap gap-1">
                  {Object.keys(RATES || {}).slice(0, 4).map(code => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer ${currency === code ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'}`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              {isAuthenticated ? (
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-[10px] uppercase shrink-0">
                      {user?.name ? user.name.slice(0, 2).toUpperCase() : <FiUser size={12} />}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-bold text-slate-900 truncate max-w-[150px]">{user?.name}</span>
                      <span className="text-[9px] text-slate-500 uppercase">{user?.role}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                    className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold hover:bg-rose-100 transition shrink-0 cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}
                  className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase tracking-wider text-center cursor-pointer"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-grow pt-24">
        <Outlet />
      </main>

      {/* Saved Wishlist Drawer */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex justify-end">
          <div className="w-full sm:w-[400px] bg-white border-l border-slate-200 h-full p-6 space-y-6 flex flex-col justify-between text-slate-900 shadow-2xl font-sans">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                <FiHeart className="text-rose-500" size={18} />
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Saved Wishlist ({wishlist ? wishlist.length : 0})</h3>
              </div>
              <button onClick={() => setWishlistOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <FiX size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              {!wishlist || wishlist.length === 0 ? (
                <p className="text-xs text-slate-400 font-sans text-center pt-10">No properties saved yet.</p>
              ) : (
                wishlist.map(prop => (
                  <div key={prop._id} className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex gap-3 items-center">
                    <img src={prop.images?.[0]} alt="" className="h-16 w-16 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{prop.title}</h4>
                      <p className="text-[10px] text-slate-500 font-sans">{prop.city}, {prop.country}</p>
                      <button 
                        onClick={() => { setWishlistOpen(false); navigate(`/property/${prop._id}`); }}
                        className="text-[10px] text-blue-600 font-bold uppercase mt-1 inline-block cursor-pointer"
                      >
                        View Property →
                      </button>
                    </div>
                    <button onClick={() => toggleWishlist(prop)} className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer">
                      <FiX size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {wishlist && wishlist.length > 0 && (
              <button 
                onClick={() => { setWishlistOpen(false); navigate('/properties'); }}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-md"
              >
                Explore More Holdings
              </button>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 text-slate-600">
        <div className="footer-grid">
          <div className="footer-info">
            <div className="footer-logo text-slate-900">
              <i className="fa-solid fa-building text-blue-600 mr-2"></i>
              <span>EstateX <span className="text-blue-600">Advisory</span></span>
            </div>
            <p className="footer-about text-slate-500">
              Premier international real estate agency and private client advisory. Connecting high-net-worth investors and buyers to verified luxury properties worldwide.
            </p>
          </div>
          <div className="footer-links">
            <h3 className="text-slate-900">Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/properties">Properties Portfolio</Link>
            <Link to="/locations">Global Cities</Link>
            <Link to="/reports">Market Reports</Link>
            <Link to="/pricing">Membership Plans</Link>
          </div>
          <div className="footer-links">
            <h3 className="text-slate-900">Services & Advisory</h3>
            <Link to="/sell">List Your Property</Link>
            <Link to="/ai-assistant">Virtual Property Advisor</Link>
            <Link to="/agents">Licensed Advisors</Link>
            <Link to="/help">Help & Concierge Desk</Link>
          </div>
          <div className="footer-links">
            <h3 className="text-slate-900">Legal & Operations</h3>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
        </div>
        <div className="copyright text-slate-400 border-t border-slate-100">
          EstateX Luxury Real Estate & Advisory © {new Date().getFullYear()}. All Rights Reserved. Licensed Global Brokerage.
        </div>
      </footer>
    </div>
  );
};
