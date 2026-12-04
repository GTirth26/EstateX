import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { useNavigate } from 'react-router-dom';
import { FiPlusCircle, FiHome, FiTrendingUp, FiEye, FiHeart, FiMessageSquare, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

export const SellerDashboard = () => {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  const [listings, setListings] = useState([
    {
      _id: 's1',
      title: 'Monte Carlo Harbor Penthouse',
      city: 'Monaco',
      price: 3800000000,
      status: 'Approved',
      views: 1420,
      saves: 88,
      leads: 12,
      created: 'August 1, 2026'
    },
    {
      _id: 's2',
      title: 'Central Park Tower Duplex',
      city: 'New York',
      price: 2500000000,
      status: 'Pending Review',
      views: 450,
      saves: 34,
      leads: 5,
      created: 'August 7, 2026'
    }
  ]);

  useEffect(() => {
    const syncSellerListings = () => {
      try {
        const custom = JSON.parse(localStorage.getItem('estatex_custom_properties') || '[]');
        if (Array.isArray(custom) && custom.length > 0) {
          const mapped = custom.map(c => ({
            _id: c._id,
            title: c.title,
            city: c.city,
            price: Number(c.price) || 0,
            status: 'Approved',
            views: 120,
            saves: 14,
            leads: 3,
            created: c.listingDate || 'Today'
          }));
          setListings(prev => {
            const existingIds = new Set(mapped.map(m => m._id));
            return [...mapped, ...prev.filter(p => !existingIds.has(p._id))];
          });
        }
      } catch {}
    };
    syncSellerListings();
    window.addEventListener('estatex_properties_updated', syncSellerListings);
    return () => window.removeEventListener('estatex_properties_updated', syncSellerListings);
  }, []);

  return (
    <div className="space-y-8 relative text-slate-900 font-mono">
      
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] text-blue-600 uppercase tracking-widest block font-bold">Seller & Asset Console</span>
          <h1 className="text-2xl font-extrabold uppercase font-display">Property Management Portal</h1>
          <p className="text-xs text-slate-500 mt-1">Portfolio Owner: {user?.name || 'Authorized Seller'} ({user?.email})</p>
        </div>

        <button 
          onClick={() => navigate('/sell')}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest shadow-lg transition cursor-pointer flex items-center gap-2"
        >
          <FiPlusCircle size={14} /> Submit New Property Proposal
        </button>
      </div>

      {/* Analytics Counter Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
          <span className="text-[10px] text-slate-500 uppercase font-bold">Total Active Holdings</span>
          <p className="text-3xl font-extrabold text-slate-900">{listings.length}</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
          <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1"><FiEye size={12} /> Total Asset Views</span>
          <p className="text-3xl font-extrabold text-blue-600">1,870</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
          <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1"><FiHeart size={12} /> Client Saves</span>
          <p className="text-3xl font-extrabold text-rose-400">122</p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
          <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1"><FiMessageSquare size={12} /> Investor Inquiries</span>
          <p className="text-3xl font-extrabold text-emerald-400">17</p>
        </div>
      </div>

      {/* Listings Table */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6">
        <div className="flex justify-between items-center border-b border-slate-200 pb-4">
          <h2 className="text-base font-bold uppercase font-display text-slate-900">Your Listed Properties ({listings.length})</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="border-b border-slate-200 text-slate-500 uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Property Name</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4">Valuation</th>
                <th className="py-3 px-4">Moderation Status</th>
                <th className="py-3 px-4">Telemetry Views</th>
                <th className="py-3 px-4">Leads</th>
                <th className="py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {listings.map(item => (
                <tr key={item._id} className="hover:bg-slate-100 transition">
                  <td className="py-4 px-4 font-bold text-slate-900">{item.title}</td>
                  <td className="py-4 px-4 text-slate-500">{item.city}</td>
                  <td className="py-4 px-4 font-bold text-blue-600">{formatPrice(item.price)}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-[9px] uppercase font-bold inline-flex items-center gap-1 ${
                      item.status === 'Approved' 
                        ? 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-400'
                        : 'bg-yellow-500/15 border border-yellow-400/30 text-yellow-400'
                    }`}>
                      {item.status === 'Approved' ? <FiCheckCircle size={10} /> : <FiClock size={10} />} {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-slate-600">{item.views}</td>
                  <td className="py-4 px-4 text-emerald-400 font-bold">{item.leads}</td>
                  <td className="py-4 px-4">
                    <button 
                      onClick={() => navigate('/properties')}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-[10px] uppercase font-bold text-slate-900 cursor-pointer"
                    >
                      View Live
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
