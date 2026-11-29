import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiCheckCircle, FiShield } from 'react-icons/fi';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen pt-32 pb-16 px-6 flex flex-col justify-center items-center bg-[#f8fafc] text-slate-900 font-mono">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white border border-white/15 backdrop-blur-xl shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl">
            <FiShield />
          </div>
          <h1 className="text-2xl font-extrabold uppercase font-display text-slate-900">Recover Password</h1>
          <p className="text-xs text-slate-600">Receive secure verification credentials via your private email.</p>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-4 font-mono">
            <FiCheckCircle className="text-emerald-400 text-5xl mx-auto" />
            <h4 className="font-bold text-slate-900 text-sm">Reset Link Dispatched</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              We have dispatched a recovery email to <strong className="text-blue-600">{email}</strong>. Please check your inbox and click the reset link to choose a new password.
            </p>
            <Link to="/login" className="text-xs font-bold text-blue-600 hover:underline block pt-2">
              Back to Access Portal
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 font-bold uppercase block">Identity Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 pl-10 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono font-bold"
                />
                <FiMail className="absolute left-3.5 top-4 text-slate-500 text-sm pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest transition cursor-pointer shadow-lg mt-2 flex items-center justify-center gap-2"
            >
              Dispatch Recovery Link
            </button>
          </form>
        )}

        <p className="text-xs text-center text-slate-500 pt-2 border-t border-slate-200">
          Remember Passkey? <Link to="/login" className="text-blue-600 font-bold hover:underline">Access Session</Link>
        </p>

      </div>
    </section>
  );
};
