import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiSearch, 
  FiHelpCircle, 
  FiShield, 
  FiMessageSquare, 
  FiFileText, 
  FiCheckCircle, 
  FiClock, 
  FiPhoneCall, 
  FiChevronDown, 
  FiSend, 
  FiUserCheck, 
  FiLifeBuoy, 
  FiKey, 
  FiDollarSign, 
  FiHome, 
  FiCpu 
} from 'react-icons/fi';

export const Help = () => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openTopicId, setOpenTopicId] = useState(null);

  // Ticket Submission Form State
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Property Acquisition');
  const [ticketPriority, setTicketPriority] = useState('Normal');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSubmitted, setTicketSubmitted] = useState(null);

  // Knowledge Base Articles
  const helpArticles = [
    {
      id: 'acc-1',
      category: 'account',
      title: 'How do I create and verify my EstateX Sovereign account?',
      excerpt: 'Step-by-step identity verification protocol for high-net-worth individual (HNWI) clients and institutional accounts.',
      content: 'EstateX AI mandates verified client identity verification to safeguard private property transactions. Navigate to the Register page, submit your primary email, and complete email verification. For Sovereign tier members, our compliance officer conducts an expedited 15-minute verification of your credentials and KYC information.'
    },
    {
      id: 'acc-2',
      category: 'account',
      title: 'How do I customize display currencies and exchange rates?',
      excerpt: 'Switch between INR, USD, EUR, GBP, and AED with instant real-time currency conversion across all asset listings.',
      content: 'Click the currency pill in the upper-right corner of the navigation bar. You can choose from INR (₹), USD ($), EUR (€), GBP (£), and AED (د.إ). All asset valuation matrices, price-per-square-foot metrics, and mortgage calculations update immediately across the entire platform.'
    },
    {
      id: 'buy-1',
      category: 'buying',
      title: 'What is the EstateX 4-step property verification process?',
      excerpt: 'Every luxury asset undergoes legal deed checks, municipal encumbrance clearance, and 3D spatial LIDAR scans.',
      content: 'Prior to being featured in our asset catalog, every estate undergoes: 1) Verified land title deed and municipal encumbrance search; 2) Physical LIDAR survey to verify true carpet and built-up dimensions; 3) Identity authentication of the lead listing agent and seller entity; and 4) Valuation audit by our automated AI telemetry system.'
    },
    {
      id: 'buy-2',
      category: 'buying',
      title: 'Can foreign or non-resident investors purchase properties remotely?',
      excerpt: 'Remote digital twin spatial tours, legal power of attorney, and secure escrow contracts for overseas acquisitions.',
      content: 'Yes. Over 45% of our client transactions are concluded remotely. We facilitate high-definition 3D Digital Twin walkthroughs, cross-border digital notary verification, and government-approved legal escrow services in Mumbai, London, Dubai, New York, and Singapore.'
    },
    {
      id: 'sell-1',
      category: 'selling',
      title: 'How can owners and developers submit luxury estates for listing?',
      excerpt: 'Listing criteria, architectural photography protocols, and private client advisory network distribution.',
      content: 'Qualified owners and licensed brokers can list properties via our "+ List Property" portal. Once submitted, our curation team reviews the asset within 24 hours. Approved listings receive global placement across our private wealth distribution channels.'
    },
    {
      id: 'ai-1',
      category: 'ai-advisor',
      title: 'How does the Virtual Real Estate Advisor analyze investment scenarios?',
      excerpt: 'Using municipal land registry records, historical yield cycles, and infrastructure masterplans to model forecasts.',
      content: 'The EstateX AI Advisor incorporates macroeconomic trends, foreign capital inflow patterns, infrastructure milestones (such as metro lines, sea links, and international airports), and localized price movements to calculate 5-year CAGR forecasts, cap rates, and net rental yields.'
    },
    {
      id: 'fin-1',
      category: 'finance',
      title: 'How does cross-border escrow and payment settlement work?',
      excerpt: 'Multi-currency settlement protocols, milestone-driven escrow release, and sovereign bank integration.',
      content: 'Funds are securely deposited into Tier-1 regulated escrow trust accounts. Release of capital is contingent upon verifiable municipal registration milestones, title insurance issuance, and authenticated handover of vacant possession.'
    },
    {
      id: 'leg-1',
      category: 'legal',
      title: 'What legal compliance and tax advisory services are available?',
      excerpt: 'Stamp duty optimization, golden visa qualifications, and bilateral double-taxation relief structuring.',
      content: 'Our Private Client Advisory team partners with international legal counsel in Mumbai, London, and Dubai to ensure adherence to RERA, Stamp Duty regulations, FEMA regulations, Golden Visa property investment thresholds, and cross-border gift/inheritance tax codes.'
    }
  ];

  // Filtering Logic
  const filteredArticles = helpArticles.filter(art => {
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
    const matchesQuery = !searchQuery.trim() || 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;

    const ticketId = `HD-${Math.floor(100000 + Math.random() * 900000)}`;
    const newTicket = {
      id: ticketId,
      name: user?.name || 'Verified Client',
      email: user?.email || 'client@estatex.ai',
      subject: ticketSubject.trim(),
      category: ticketCategory,
      priority: ticketPriority,
      message: ticketMessage.trim(),
      status: 'Open',
      createdAt: new Date().toLocaleString(),
      timestamp: new Date().toISOString()
    };

    // Save ticket to localStorage for user & admin visibility
    const existing = JSON.parse(localStorage.getItem('estatex_support_tickets') || '[]');
    existing.unshift(newTicket);
    localStorage.setItem('estatex_support_tickets', JSON.stringify(existing));

    setTicketSubmitted(newTicket);
    setTicketSubject('');
    setTicketMessage('');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-20">
      
      {/* Hero Header Section */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 md:px-8 border-b border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50">
        <div className="max-w-7xl mx-auto space-y-6 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <FiLifeBuoy className="shrink-0" size={14} />
            <span>24/7 Concierge & Knowledge Base</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase font-display tracking-tight text-slate-900 max-w-4xl mx-auto">
            How Can We Assist Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">Acquisitions</span>?
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Access verified real estate guidance, escrow documentation procedures, platform tutorials, and direct private concierge support.
          </p>

          {/* Interactive Search Bar */}
          <div className="max-w-2xl mx-auto relative pt-2">
            <div className="relative flex items-center">
              <FiSearch className="absolute left-4 text-slate-400 text-lg pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, e.g. escrow, digital tour, mortgage, taxes..."
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 text-xs font-bold text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            {searchQuery && (
              <p className="text-xs text-slate-500 text-left mt-2">
                Showing results for <span className="font-bold text-slate-800">"{searchQuery}"</span> ({filteredArticles.length} matching topics)
              </p>
            )}
          </div>

          {/* Quick Help Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-6 text-left">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <FiClock size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Average Response</span>
                <p className="text-xs font-bold text-slate-800">&lt; 12 Minutes (Sovereign)</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <FiPhoneCall size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Escrow Hotline</span>
                <p className="text-xs font-bold text-slate-800">+1 (800) 492-ESTX</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <FiShield size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Encrypted Desk</span>
                <p className="text-xs font-bold text-slate-800">TLS 1.3 Certified</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Knowledge Base & Articles (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Topics' },
              { id: 'account', label: 'Account & Security' },
              { id: 'buying', label: 'Acquisitions' },
              { id: 'selling', label: 'Listing Estates' },
              { id: 'ai-advisor', label: 'AI Advisor' },
              { id: 'finance', label: 'Financing & Escrow' },
              { id: 'legal', label: 'Legal & Tax' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Articles Accordion List */}
          <div className="space-y-3">
            {filteredArticles.length === 0 ? (
              <div className="p-8 rounded-3xl bg-white border border-slate-200 text-center space-y-2">
                <FiHelpCircle size={32} className="mx-auto text-slate-400" />
                <h4 className="text-sm font-bold text-slate-800">No articles matched your query</h4>
                <p className="text-xs text-slate-500">Try searching for broader terms or submit a direct ticket to our advisory team.</p>
              </div>
            ) : (
              filteredArticles.map(article => {
                const isOpen = openTopicId === article.id;
                return (
                  <div 
                    key={article.id}
                    className="rounded-2xl bg-white border border-slate-200/90 shadow-xs transition overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenTopicId(isOpen ? null : article.id)}
                      className="w-full p-4 sm:p-5 flex items-start justify-between text-left gap-4 hover:bg-slate-50/50 transition cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600 px-2 py-0.5 rounded bg-blue-50 border border-blue-200">
                            {article.category}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {article.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-snug">
                          {article.excerpt}
                        </p>
                      </div>
                      <div className={`p-1.5 rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-blue-600 bg-blue-50' : ''}`}>
                        <FiChevronDown size={15} />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 text-xs text-slate-700 leading-relaxed border-t border-slate-100 bg-slate-50/40 animate-fadeIn">
                        {article.content}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Quick FAQ Crosslink */}
          <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-blue-800 font-bold">
              <FiHelpCircle size={16} className="text-blue-600" />
              <span>Looking for quick answers to common questions?</span>
            </div>
            <Link to="/faq" className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-bold uppercase tracking-wider hover:bg-blue-500 transition whitespace-nowrap">
              Visit FAQ →
            </Link>
          </div>

        </div>

        {/* Right Column: Submit Support Ticket (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-5">
            
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">Priority Assistance Desk</span>
              <h2 className="text-xl font-extrabold uppercase font-display text-slate-900">Submit Support Ticket</h2>
              <p className="text-xs text-slate-500">
                Direct dispatch to your dedicated Private Wealth & Real Estate Advisor.
              </p>
            </div>

            {ticketSubmitted ? (
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 space-y-3 animate-fadeIn">
                <div className="flex items-center gap-2">
                  <FiCheckCircle size={20} className="text-emerald-600 shrink-0" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">Ticket Successfully Registered</h4>
                </div>
                <div className="p-3 bg-white rounded-xl border border-emerald-200 font-mono text-[11px] space-y-1 text-slate-800">
                  <p><span className="text-slate-400 uppercase font-bold">Ticket Ref:</span> <span className="font-extrabold text-blue-600">{ticketSubmitted.id}</span></p>
                  <p><span className="text-slate-400 uppercase font-bold">Subject:</span> {ticketSubmitted.subject}</p>
                  <p><span className="text-slate-400 uppercase font-bold">Category:</span> {ticketSubmitted.category}</p>
                  <p><span className="text-slate-400 uppercase font-bold">Priority:</span> {ticketSubmitted.priority}</p>
                  <p><span className="text-slate-400 uppercase font-bold">Status:</span> <span className="text-emerald-600 font-bold">Active / Dispatched</span></p>
                </div>
                <p className="text-[11px] text-slate-600">
                  An encrypted confirmation has been transmitted. Your assigned advisor will respond via communication node within the target SLA window.
                </p>
                <button
                  type="button"
                  onClick={() => setTicketSubmitted(null)}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleTicketSubmit} className="space-y-4">
                
                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 uppercase block">Ticket Subject</label>
                  <input
                    type="text"
                    required
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="e.g. Inquire on Worli penthouse escrow contract..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                {/* Category & Priority Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase block">Category</label>
                    <select
                      value={ticketCategory}
                      onChange={(e) => setTicketCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-600"
                    >
                      <option value="Property Acquisition">Property Acquisition</option>
                      <option value="Selling & Listing">Selling & Listing</option>
                      <option value="Escrow & Settlements">Escrow & Settlements</option>
                      <option value="AI Real Estate Advisor">AI Real Estate Advisor</option>
                      <option value="Account & Membership">Account & Membership</option>
                      <option value="Other Inquiries">Other Inquiries</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 uppercase block">Priority SLA</label>
                    <select
                      value={ticketPriority}
                      onChange={(e) => setTicketPriority(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-600"
                    >
                      <option value="Normal">Normal (&lt; 24h)</option>
                      <option value="High">High (&lt; 4h)</option>
                      <option value="Urgent">Urgent / Sovereign (&lt; 1h)</option>
                    </select>
                  </div>
                </div>

                {/* Message Details */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 uppercase block">Details & Requirement</label>
                  <textarea
                    required
                    rows={4}
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Provide specific property ID, transaction reference, or advisory requirements..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-600 resize-none"
                  ></textarea>
                </div>

                {/* Client Note */}
                <div className="p-3 bg-slate-50 rounded-xl text-[10px] text-slate-500 font-mono">
                  Submitting as: <strong className="text-slate-800">{user?.name || 'Verified Client'}</strong> ({user?.email || 'Authenticated Node'})
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <FiSend size={13} />
                  <span>Dispatch Support Ticket</span>
                </button>

              </form>
            )}

          </div>

          {/* Direct Concierge WhatsApp Card */}
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Live Advisory Desk Operational</span>
            </div>
            <p className="text-xs text-slate-600">
              For immediate site visit scheduling, private jet airfield coordination, or urgent deal closing:
            </p>
            <a
              href="https://wa.me/18004923789"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-emerald-500 transition shadow-xs"
            >
              <span>Connect on WhatsApp Concierge</span>
            </a>
          </div>

        </div>

      </section>

    </div>
  );
};

export default Help;
