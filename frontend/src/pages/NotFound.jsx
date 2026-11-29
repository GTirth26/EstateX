import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiAlertTriangle, FiArrowLeft } from 'react-icons/fi';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-xl mx-auto px-6 py-36 text-center space-y-6 text-slate-900">
      <div className="p-4 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 w-16 h-16 mx-auto flex items-center justify-center">
        <FiAlertTriangle size={32} />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-mono text-rose-400 uppercase tracking-widest block">404 Node Disconnected</span>
        <h1 className="text-4xl font-extrabold uppercase font-display">Page Not Found</h1>
        <p className="text-xs text-slate-500 font-mono leading-relaxed">
          The spatial telemetry route you requested does not exist or has been relocated in the global index matrix.
        </p>
      </div>

      <button
        onClick={() => navigate('/')}
        className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest transition inline-flex items-center gap-2 cursor-pointer shadow-lg"
      >
        <FiArrowLeft size={16} /> Return to Core Matrix
      </button>
    </div>
  );
};
