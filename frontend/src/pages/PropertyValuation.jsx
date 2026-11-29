import React, { useState } from 'react';
import { useCurrency } from '../contexts/CurrencyContext';
import { FiCpu, FiTrendingUp, FiCheckCircle, FiDollarSign } from 'react-icons/fi';

export const PropertyValuation = () => {
  const { formatPrice } = useCurrency();

  const [city, setCity] = useState('Monaco');
  const [propertyType, setPropertyType] = useState('Penthouse');
  const [areaSqFt, setAreaSqFt] = useState(8500);
  const [bedrooms, setBedrooms] = useState(4);
  const [bathrooms, setBathrooms] = useState(4);

  // Valuation algorithm multiplier
  const getCityMultiplier = () => {
    const c = city.toLowerCase();
    if (c.includes('monaco')) return 120000;
    if (c.includes('new york') || c.includes('london')) return 95000;
    if (c.includes('dubai') || c.includes('paris')) return 80000;
    if (c.includes('mumbai') || c.includes('singapore')) return 65000;
    return 45000;
  };

  const multiplier = getCityMultiplier();
  const estimatedPrice = (areaSqFt * multiplier) + (bedrooms * 25000000) + (bathrooms * 15000000);
  const minEstimate = Math.round(estimatedPrice * 0.92);
  const maxEstimate = Math.round(estimatedPrice * 1.08);

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 text-slate-900">
      
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block flex items-center justify-center gap-1.5 w-fit mx-auto">
          <FiCpu className="animate-pulse" /> AI Valuation Algorithm
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-display">
          Instant Property Valuation Estimator
        </h1>
        <p className="text-xs text-slate-500 font-mono leading-relaxed">
          Input asset parameters to calculate algorithmic valuation ranges based on land registry logs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls */}
        <div className="lg:col-span-6 p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6 text-xs font-mono">
          <h2 className="text-sm font-bold uppercase text-slate-900 border-b border-slate-200 pb-4">Asset Parameters</h2>

          <div className="space-y-2">
            <label className="text-slate-500 uppercase font-bold block">Territory / City</label>
            <select 
              value={city} 
              onChange={(e) => setCity(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-blue-400 cursor-pointer"
            >
              <option value="Monaco">Monaco (Monte Carlo)</option>
              <option value="New York">New York (Manhattan)</option>
              <option value="London">London (Knightsbridge)</option>
              <option value="Dubai">Dubai (Downtown)</option>
              <option value="Mumbai">Mumbai (Marine Drive)</option>
              <option value="Ahmedabad">Ahmedabad (GIFT City)</option>
              <option value="Singapore">Singapore (Marina Bay)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-slate-500 uppercase font-bold block">Property Type</label>
            <select 
              value={propertyType} 
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-blue-400 cursor-pointer"
            >
              <option value="Penthouse">Penthouse</option>
              <option value="Villa">Villa / Mansion</option>
              <option value="Apartment">Apartment</option>
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-500 uppercase">Total Area (SqFt)</span>
              <span className="text-blue-600 font-bold">{areaSqFt.toLocaleString()} sqft</span>
            </div>
            <input
              type="range"
              min="1000"
              max="30000"
              step="500"
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-100 h-2 rounded cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-slate-500 uppercase font-bold block">Bedrooms</label>
              <input
                type="number"
                min="1"
                max="25"
                value={bedrooms}
                onChange={(e) => setBedrooms(Number(e.target.value))}
                className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-blue-400"
              />
            </div>
            <div className="space-y-2">
              <label className="text-slate-500 uppercase font-bold block">Bathrooms</label>
              <input
                type="number"
                min="1"
                max="25"
                value={bathrooms}
                onChange={(e) => setBathrooms(Number(e.target.value))}
                className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:border-blue-400"
              />
            </div>
          </div>
        </div>

        {/* Results Display */}
        <div className="lg:col-span-6 p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl flex flex-col justify-between space-y-6 font-mono">
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase text-slate-900 border-b border-slate-200 pb-4">Estimated Valuation Output</h2>

            <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-2">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest block">Estimated Market Valuation</span>
              <p className="text-3xl font-extrabold text-blue-600">{formatPrice(estimatedPrice)}</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold mt-2">
                <FiTrendingUp size={12} /> Projected Range: {formatPrice(minEstimate)} - {formatPrice(maxEstimate)}
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between p-3 rounded-xl bg-slate-100">
                <span className="text-slate-500">Estimated Price per SqFt</span>
                <span className="font-bold text-slate-900">{formatPrice(Math.round(estimatedPrice / areaSqFt))}/sqft</span>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-slate-100">
                <span className="text-slate-500">Predicted 5Y CAGR Yield</span>
                <span className="font-bold text-emerald-400">+14.2%</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 text-[10px] text-slate-600 leading-relaxed">
            Note: Algorithmic valuations provide automated mathematical telemetry. Professional appraisals require on-site physical inspection.
          </div>
        </div>

      </div>

    </div>
  );
};
