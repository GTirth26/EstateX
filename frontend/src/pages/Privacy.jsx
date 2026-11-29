import React from 'react';
import { FiLock, FiShield } from 'react-icons/fi';

export const Privacy = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-8 text-slate-900">
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <span className="text-[10px] font-mono text-blue-600 uppercase tracking-widest block">Data Protection Standard</span>
        <h1 className="text-3xl font-extrabold uppercase font-display">Privacy & Encryption Policy</h1>
        <p className="text-xs text-slate-500 font-mono">Last Updated: August 2026 // AES-256 Protocol Verified</p>
      </div>

      <div className="p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6 text-xs text-slate-600 font-mono leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase font-display">1. Encrypted User Data</h2>
          <p>EstateX AI utilizes bank-grade encryption to protect client contact payloads, visit coordinator schedules, and private financial telemetry logs.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase font-display">2. Cookie & Session Telemetry</h2>
          <p>We use localized session cookies strictly to save your active currency selections, wishlist holdings, and system login states. We never sell user data to third-party brokers.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 uppercase font-display">3. User Data Rights</h2>
          <p>You reserve full rights to request complete deletion of your profile node and visit scheduling history from our active server registries at any time.</p>
        </section>
      </div>
    </div>
  );
};
