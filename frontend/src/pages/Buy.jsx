import React from 'react';
import { Properties } from './Properties';

export const Buy = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19]">
      {/* Custom Hero header for Buy page */}
      <div className="bg-slate-900 text-white py-12 text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-4xl mx-auto space-y-2 relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold font-display">Luxury Estates For Sale</h1>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto">
            Discover a curated registry of high-end penthouses, custom villas, and private islands available for acquisition.
          </p>
        </div>
      </div>
      
      {/* Reuse Properties catalog filtered to 'buy' */}
      <Properties defaultCategory="buy" />
    </div>
  );
};
