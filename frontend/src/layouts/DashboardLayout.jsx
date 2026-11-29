import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FiHome, FiUserCheck, FiLayers, FiLogOut, FiShield, FiArrowLeft, FiFileText, FiHelpCircle } from 'react-icons/fi';

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    const logs = JSON.parse(localStorage.getItem('estatex_activity_logs') || '[]');
    logs.push({
      timestamp: new Date().toLocaleString(),
      role: user?.role || 'user',
      email: user?.email || 'user@estatex.com',
      action: 'logout'
    });
    localStorage.setItem('estatex_activity_logs', JSON.stringify(logs));

    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans">
      {/* Console Top Header */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-xl px-6 py-4 flex justify-between items-center sticky top-0 z-40 shadow-xs">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase font-display">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs">
              <i className="fa-solid fa-building"></i>
            </div>
            <span>EstateX <span className="text-blue-600">Console</span></span>
          </Link>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-mono text-[10px] font-bold uppercase">
            {user?.role === 'admin' ? '👑 Administrator Hub' : `${user?.role || 'Client'} Node`}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <Link 
            to="/reports" 
            className="hidden sm:flex px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold transition items-center gap-1.5"
            title="Market Intelligence & Reports"
          >
            <FiFileText size={13} /> Reports
          </Link>
          <Link 
            to="/help" 
            className="hidden sm:flex px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold transition items-center gap-1.5"
            title="Help Desk & Support"
          >
            <FiHelpCircle size={13} /> Help
          </Link>
          <Link 
            to="/" 
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold transition flex items-center gap-1.5"
          >
            <FiArrowLeft size={13} /> Main Site
          </Link>
          <button 
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold uppercase hover:bg-rose-100 transition cursor-pointer"
          >
            Exit Session
          </button>
        </div>
      </header>

      {/* Main Console Outlet */}
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
