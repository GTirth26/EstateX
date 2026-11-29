import React, { useState, useEffect } from 'react';
import { FiShield, FiCheckCircle, FiCpu, FiGlobe, FiLock } from 'react-icons/fi';

export const LoginLoadingScreen = ({ user, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    { title: 'Verifying Sovereign Credentials', detail: 'Validating cryptographic 256-bit JWT node', icon: FiLock },
    { title: 'Synchronizing Prime Estates', detail: 'Connecting gateway telemetry across 6 global hubs', icon: FiGlobe },
    { title: 'Calibrating AI Advisor Engine', detail: 'Loading spatial valuation & yield models', icon: FiCpu },
    { title: 'Session Authenticated', detail: 'Redirecting to EstateX Home...', icon: FiCheckCircle }
  ];

  useEffect(() => {
    // 0ms -> 2200ms smooth progression
    const startTime = Date.now();
    const duration = 2200; // 2.2 seconds total duration

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 30) {
        setCurrentStepIndex(0);
      } else if (pct < 65) {
        setCurrentStepIndex(1);
      } else if (pct < 90) {
        setCurrentStepIndex(2);
      } else {
        setCurrentStepIndex(3);
      }

      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (onComplete) onComplete();
        }, 300);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  const CurrentIcon = steps[currentStepIndex].icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xl p-4 animate-fadeIn font-mono">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Luxury Modal Card */}
      <div className="max-w-md w-full bg-white/95 backdrop-blur-2xl border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-7 relative overflow-hidden text-center">
        
        {/* Brand Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600"></div>

        {/* Outer Circular Loader with EstateX Emblem */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center mt-2">
          {/* Animated Outer Orbit Ring */}
          <div 
            className="absolute inset-0 rounded-full border-[3px] border-blue-100 border-t-blue-600 border-r-sky-500 animate-spin"
            style={{ animationDuration: '1.2s' }}
          ></div>

          {/* Reverse Orbit Ring */}
          <div 
            className="absolute -inset-1.5 rounded-full border border-sky-300/40 border-b-indigo-600/70 animate-spin"
            style={{ animationDirection: 'reverse', animationDuration: '2.5s' }}
          ></div>

          {/* Pulsing Center Icon */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white text-2xl shadow-lg shadow-blue-500/30">
            <FiShield className="animate-pulse" />
          </div>
        </div>

        {/* Welcome Header */}
        <div className="space-y-1.5">
          <span className="text-[10px] text-blue-600 uppercase font-bold tracking-widest block font-mono">
            Sovereign Portal Initializing
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold uppercase font-display text-slate-900">
            Welcome, <span className="text-blue-600">{user?.name || 'Verified Client'}</span>
          </h3>
          <p className="text-xs text-slate-500 font-sans">
            Establishing encrypted node connection to EstateX AI.
          </p>
        </div>

        {/* Progress Bar & Percentage */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5 text-blue-700">
              <CurrentIcon size={14} className="animate-spin text-blue-600" />
              <span>{steps[currentStepIndex].title}</span>
            </span>
            <span className="font-mono text-blue-600 font-extrabold">{progress}%</span>
          </div>

          <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/80 p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600 rounded-full transition-all duration-100 ease-out shadow-xs"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <p className="text-[11px] text-slate-400 font-sans italic text-left pl-0.5">
            {steps[currentStepIndex].detail}
          </p>
        </div>

        {/* Step Checkpoints */}
        <div className="grid grid-cols-4 gap-1.5 pt-1">
          {steps.map((s, idx) => {
            const isCompleted = progress >= ((idx + 1) * 25);
            const isCurrent = currentStepIndex === idx;
            return (
              <div 
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-blue-600' 
                    : isCurrent 
                    ? 'bg-sky-400 animate-pulse' 
                    : 'bg-slate-200'
                }`}
                title={s.title}
              ></div>
            );
          })}
        </div>

        {/* Security Telemetry Footer */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block"></span>
            <span>TLS 1.3 Active</span>
          </span>
          <span>Gateway: Mumbai • London • Dubai</span>
        </div>

      </div>
    </div>
  );
};

export default LoginLoadingScreen;
