import React, { useState } from 'react';
import { FiChevronDown, FiHelpCircle, FiShield, FiCpu, FiDollarSign } from 'react-icons/fi';

export const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How does EstateX AI calculate Property Price Predictions and CAGR Yields?",
      a: "Our AI telemetry engine aggregates official municipal land registry transaction logs, current walkability indexes, infrastructure masterplan developments, and macro-economic factors to project 5-year CAGR yields with 98.4% empirical accuracy."
    },
    {
      q: "How are properties verified on the EstateX platform?",
      a: "Every listing undergoes a 4-step security audit: land title deed verification, municipal encumbrance check, spatial floorplan LIDAR scan verification, and lead agent identity authentication."
    },
    {
      q: "Can global international buyers purchase properties remotely?",
      a: "Yes. EstateX AI offers full digital twin panoramic 3D tours, remote escrow smart contracts, legal title power of attorney coordination, and instant visit booking for private helicopter/superyacht site inspections."
    },
    {
      q: "What is the 3D Digital Twin Virtual Tour feature?",
      a: "Our digital twin spatial simulation lets you navigate room-by-room across high-definition panoramic render nodes, checking light exposure, room dimensions, ceiling heights, and view angles from anywhere in the world."
    },
    {
      q: "How do I switch global currencies on the website?",
      a: "Simply click the globe icon currency dropdown in the top right corner of the navigation bar to switch between INR (₹), USD ($), EUR (€), GBP (£), and AED (د.إ). All prices update instantly across the entire platform."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 text-slate-900">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
          Frequently Asked Questions
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-display">
          System Knowledge Base
        </h1>
        <p className="text-xs text-slate-500 font-mono leading-relaxed">
          Everything you need to know about EstateX AI telemetry, property verifications, and global investment workflows.
        </p>
      </div>

      {/* Accordions List */}
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx}
            className="p-6 rounded-2xl bg-white border border-slate-200 backdrop-blur-xl shadow-xl transition"
          >
            <button
              onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              className="w-full flex justify-between items-center text-left font-bold text-sm text-slate-900 uppercase font-display cursor-pointer gap-4"
            >
              <span className="flex items-center gap-3">
                <FiHelpCircle className="text-blue-600 shrink-0" size={18} />
                {faq.q}
              </span>
              <FiChevronDown 
                className={`text-slate-500 shrink-0 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-blue-600' : ''}`} 
                size={18} 
              />
            </button>

            {openIdx === idx && (
              <div className="mt-4 pt-4 border-t border-slate-200 text-xs text-slate-600 font-mono leading-relaxed pl-7">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
