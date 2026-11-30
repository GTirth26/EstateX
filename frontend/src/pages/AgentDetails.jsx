import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { getAssetUrl } from '../utils/assets';
import { FiCheckCircle, FiMail, FiPhone, FiAward, FiArrowLeft, FiSend } from 'react-icons/fi';

export const AgentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const [contactSuccess, setContactSuccess] = useState(false);
  const [inquiryText, setInquiryText] = useState('');

  const agentsDict = {
    a1: {
      id: 'a1',
      name: 'Gandhi Tirth',
      title: 'Chief Executive Officer & Lead Tech Architect',
      agency: 'EstateX Global Sovereign Capital',
      city: 'Monaco, New York & GIFT City',
      avatar: getAssetUrl('images/Tirth 2.jpg'),
      activeListings: 18,
      totalVolume: '$3.5B+',
      rating: '4.99 / 5.0',
      specialty: 'Formula 1 Penthouses & AI Telemetry Nodes',
      phone: '+1 234 567 801',
      email: 'gandhi.tirth@estatex.com',
      biography: 'Gandhi Tirth brings world-class AI real estate technology and high-net-worth portfolio management experience. Specializing in off-market trophy penthouses, digital twin walkability telemetry, and international smart city developments.'
    },
    a2: {
      id: 'a2',
      name: 'Shaikh Zaid',
      title: 'Principal Managing Director & Global Operations',
      agency: 'EstateX International Holdings',
      city: 'Dubai, London & Mumbai',
      avatar: getAssetUrl('images/Shaikh Zaid.jpeg'),
      activeListings: 15,
      totalVolume: '$2.9B+',
      rating: '4.98 / 5.0',
      specialty: 'Palm Jumeirah Water Mansions & Sea Front Suites',
      phone: '+971 4 300 8899',
      email: 'shaikh.zaid@estatex.com',
      biography: 'Shaikh Zaid leads global luxury real estate operations, cross-border capital allocations, and ultra-prime estate acquisitions across Dubai, London, and Mumbai seafront districts.'
    },
    a3: {
      id: 'a3',
      name: 'Victoria De La Tour',
      title: 'Senior Partner - European Capital',
      agency: 'Riviera Sovereign Advisory',
      city: 'French Riviera & Paris',
      avatar: getAssetUrl('victoria.jpg'),
      activeListings: 8,
      totalVolume: '$1.4B+',
      rating: '4.95 / 5.0',
      specialty: 'Historic French Palaces & Estates',
      phone: '+33 4 93 01 22 00',
      email: 'victoria@estatex.com',
      biography: 'Victoria De La Tour specializes in historic French châteaux, Cap Ferrat waterfront palaces, and 18th-century Parisian hotel particuliers.'
    },
    a4: {
      id: 'a4',
      name: 'Choudhary Chirag',
      title: 'Vice President - Smart City Infrastructure & Tech',
      agency: 'EstateX Wealth & Tech Advisory',
      city: 'Ahmedabad, Singapore & Tokyo',
      avatar: getAssetUrl('images/chirag.png'),
      activeListings: 12,
      totalVolume: '$1.8B+',
      rating: '4.97 / 5.0',
      specialty: 'Smart City Towers & Eco Estate Sanctuaries',
      phone: '+91 98765 43210',
      email: 'chirag@estatex.com',
      biography: 'Choudhary Chirag specializes in smart city real estate infrastructure, high-rise eco towers, and high-yield technological estate developments across GIFT City, Singapore, and Tokyo.'
    }
  };

  const agent = agentsDict[id] || agentsDict['a1'];

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryText.trim()) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setInquiryText('');
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 text-slate-900 font-mono">
      
      {/* Back Button */}
      <button 
        onClick={() => navigate('/agents')}
        className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs font-mono font-bold uppercase transition flex items-center gap-2 cursor-pointer"
      >
        <FiArrowLeft size={14} /> Return to Representatives Directory
      </button>

      {/* Agent Card Profile */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img 
            src={agent.avatar} 
            alt={agent.name} 
            className="h-44 w-44 rounded-3xl object-cover border-2 border-blue-400 shrink-0 shadow-xl"
            onError={(e) => {
              e.target.onerror = null;
              if (agent.id === 'a4') e.target.src = getAssetUrl('chirag.png');
              else if (agent.id === 'a1') e.target.src = getAssetUrl('Tirth 2.jpg');
              else if (agent.id === 'a2') e.target.src = getAssetUrl('Shaikh Zaid.jpeg');
            }}
          />
          
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 font-mono text-[10px] font-bold uppercase flex items-center gap-1">
                <FiCheckCircle size={12} /> Verified Sovereign Representative
              </span>
            </div>

            <h1 className="text-3xl font-extrabold uppercase font-display">{agent.name}</h1>
            <p className="text-xs font-mono text-blue-600 uppercase">{agent.title} // {agent.agency}</p>
            <p className="text-xs text-slate-600 font-mono leading-relaxed">{agent.biography}</p>

            <div className="flex flex-wrap gap-6 pt-2 font-mono text-xs text-slate-600">
              <div><span className="text-slate-500 block text-[10px] uppercase">Territory Node</span><strong>{agent.city}</strong></div>
              <div><span className="text-slate-500 block text-[10px] uppercase">Transaction Volume</span><strong className="text-emerald-400">{agent.totalVolume}</strong></div>
              <div><span className="text-slate-500 block text-[10px] uppercase">Client Rating</span><strong className="text-yellow-400">★ {agent.rating}</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Agent Active Listings */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold uppercase font-display border-b border-slate-200 pb-4">
          Active Portfolio Holdings ({mockProperties.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockProperties.slice(0, 3).map(prop => (
            <div 
              key={prop._id} 
              onClick={() => navigate(`/property/${prop._id}`)}
              className="p-4 rounded-3xl bg-white border border-slate-200 hover:border-blue-400/40 transition cursor-pointer space-y-3"
            >
              <img src={prop.images?.[0]} alt={prop.title} className="h-44 w-full object-cover rounded-2xl" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 uppercase truncate">{prop.title}</h3>
                <p className="text-[10px] text-slate-500 font-mono">{prop.city}, {prop.country}</p>
                <p className="text-sm font-bold text-blue-600 font-mono mt-1">{formatPrice(prop.price)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiry Form */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl max-w-xl mx-auto space-y-6 font-mono text-xs">
        <h3 className="text-sm font-bold uppercase text-slate-900 border-b border-slate-200 pb-3">Direct Advisory Payload</h3>
        
        {contactSuccess ? (
          <div className="p-4 rounded-xl bg-blue-500/15 border border-blue-400/30 text-center text-blue-600 font-bold flex items-center justify-center gap-2">
            <FiCheckCircle size={16} /> Encrypted message payload transmitted to {agent.name}.
          </div>
        ) : (
          <form onSubmit={handleInquirySubmit} className="space-y-4">
            <textarea
              rows={4}
              required
              placeholder={`Write private message payload for ${agent.name}...`}
              value={inquiryText}
              onChange={(e) => setInquiryText(e.target.value)}
              className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-blue-400 resize-none font-mono"
            ></textarea>
            <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold uppercase tracking-widest rounded-xl transition cursor-pointer flex items-center justify-center gap-2">
              <FiSend size={14} /> Transmit Consultation Message
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
