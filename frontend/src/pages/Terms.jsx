import React from 'react';
import { FiShield, FiCheckCircle } from 'react-icons/fi';

export const Terms = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-8 text-slate-900">
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block">Legal Telemetry</span>
        <h1 className="text-3xl font-extrabold uppercase font-display">Terms of Operations</h1>
        <p className="text-xs text-slate-500 font-mono">Last Updated: August 2026 // Platform Version 8.4.2</p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6 text-xs text-slate-600 font-mono leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase font-display">1. Operational Authority & Scope</h2>
          <p>EstateX AI operates as an international real estate technology aggregator and AI telemetry provider. All listings indexed on this platform undergo verification via local land registry databases.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase font-display">2. Valuation & Yield Disclaimers</h2>
          <p>Price prediction calculations, walkability scores, and projected 5-year CAGR yields represent empirical mathematical estimates. Past market performance does not guarantee future financial appreciation.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase font-display">3. User Conduct & Security</h2>
          <p>Users agree not to extract bulk telemetry logs via automated scripts or manipulate platform node queries. Unauthorized scraping or credentials forgery will result in permanent session revocation.</p>
        </section>
      </div>
    </div>
  );
};
