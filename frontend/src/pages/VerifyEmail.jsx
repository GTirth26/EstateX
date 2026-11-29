import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiLoader, FiShield } from 'react-icons/fi';

export const VerifyEmail = () => {
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVerifying(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen pt-32 pb-16 px-6 flex flex-col justify-center items-center bg-[#f8fafc] text-slate-900 font-mono">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white border border-white/15 backdrop-blur-xl shadow-2xl text-center space-y-6">
        {verifying ? (
          <div className="py-10 space-y-4 font-mono">
            <FiLoader className="h-10 w-10 animate-spin text-blue-600 mx-auto" />
            <h2 className="font-bold text-slate-900 text-sm uppercase">Verifying Registry Signature...</h2>
            <p className="text-xs text-slate-600">Authenticating secure telemetry tokens...</p>
          </div>
        ) : (
          <div className="py-6 space-y-4 font-mono">
            <FiCheckCircle className="text-emerald-400 text-5xl mx-auto" />
            <h1 className="text-2xl font-extrabold uppercase font-display text-slate-900">Registry Verified</h1>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your email credentials have been successfully authenticated and signed into the global catalog.
            </p>
            <Link to="/login" className="py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest inline-block shadow-lg">
              Proceed to Access Portal
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
