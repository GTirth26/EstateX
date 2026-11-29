import React, { useState } from 'react';
import { FiClock, FiTag, FiArrowRight, FiX, FiShare2 } from 'react-icons/fi';

export const Blog = () => {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [activeTag, setActiveTag] = useState('All');

  const articles = [
    {
      id: 'b1',
      title: 'Rise of AI Telemetry in Superyacht & Monaco Penthouse Valuations',
      category: 'AI Telemetry',
      date: 'August 8, 2026',
      readTime: '6 min read',
      author: 'EstateX Research Team',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      summary: 'How predictive spatial vector calculations are replacing traditional appraisal models across Monte Carlo and Bel Air markets.',
      content: `In 2026, high-net-worth real estate transactions require far more than historic comparable sales. EstateX AI introduces municipal land registry vector telemetry, analyzing municipal infrastructure projections, walkability scores, climate resilience ratings, and digital twin panoramic floorplans to predict 5-year CAGR yields with 98.4% accuracy. Our empirical models indicate luxury holdings in Monaco's Hercules Harbor will outperform standard European residential assets by 14.8% through 2030.`
    },
    {
      id: 'b2',
      title: '2026 Global Wealth Migration Report: Dubai & GIFT City Surge',
      category: 'Market Trends',
      date: 'August 5, 2026',
      readTime: '8 min read',
      author: 'Singhania Capital Analytics',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
      summary: 'Tax incentives, international tech infrastructure, and zero-emission smart districts drive unprecedented private capital inflow into GIFT City and Downtown Dubai.',
      content: `Global capital allocation strategies have experienced a seismic shift toward zero-emission tech corridors. GIFT City (Gujarat International Finance Tec-City) in India and Downtown Dubai have emerged as premier destination nodes for family office headquarters. With integrated district cooling, automated pneumatic waste collection, and zero capital gains taxes on international holdings, capital appreciation forecasts in these smart cities remain exceptionally buoyant.`
    },
    {
      id: 'b3',
      title: 'Biometric Security & Bulletproof Glazing in Manhattan Penthouses',
      category: 'Architecture',
      date: 'July 28, 2026',
      readTime: '5 min read',
      author: 'Victoria De La Tour',
      image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800',
      summary: 'An inside look at architectural engineering trends protecting ultra-luxury residences perched 1,400 feet above Central Park.',
      content: `Super-tall residential skyscrapers like Central Park Tower demand bespoke structural solutions. From tuned mass dampers that eliminate wind sway to military-grade electrochromic smart glass that auto-tints based on solar intensity, modern luxury architecture blends extreme physical defense with seamless, resort-style aesthetics.`
    }
  ];

  const filteredArticles = activeTag === 'All' 
    ? articles 
    : articles.filter(a => a.category === activeTag);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 py-24 space-y-16 text-slate-900">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
          Market Intelligence & Research
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-display">
          Spatial Real Estate Telemetry Journal
        </h1>
        <p className="text-xs text-slate-500 font-mono leading-relaxed">
          Deep-dive analysis on global wealth movement, architectural innovation, and AI valuation algorithms.
        </p>
      </div>

      {/* Tags Filter Bar */}
      <div className="flex justify-center gap-3 flex-wrap text-xs font-mono">
        {['All', 'AI Telemetry', 'Market Trends', 'Architecture'].map(tag => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`px-4 py-2 rounded-full uppercase font-bold transition cursor-pointer border ${
              activeTag === tag 
                ? 'bg-blue-600 border-blue-400 text-white shadow-lg' 
                : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredArticles.map(article => (
          <div 
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="p-6 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-4 cursor-pointer group hover:border-blue-400/50 transition duration-500 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-slate-200">
                <img src={article.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span className="text-blue-600 font-bold uppercase">{article.category}</span>
                <span className="flex items-center gap-1"><FiClock size={11} /> {article.readTime}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900 uppercase font-display leading-snug group-hover:text-blue-600 transition">
                {article.title}
              </h3>

              <p className="text-xs text-slate-500 leading-relaxed font-mono line-clamp-3">
                {article.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-blue-600 uppercase">
              <span>Read Full Report</span>
              <FiArrowRight size={14} className="group-hover:translate-x-1 transition" />
            </div>
          </div>
        ))}
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 bg-[#f8fafc] border border-blue-400/40 rounded-3xl space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-200 pb-4">
              <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-wider">
                {selectedArticle.category} // Published {selectedArticle.date}
              </span>
              <button onClick={() => setSelectedArticle(null)} className="text-slate-500 hover:text-slate-900 cursor-pointer p-1">
                <FiX size={20} />
              </button>
            </div>

            <h2 className="text-2xl font-bold uppercase text-slate-900 font-display leading-tight">{selectedArticle.title}</h2>

            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
              <img src={selectedArticle.image} alt="" className="w-full h-full object-cover" />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-mono whitespace-pre-line">
              {selectedArticle.content}
            </p>

            <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-xs font-mono text-slate-500">
              <span>Author: {selectedArticle.author}</span>
              <button 
                onClick={() => { navigator.clipboard.writeText(window.location.href); alert("Report link copied!"); }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-slate-900 flex items-center gap-1.5 cursor-pointer"
              >
                <FiShare2 size={12} /> Share Report
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
