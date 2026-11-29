import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { FiCheck, FiX, FiTrendingUp, FiArrowLeft, FiMapPin } from 'react-icons/fi';

export const Compare = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const selectedProperties = location.state?.properties || mockProperties.slice(0, 3);

  if (!selectedProperties || selectedProperties.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-32 text-center text-slate-900 space-y-6">
        <h2 className="text-2xl font-bold uppercase tracking-wider">No Holdings Selected for Contrast</h2>
        <p className="text-xs text-slate-500 font-mono">Select up to 3 properties from the catalog to run side-by-side specs comparison.</p>
        <button 
          onClick={() => navigate('/properties')}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-900 transition cursor-pointer"
        >
          Browse Catalog Matrix
        </button>
      </div>
    );
  }

  const specRows = [
    { label: "Asset Valuation", key: "price", render: (p) => formatPrice(p.price) },
    { label: "Asset Category", key: "category", render: (p) => p.category?.toUpperCase() },
    { label: "Property Type", key: "type", render: (p) => p.type },
    { label: "Bedrooms", key: "bedrooms", render: (p) => `${p.bedrooms} Beds` },
    { label: "Bathrooms", key: "bathrooms", render: (p) => `${p.bathrooms} Baths` },
    { label: "Total Area", key: "area", render: (p) => `${p.area?.toLocaleString()} sqft` },
    { label: "Location", key: "city", render: (p) => `${p.city}, ${p.country}` },
    { label: "Nearby Schools", key: "nearbySchools", render: (p) => p.nearbySchools || 'Standard Link' },
    { label: "Nearby Hospitals", key: "nearbyHospitals", render: (p) => p.nearbyHospitals || 'Standard Link' },
    { label: "Transit Node", key: "nearbyMetro", render: (p) => p.nearbyMetro || 'Standard Link' },
    { label: "Listing Agent", key: "agent", render: (p) => p.agent?.name || 'Kabir Singhania' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 text-slate-900">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block">Spatial Matrix Telemetry</span>
          <h1 className="text-3xl font-extrabold uppercase font-display">Property Contrast Matrix</h1>
        </div>
        <button 
          onClick={() => navigate('/properties')}
          className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 hover:bg-slate-200 text-xs font-bold uppercase transition flex items-center gap-2 cursor-pointer"
        >
          <FiArrowLeft size={14} /> Back to Catalog
        </button>
      </div>

      {/* Comparison Table */}
      <div className="overflow-x-auto p-6 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl">
        <table className="w-full text-xs font-mono text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="p-4 text-slate-500 uppercase text-[10px] w-1/4">Specification</th>
              {selectedProperties.map(prop => (
                <th key={prop._id} className="p-4 text-center">
                  <div className="space-y-3 flex flex-col items-center">
                    <img src={prop.images?.[0]} alt="" className="h-32 w-full object-cover rounded-2xl border border-slate-200" />
                    <h3 className="text-sm font-bold text-slate-900 uppercase line-clamp-1">{prop.title}</h3>
                    <p className="text-[10px] text-blue-600 font-bold">{formatPrice(prop.price)}</p>
                    <Link
                      to={`/property/${prop._id}`}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10px] uppercase font-bold transition inline-block"
                    >
                      View Details
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {specRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition">
                <td className="p-4 font-bold text-slate-600 uppercase text-[10px]">{row.label}</td>
                {selectedProperties.map(prop => (
                  <td key={prop._id} className="p-4 text-center font-bold text-slate-900">
                    {row.render(prop)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
