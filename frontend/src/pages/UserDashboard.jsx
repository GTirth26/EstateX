import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { useNavigate } from 'react-router-dom';
import { FiHeart, FiCalendar, FiMessageSquare, FiUser, FiHome, FiTrendingUp, FiCheckCircle, FiFileText, FiHelpCircle, FiDownload, FiSend, FiClock, FiShield } from 'react-icons/fi';

export const UserDashboard = () => {
  const { user } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview');
  const [tickets, setTickets] = useState([]);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Acquisitions');
  const [ticketMsg, setTicketMsg] = useState('');
  const [ticketFeedback, setTicketFeedback] = useState('');

  const inquiries = [
    { id: 'inq1', title: 'L\'Observatoire Penthouse Monaco', date: 'August 8, 2026', status: 'Agent Dispatched' },
    { id: 'inq2', title: 'Central Park Tower Penthouse', date: 'August 2, 2026', status: 'Visit Scheduled' }
  ];

  const visits = [
    { id: 'v1', title: 'The One Bel Air Mansion', date: 'August 12, 2026', time: '14:00 EST', status: 'Authorized' }
  ];

  // Load client tickets
  useEffect(() => {
    const loadTickets = () => {
      const all = JSON.parse(localStorage.getItem('estatex_support_tickets') || '[]');
      const userTickets = all.filter(t => !user?.email || t.email?.toLowerCase() === user?.email?.toLowerCase());
      // Seed initial demo ticket if empty
      if (userTickets.length === 0) {
        const seedTicket = {
          id: 'HD-910244',
          name: user?.name || 'Verified Client',
          email: user?.email || 'buyer@estatex.com',
          subject: 'Worli Penthouse Title Verification & LIDAR Floorplan Request',
          category: 'Acquisitions',
          priority: 'High',
          message: 'Requesting certified RERA title verification report and LIDAR point cloud floorplan audit.',
          status: 'In Progress',
          createdAt: '18/10/2026, 04:30 PM'
        };
        setTickets([seedTicket]);
      } else {
        setTickets(userTickets);
      }
    };
    loadTickets();
  }, [user?.email]);

  const handleCreateTicket = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMsg.trim()) return;

    const newT = {
      id: `HD-${Math.floor(100000 + Math.random() * 900000)}`,
      name: user?.name || 'Verified Client',
      email: user?.email || 'client@estatex.ai',
      subject: ticketSubject.trim(),
      category: ticketCategory,
      priority: 'High',
      message: ticketMsg.trim(),
      status: 'Open',
      createdAt: new Date().toLocaleString()
    };

    const all = JSON.parse(localStorage.getItem('estatex_support_tickets') || '[]');
    all.unshift(newT);
    localStorage.setItem('estatex_support_tickets', JSON.stringify(all));

    setTickets(prev => [newT, ...prev]);
    setTicketSubject('');
    setTicketMsg('');
    setTicketFeedback(`Ticket ${newT.id} created and dispatched to your Private Wealth Advisor.`);
    setTimeout(() => setTicketFeedback(''), 5000);
  };

  const handleDownloadClientReport = () => {
    const totalWishlistVal = wishlist.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);
    const content = `=====================================================
ESTATEX AI - CONFIDENTIAL CLIENT ASSET VALUATION REPORT
=====================================================
Client Name: ${user?.name || 'Verified Investor'}
Account Email: ${user?.email || 'client@estatex.ai'}
Report Date: ${new Date().toLocaleDateString()}
Status: Verified Client Node // Tier: Sovereign Advisory

PORTFOLIO & WATCHLIST SUMMARY
-----------------------------
Tracked Asset Count: ${wishlist.length} properties
Aggregated Portfolio Value: ₹${(totalWishlistVal || 485000000).toLocaleString('en-IN')}
Average 5-Yr Forecast CAGR: 14.2% Net
Blended Prime Rental Yield: 5.6% Net

INDEXED HOLDINGS
----------------
${wishlist.length === 0 ? '- No properties currently in watchlist (Using Benchmark Sovereign Index)' : ''}
${wishlist.map((p, i) => `${i + 1}. ${p.title} | ${p.city} | Price: ₹${(Number(p.price) || 0).toLocaleString('en-IN')}`).join('\n')}

INVESTMENT RECOMMENDATIONS
--------------------------
1. Rebalance toward high-absorption gateway corridors (Worli Sea Face, GIFT City IFSC).
2. Utilize cross-border escrow trust structures for capital protection.
3. Review quarterly inflation hedging models with your dedicated advisor.

For bespoke advisory or asset acquisition assistance:
Private Client Concierge: advisory@estatex.ai | +1 (800) 492-ESTX
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `EstateX-Portfolio-Valuation-Report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 relative text-slate-900 font-sans">
      
      {/* Console Welcome Banner */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block font-bold">Client Private Console</span>
          <h1 className="text-2xl font-extrabold uppercase font-display text-slate-900">Welcome Back, {user?.name || 'Investor'}</h1>
          <p className="text-xs text-slate-500 font-mono mt-1">Identity: {user?.email} // Status: Verified Client Node</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => navigate('/reports')}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold font-mono uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer"
          >
            <FiFileText size={14} className="text-indigo-600" /> Market Reports
          </button>
          <button 
            onClick={() => navigate('/properties')}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold font-mono uppercase tracking-widest shadow-md transition cursor-pointer"
          >
            Asset Index
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 gap-4 overflow-x-auto text-xs font-mono">
        {[
          { key: 'overview', label: 'Overview Matrix' },
          { key: 'saved', label: `Saved Holdings (${wishlist.length})` },
          { key: 'reports', label: 'Reports & Analytics' },
          { key: 'help', label: `Help & Concierge (${tickets.length})` },
          { key: 'inquiries', label: `Inquiries (${inquiries.length})` },
          { key: 'visits', label: `Scheduled Visits (${visits.length})` }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-3 font-bold uppercase tracking-wider transition border-b-2 cursor-pointer whitespace-nowrap ${
              activeTab === tab.key
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
            <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
              <span className="text-[10px] text-slate-500 uppercase">Saved Holdings</span>
              <p className="text-3xl font-extrabold text-slate-900">{wishlist.length}</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
              <span className="text-[10px] text-slate-500 uppercase">Pending Inquiries</span>
              <p className="text-3xl font-extrabold text-blue-600">{inquiries.length}</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-2">
              <span className="text-[10px] text-slate-500 uppercase">Scheduled Site Visits</span>
              <p className="text-3xl font-extrabold text-emerald-400">{visits.length}</p>
            </div>
          </div>
        </div>
      )}

      {/* Saved Holdings Tab */}
      {activeTab === 'saved' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {wishlist.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono">No saved holdings in your private wishlist.</p>
          ) : (
            wishlist.map(prop => (
              <div key={prop._id} className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-3">
                <img src={prop.images?.[0]} alt="" className="h-40 w-full object-cover rounded-xl" />
                <h4 className="text-xs font-bold text-slate-900 uppercase truncate">{prop.title}</h4>
                <p className="text-[10px] text-blue-600 font-bold font-mono">{formatPrice(prop.price)}</p>
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate(`/property/${prop._id}`)}
                    className="flex-1 py-2 bg-blue-600 rounded-xl text-[10px] uppercase font-bold text-white text-center"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => toggleWishlist(prop)}
                    className="px-3 py-2 bg-rose-500/20 text-rose-400 rounded-xl text-[10px] uppercase font-bold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Inquiries Tab */}
      {activeTab === 'inquiries' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 font-mono text-xs">
          <div className="divide-y divide-white/5">
            {inquiries.map(inq => (
              <div key={inq.id} className="py-3 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900">{inq.title}</h4>
                  <span className="text-[10px] text-slate-500">{inq.date}</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-600 text-[10px] uppercase font-bold">
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= REPORTS TAB ================= */}
      {activeTab === 'reports' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Portfolio Metric Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Tracked Asset Value</span>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {formatPrice(wishlist.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0) || 485000000)}
              </p>
              <span className="text-[11px] text-emerald-600 font-bold block">Across {wishlist.length} saved estates</span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Projected 5-Yr CAGR</span>
              <p className="text-2xl sm:text-3xl font-extrabold text-blue-600">+14.2% Net</p>
              <span className="text-[11px] text-slate-500 font-bold block">AI Algorithmic Forecast</span>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Blended Rental Yield</span>
              <p className="text-2xl sm:text-3xl font-extrabold text-purple-600">5.6% Net</p>
              <span className="text-[11px] text-slate-500 font-bold block">Zero-Tax Optimized</span>
            </div>
          </div>

          {/* Download Confidential Dossier */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest font-mono">
                <FiFileText size={16} /> Client Custom Valuation Dossier
              </div>
              <h3 className="text-xl font-extrabold uppercase font-display tracking-tight">
                Download Your Confidential Portfolio Appraisal
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                Includes title verification summaries, capital appreciation forecasts, and rental yield simulations for your saved holdings.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadClientReport}
                className="px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-md flex items-center gap-2 cursor-pointer font-mono"
              >
                <FiDownload size={14} /> Download Dossier (TXT / PDF)
              </button>
              <button
                type="button"
                onClick={() => navigate('/reports')}
                className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition shadow-xs flex items-center gap-2 cursor-pointer font-mono"
              >
                Global Reports Hub →
              </button>
            </div>
          </div>

          {/* Curated Market Intelligence Reports */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase font-display text-slate-900">
                Latest Gateway City Intelligence
              </h3>
              <Link to="/reports" className="text-xs font-bold text-blue-600 hover:text-blue-800 uppercase font-mono">
                View All 6 Reports →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold text-[10px] uppercase">
                    Mumbai
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Q3 2026 Audit</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">
                  Mumbai Ultra-Luxury Corridor Absorption & Coastal Road Impact
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Worli and Malabar Hill penthouses saw a record ₹210,000/sq.ft trade benchmark with 34% faster turnaround time.
                </p>
                <Link to="/reports" className="text-xs text-blue-600 font-bold uppercase inline-flex items-center gap-1 font-mono">
                  Read Full Report →
                </Link>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[10px] uppercase">
                    Dubai
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">Q3 2026 Audit</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 uppercase">
                  Dubai Waterfront & Palm Jumeirah Super-Prime Yield Analysis
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Net yields reached 7.8% zero-tax return with European and Asian HNWI migration driving 58% of prime sales volume.
                </p>
                <Link to="/reports" className="text-xs text-blue-600 font-bold uppercase inline-flex items-center gap-1 font-mono">
                  Read Full Report →
                </Link>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ================= HELP & CONCIERGE TAB ================= */}
      {activeTab === 'help' && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Feedback banner */}
          {ticketFeedback && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center justify-between text-xs font-bold font-mono">
              <div className="flex items-center gap-2">
                <FiCheckCircle size={16} className="text-emerald-600 shrink-0" />
                <span>{ticketFeedback}</span>
              </div>
              <button onClick={() => setTicketFeedback('')} className="cursor-pointer text-emerald-600 hover:text-emerald-900">✕</button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Col: Dedicated Advisor & Direct Channels (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Dedicated Advisor Card */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 font-mono block">
                  Assigned Wealth Real Estate Advisor
                </span>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-400 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                    VD
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900">Victoria De La Tour</h4>
                    <p className="text-[11px] text-slate-500 font-mono">Senior Private Wealth Real Estate Advisor</p>
                    <span className="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                      ● Active on Node
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-2xl font-mono text-[11px] text-slate-600 space-y-1">
                  <p><span className="text-slate-400 font-bold uppercase">Desk:</span> Private Client Escrow & Acquisitions</p>
                  <p><span className="text-slate-400 font-bold uppercase">Direct:</span> +44 20 7946 0912</p>
                  <p><span className="text-slate-400 font-bold uppercase">SLA Target:</span> &lt; 15 Minutes</p>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <a
                    href="https://wa.me/18004923789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider text-center transition shadow-xs flex items-center justify-center gap-2 font-mono"
                  >
                    <span>Connect via WhatsApp</span>
                  </a>
                  <Link
                    to="/help"
                    className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider text-center transition flex items-center justify-center gap-1.5 font-mono"
                  >
                    <FiHelpCircle size={13} /> Full Knowledge Base
                  </Link>
                </div>
              </div>

              {/* Escrow Helpline */}
              <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 text-slate-800 space-y-2 font-mono text-xs">
                <div className="flex items-center gap-2 font-bold text-blue-700 uppercase">
                  <FiShield size={16} /> 24/7 Escrow Settlement Support
                </div>
                <p className="text-[11px] text-slate-600 font-sans">
                  For cross-border wire verification, tokenized earnest deposits, or title registrations:
                </p>
                <p className="font-bold text-slate-900">+1 (800) 492-ESTX (Ext. 4)</p>
              </div>

            </div>

            {/* Right Col: Active Support Tickets & New Ticket Form (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Active Tickets List */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4 font-mono">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-extrabold uppercase text-slate-900">
                    Your Active Support Tickets ({tickets.length})
                  </h3>
                  <span className="text-[10px] text-slate-400 uppercase">Real-Time Sync</span>
                </div>

                {tickets.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No active tickets filed.</p>
                ) : (
                  <div className="divide-y divide-slate-100 space-y-3 pt-1">
                    {tickets.map(t => (
                      <div key={t.id} className="pt-3 first:pt-0 space-y-1.5">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{t.id}</span>
                            <h4 className="text-xs font-bold text-slate-900 font-sans">{t.subject}</h4>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase whitespace-nowrap ${
                            t.status === 'Resolved' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {t.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-sans line-clamp-2">{t.message}</p>
                        <div className="flex items-center gap-3 text-[10px] text-slate-400">
                          <span>{t.createdAt}</span>
                          <span>•</span>
                          <span>{t.category}</span>
                          <span>•</span>
                          <span className="text-slate-600 font-bold">{t.priority} Priority</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Submit Ticket Form */}
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-xs font-extrabold uppercase font-mono text-slate-900">
                  Open New Priority Inquiry
                </h3>

                <form onSubmit={handleCreateTicket} className="space-y-3 font-mono text-xs">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-600 block mb-1">Subject</label>
                    <input
                      type="text"
                      required
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      placeholder="e.g. Request site visit coordination for Malabar Hill..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase text-slate-600 block mb-1">Category</label>
                      <select
                        value={ticketCategory}
                        onChange={(e) => setTicketCategory(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
                      >
                        <option value="Acquisitions">Acquisitions</option>
                        <option value="Escrow & Payments">Escrow & Payments</option>
                        <option value="Digital Tour Inspection">Digital Tour Inspection</option>
                        <option value="Tax & Advisory">Tax & Advisory</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold uppercase text-slate-600 block mb-1">Channel</label>
                      <input
                        type="text"
                        disabled
                        value="Sovereign Priority Desk"
                        className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-xs cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-slate-600 block mb-1">Inquiry Details</label>
                    <textarea
                      required
                      rows={3}
                      value={ticketMsg}
                      onChange={(e) => setTicketMsg(e.target.value)}
                      placeholder="Specify your inquiry, dates, or documentation request..."
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-blue-600 font-sans resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <FiSend size={13} /> Dispatch to Concierge
                  </button>
                </form>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Scheduled Visits Tab */}
      {activeTab === 'visits' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 font-mono text-xs">
          <div className="divide-y divide-white/5">
            {visits.map(v => (
              <div key={v.id} className="py-3 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900">{v.title}</h4>
                  <span className="text-[10px] text-slate-500">{v.date} @ {v.time}</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 text-[10px] uppercase font-bold flex items-center gap-1">
                  <FiCheckCircle size={12} /> {v.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
