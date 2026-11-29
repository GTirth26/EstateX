import React, { useState } from 'react';
import { FiSend, FiCheckCircle, FiShield, FiMail, FiUser, FiMessageSquare } from 'react-icons/fi';

export const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen pt-32 pb-16 px-6 flex flex-col justify-center items-center bg-[#f8fafc] text-slate-900 font-mono">
      <div className="w-full max-w-lg p-8 rounded-3xl bg-white border border-white/15 backdrop-blur-xl shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl">
            <FiShield />
          </div>
          <span className="text-[10px] text-blue-600 font-bold uppercase tracking-widest block">Secure Communication Link</span>
          <h1 className="text-2xl font-extrabold uppercase font-display text-slate-900">Establish Connection</h1>
          <p className="text-xs text-slate-600">Encrypted node connection pipeline for EstateX AI Sovereign Advisory.</p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 text-xs text-center font-bold space-y-2">
            <FiCheckCircle size={28} className="mx-auto" />
            <p className="text-sm">Signal Transmission Completed!</p>
            <p className="text-[11px] text-slate-600">Advisor node notified. High-priority dispatch assigned to your inquiry.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Identity Name Input */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 font-bold uppercase block">Identity Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  required 
                  placeholder="Enter your full identity name..." 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 pl-10 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono font-bold"
                />
                <FiUser className="absolute left-3.5 top-4 text-slate-500 text-sm pointer-events-none" />
              </div>
            </div>

            {/* Email Input */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 font-bold uppercase block">Communication Node (Email)</label>
              <div className="relative">
                <input 
                  type="email" 
                  required 
                  placeholder="Enter email address..." 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 pl-10 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono font-bold"
                />
                <FiMail className="absolute left-3.5 top-4 text-slate-500 text-sm pointer-events-none" />
              </div>
            </div>

            {/* Message Input */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 font-bold uppercase block">Message Contents Payload</label>
              <div className="relative">
                <textarea 
                  required 
                  rows={4} 
                  placeholder="Write message contents payload..." 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 pl-10 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono font-bold resize-none"
                ></textarea>
                <FiMessageSquare className="absolute left-3.5 top-4 text-slate-500 text-sm pointer-events-none" />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest transition cursor-pointer shadow-lg flex items-center justify-center gap-2 mt-2"
            >
              <FiSend size={14} /> Transmit Signal
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
