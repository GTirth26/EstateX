import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { FiSearch, FiArrowLeft, FiFilter } from 'react-icons/fi';

export const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const queryParam = searchParams.get('q') || searchParams.get('query') || '';
  const [filteredProps, setFilteredProps] = useState([]);

  useEffect(() => {
    if (!queryParam) {
      setFilteredProps(mockProperties);
      return;
    }
    const q = queryParam.toLowerCase();
    const matches = mockProperties.filter(p => 
      p.title.toLowerCase().includes(q) ||
      p.city.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
    setFilteredProps(matches);
  }, [queryParam]);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-8 text-slate-900">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-200 pb-6">
        <div>
          <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block">Query Search Results</span>
          <h1 className="text-3xl font-extrabold uppercase font-display">
            Results for "{queryParam || 'All Holdings'}"
          </h1>
          <p className="text-xs text-slate-500 font-mono mt-1">Found {filteredProps.length} spatial index listings</p>
        </div>

        <button 
          onClick={() => navigate('/properties')}
          className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-bold uppercase hover:bg-slate-200 transition"
        >
          <FiArrowLeft className="inline mr-1" /> Catalog Matrix
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredProps.map(prop => (
          <div 
            key={prop._id} 
            onClick={() => navigate(`/property/${prop._id}`)}
            className="p-4 rounded-3xl bg-white border border-slate-200 hover:border-blue-400/40 transition cursor-pointer space-y-3"
          >
            <img src={prop.images?.[0]} alt="" className="h-48 w-full object-cover rounded-2xl" />
            <div>
              <h3 className="text-sm font-bold text-slate-900 uppercase truncate">{prop.title}</h3>
              <p className="text-[10px] text-slate-500 font-mono">{prop.city}, {prop.country}</p>
              <p className="text-sm font-bold text-blue-600 font-mono mt-1">{formatPrice(prop.price)}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
