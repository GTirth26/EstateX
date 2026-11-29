import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShield } from 'react-icons/fi';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('estatex_cookie_consent');
    if (!consent) {
      setTimeout(() => setVisible(true), 1500);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('estatex_cookie_consent', 'true');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[500px] z-50 p-4 rounded-2xl bg-[#0a111e]/90 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-white"
        >
          <div className="flex items-center gap-3">
            <FiShield className="text-blue-400 shrink-0" size={24} />
            <p className="text-[11px] leading-relaxed text-gray-300">
              We use cookies and telemetry metrics to optimize your spatial real estate analytics and AI recommendation models.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button 
              onClick={() => setVisible(false)}
              className="px-3 py-1.5 border border-white/10 hover:bg-white/5 rounded-xl text-[10px] transition"
            >
              Decline
            </button>
            <button 
              onClick={handleAccept}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-[10px] text-white font-bold transition"
            >
              Accept Node
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
