import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiLock, FiCheckCircle, FiShield, FiEye, FiEyeOff } from 'react-icons/fi';

export const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setErrorMsg("Passwords do not match. Please verify.");
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section className="min-h-screen pt-32 pb-16 px-6 flex flex-col justify-center items-center bg-[#f8fafc] text-slate-900 font-mono">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white border border-white/15 backdrop-blur-xl shadow-2xl space-y-6">
        
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-400/30 text-blue-600 flex items-center justify-center mx-auto text-2xl">
            <FiShield />
          </div>
          <h1 className="text-2xl font-extrabold uppercase font-display text-slate-900">Choose New Passkey</h1>
          <p className="text-xs text-slate-600">Establish a new private key to access your EstateX nodes.</p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs text-center font-bold">
            {errorMsg}
          </div>
        )}

        {submitted ? (
          <div className="text-center py-6 space-y-4 font-mono">
            <FiCheckCircle className="text-emerald-400 text-5xl mx-auto" />
            <h4 className="font-bold text-slate-900 text-sm">Credentials Updated</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your secret key phrase has been updated successfully. You can now login with your new passkey.
            </p>
            <Link to="/login" className="py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest inline-block shadow-lg">
              Access Session Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* New Password */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 font-bold uppercase block">New Secret Passkey</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter new passkey..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 pr-12 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono font-bold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  title={showPassword ? 'Hide Password' : 'Show Password'}
                  className="absolute right-3.5 top-3 p-1 rounded-lg hover:bg-slate-200 text-blue-600 transition cursor-pointer"
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-600 font-bold uppercase block">Confirm Secret Passkey</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Re-enter new passkey..."
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 pr-12 text-xs text-slate-900 placeholder-gray-400 focus:outline-none focus:border-blue-400 font-mono font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-slate-900 font-bold text-xs uppercase tracking-widest transition cursor-pointer shadow-lg mt-2"
            >
              Update Passkey
            </button>
          </form>
        )}

      </div>
    </section>
  );
};
