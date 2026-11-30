import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAssetUrl } from '../utils/assets';
import { FiAward, FiMail, FiPhone, FiCheckCircle, FiShield, FiSend, FiX } from 'react-icons/fi';

export const Agents = () => {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [messageInput, setMessageInput] = useState('');

  const agentsList = [
    {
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
      email: 'gandhi.tirth@estatex.com'
    },
    {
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
      email: 'shaikh.zaid@estatex.com'
    },
    {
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
      email: 'victoria@estatex.com'
    },
    {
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
      email: 'chirag@estatex.com'
    }
  ];

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setSelectedAgent(null);
      setMessageInput('');
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-16 text-slate-900 font-mono">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
          Verified Private Advisors
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-display">
          Global Executive Representatives
        </h1>
        <p className="text-xs text-slate-500 font-mono leading-relaxed">
          Connect directly with licensed wealth partners managing off-market holdings across major world capitals.
        </p>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {agentsList.map(agent => (
          <div key={agent.id} className="p-6 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6 flex flex-col justify-between group hover:border-blue-400/40 transition duration-300">
            
            <div className="space-y-4 text-center">
              {/* Photo */}
              <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-blue-400 p-1 bg-gradient-to-b from-blue-500/20 to-transparent">
                <img 
                  src={agent.avatar} 
                  alt={agent.name} 
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition duration-500" 
                  onError={(e) => {
                    e.target.onerror = null;
                    if (agent.id === 'a4') e.target.src = getAssetUrl('chirag.png');
                    else if (agent.id === 'a1') e.target.src = getAssetUrl('Tirth 2.jpg');
                    else if (agent.id === 'a2') e.target.src = getAssetUrl('Shaikh Zaid.jpeg');
                    else if (agent.id === 'a3') e.target.src = getAssetUrl('victoria.jpg');
                  }}
                />
                <span className="absolute bottom-1 right-1 p-1.5 rounded-full bg-blue-600 text-white text-[10px]" title="Verified Partner">
                  <FiCheckCircle size={12} />
                </span>
              </div>

              {/* Title & Agency */}
              <div className="space-y-1">
                <h3 className="text-base font-extrabold text-slate-900 uppercase font-display">{agent.name}</h3>
                <p className="text-[10px] text-blue-600 font-bold uppercase">{agent.title}</p>
                <span className="text-[10px] text-slate-500 block">{agent.agency}</span>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-[10px]">
                <div className="bg-slate-100 p-2 rounded-xl">
                  <span className="text-slate-500 uppercase block text-[9px]">Active Portfolio</span>
                  <span className="font-bold text-slate-900">{agent.activeListings} Holdings</span>
                </div>
                <div className="bg-slate-100 p-2 rounded-xl">
                  <span className="text-slate-500 uppercase block text-[9px]">Asset Volume</span>
                  <span className="font-bold text-emerald-400">{agent.totalVolume}</span>
                </div>
              </div>

              {/* Specialty */}
              <p className="text-[10px] text-slate-600 italic pt-1 leading-relaxed">
                "{agent.specialty}"
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2">
              <button 
                onClick={() => setSelectedAgent(agent)}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-[10px] uppercase tracking-widest transition cursor-pointer shadow-lg flex items-center justify-center gap-1.5"
              >
                <FiMail size={12} /> Consult Advisor
              </button>
              <button 
                onClick={() => navigate(`/agent/${agent.id}`)}
                className="w-full py-2.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-900 font-bold text-[10px] uppercase tracking-wider cursor-pointer"
              >
                View Profile & Portfolio
              </button>
            </div>

          </div>
        ))}
      </div>

      {/* Direct Contact Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md p-8 rounded-3xl bg-white border border-blue-400/30 text-slate-900 space-y-6 shadow-2xl relative">
            <button 
              onClick={() => setSelectedAgent(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-200 text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              <FiX size={18} />
            </button>

            <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
              <img src={selectedAgent.avatar} alt={selectedAgent.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-400" />
              <div>
                <h3 className="text-base font-extrabold uppercase font-display text-slate-900">{selectedAgent.name}</h3>
                <span className="text-[10px] text-blue-600 font-bold block">{selectedAgent.title}</span>
                <span className="text-[10px] text-slate-500">{selectedAgent.email}</span>
              </div>
            </div>

            {contactSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 text-xs text-center font-bold flex items-center justify-center gap-2">
                <FiCheckCircle size={16} /> Confidential consultation payload transmitted! Advisor will call shortly.
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] text-slate-600 uppercase block mb-1">Inquiry Details / Preferred Acquisition Territory</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder={`Write your inquiry for ${selectedAgent.name}...`}
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="w-full bg-slate-100 border border-white/15 rounded-xl p-3 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FiSend size={14} /> Send Direct Payload Signal
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
