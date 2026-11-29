import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { mockProperties } from '../utils/mockProperties';
import { FiCalendar, FiHeart, FiSliders, FiMessageSquare, FiTrendingUp, FiCheckCircle, FiClock, FiTrash2, FiUser, FiInfo } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const BuyerDashboard = () => {
  const { user } = useAuth();
  
  // Buyer state configurations
  const [wishlistIds, setWishlistIds] = useState(['1', '3']); // Default pre-saved for demo reviews
  const [bookings, setBookings] = useState([
    {
      _id: 'bk_1',
      title: 'The One Bel Air Mansion',
      date: '2026-07-15',
      time: '14:00',
      agent: 'Kabir Singhania',
      status: 'approved',
      propId: '1'
    },
    {
      _id: 'bk_2',
      title: 'Palazzo di Amore',
      date: '2026-07-22',
      time: '11:30',
      agent: 'Kabir Singhania',
      status: 'pending',
      propId: '3'
    }
  ]);

  const handleRemoveWishlist = (id) => {
    setWishlistIds(prev => prev.filter(wId => wId !== id));
  };

  const handleCancelBooking = (id) => {
    if (window.confirm("Do you want to terminate this site visit coordinate?")) {
      setBookings(prev => prev.filter(b => b._id !== id));
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'approved') {
      return (
        <span className="px-2.5 py-0.5 rounded-full border border-emerald/30 bg-emerald/10 text-[8px] font-bold text-emerald uppercase tracking-widest font-mono">
          Approved
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-[8px] font-bold text-amber-550 uppercase tracking-widest font-mono animate-pulse">
        Pending
      </span>
    );
  };

  const wishlistProperties = mockProperties.filter(p => wishlistIds.includes(p._id));

  return (
    <div className="space-y-8 relative">
      <div className="flex justify-between items-center border-b border-slate-200 pb-6">
        <div className="space-y-1">
          <span className="text-[8px] font-mono text-cyber-cyan uppercase tracking-widest block">Buyer Command Portal</span>
          <h2 className="text-xl font-bold uppercase tracking-widest text-slate-900 font-display">
            Welcome Back, <span className="text-gradient-cyber">{user?.name?.split(' ')[0]}</span>
          </h2>
          <p className="text-[10px] text-slate-500 font-mono">Profile node synchronized: buyer@estatex.com</p>
        </div>
      </div>

      {/* Telemetry Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Wishlist Matrix", val: wishlistIds.length, desc: "Monitored luxury assets", icon: <FiHeart className="text-rose-500" /> },
          { label: "Active Bookings", val: bookings.length, desc: "Synchronized site coordinates", icon: <FiCalendar className="text-cyber-cyan" /> },
          { label: "Saved Filters", val: "2", desc: "Automated indexing queries", icon: <FiSliders className="text-cyber-purple" /> }
        ].map((m, idx) => (
          <div key={idx} className="bento-panel p-6 flex justify-between items-start">
            <div className="space-y-2">
              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block">{m.label}</span>
              <p className="text-2xl font-black text-slate-900 font-mono">{m.val}</p>
              <p className="text-[10px] text-slate-450 leading-normal">{m.desc}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-lg">
              {m.icon}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Wishlist Matrix */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bento-panel p-6 space-y-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-3">
              <FiHeart className="text-rose-500" /> Saved Asset Wishlist
            </h3>

            {wishlistProperties.length === 0 ? (
              <div className="py-12 text-center text-slate-500 font-mono text-[10px] space-y-2">
                <FiHeart className="h-6 w-6 text-slate-700 mx-auto" />
                <p>Wishlist matrix empty. Explore listings to save coordinates.</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                <AnimatePresence>
                  {wishlistProperties.map((prop) => (
                    <motion.div
                      key={prop._id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4 overflow-hidden"
                    >
                      <div className="flex items-center gap-4">
                        <img src={prop.images[0]} alt="" className="h-12 w-16 rounded-xl object-cover border border-slate-200" />
                        <div>
                          <Link to={`/property/${prop._id}`} className="text-xs font-bold text-slate-900 uppercase hover:text-cyber-cyan transition-colors">
                            {prop.title}
                          </Link>
                          <p className="text-[9px] text-slate-500 font-mono mt-0.5">{prop.address}, {prop.city}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-mono font-bold text-cyber-cyan">${(prop.price / 1000000).toFixed(0)}M</span>
                        <button
                          onClick={() => handleRemoveWishlist(prop._id)}
                          className="p-2 rounded-lg bg-rose-950/20 text-rose-500 hover:bg-rose-900/30 transition-colors cursor-pointer"
                          aria-label="Delete saved item"
                        >
                          <FiTrash2 className="text-xs" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        {/* Visit schedule list */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bento-panel p-6 space-y-6">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-200 pb-3">
              <FiCalendar className="text-cyber-cyan" /> Visits Schedule
            </h3>

            {bookings.length === 0 ? (
              <div className="py-12 text-center text-slate-500 font-mono text-[10px] space-y-2">
                <FiCalendar className="h-6 w-6 text-slate-700 mx-auto" />
                <p>No site visits scheduled.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div key={b._id} className="p-4 rounded-2xl border border-slate-200 bg-white/[0.01] space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link to={`/property/${b.propId}`} className="text-[10px] font-bold text-slate-900 uppercase hover:text-cyber-cyan transition-colors line-clamp-1">
                          {b.title}
                        </Link>
                        <p className="text-[9px] text-slate-500 font-mono mt-1">Advisor: {b.agent}</p>
                      </div>
                      {getStatusBadge(b.status)}
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 border-t border-slate-200 pt-2">
                      <span>Date: {b.date} at {b.time}</span>
                      <button
                        onClick={() => handleCancelBooking(b._id)}
                        className="text-rose-500 hover:text-rose-450 uppercase font-bold tracking-wider"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
