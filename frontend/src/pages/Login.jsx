import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { 
  FiShield, 
  FiUser, 
  FiMail, 
  FiLock, 
  FiEye, 
  FiEyeOff, 
  FiCheckCircle, 
  FiAlertCircle, 
  FiArrowRight,
  FiClock
} from 'react-icons/fi';
import { LoginLoadingScreen } from '../components/LoginLoadingScreen';

export const Login = () => {
  const { login, checkLockout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // 4 Core Fields (Auto-prefilled if navigating from registration)
  const [role, setRole] = useState(() => location.state?.role || 'buyer'); 
  const [name, setName] = useState(() => location.state?.name || '');
  const [email, setEmail] = useState(() => location.state?.email || '');
  const [password, setPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [authenticatedUser, setAuthenticatedUser] = useState(null);

  // Security Lockout States (Rule: 3 wrong passwords = 5 min lockout per specific user)
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutSeconds, setLockoutSeconds] = useState(0);
  const [attemptsRemaining, setAttemptsRemaining] = useState(3);
  const [lockedUserEmail, setLockedUserEmail] = useState('');

  // Format MM:SS for countdown timer
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Inspect lockout status specifically for the entered user ID / email
  useEffect(() => {
    setErrorMsg('');
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setIsLocked(false);
      setLockoutSeconds(0);
      setAttemptsRemaining(3);
      setLockedUserEmail('');
      return;
    }

    // Check localStorage cache for this specific email
    const localLock = localStorage.getItem(`estatex_lockout_${cleanEmail}`);
    if (localLock) {
      const lockUntil = parseInt(localLock, 10);
      const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
      if (remaining > 0) {
        setIsLocked(true);
        setLockoutSeconds(remaining);
        setLockedUserEmail(cleanEmail);
        return;
      } else {
        localStorage.removeItem(`estatex_lockout_${cleanEmail}`);
      }
    }

    // Auto-assist for canonical admin
    if (cleanEmail === 'tirthgandhi154@gmail.com') {
      if (!name) setName('gandhi tirth');
      setRole('admin');
    }

    // Query backend security telemetry for this specific user
    let isCancelled = false;
    if (checkLockout) {
      checkLockout(cleanEmail).then(status => {
        if (isCancelled) return;
        if (status && status.isLocked && status.remainingSeconds > 0) {
          setIsLocked(true);
          setLockoutSeconds(status.remainingSeconds);
          setLockedUserEmail(cleanEmail);
          if (status.lockUntil) {
            localStorage.setItem(`estatex_lockout_${cleanEmail}`, String(status.lockUntil));
          }
        } else {
          setIsLocked(false);
          setLockoutSeconds(0);
          if (status && status.attemptsRemaining !== undefined) {
            setAttemptsRemaining(status.attemptsRemaining);
          }
        }
      });
    }

    return () => { isCancelled = true; };
  }, [email, checkLockout]);

  // Live second-by-second countdown timer during lockout period
  useEffect(() => {
    if (!isLocked || lockoutSeconds <= 0) return;

    const timer = setInterval(() => {
      setLockoutSeconds(prev => {
        if (prev <= 1) {
          setIsLocked(false);
          const cleanEmail = email.trim().toLowerCase();
          localStorage.removeItem(`estatex_lockout_${cleanEmail}`);
          setErrorMsg('');
          setAttemptsRemaining(3);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isLocked, lockoutSeconds, email]);

  const isEmailEntered = Boolean(email.trim());

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg("Please enter your User ID / Email Address first.");
      return;
    }
    if (isLocked) {
      setErrorMsg(`This account is locked for 5 minutes due to 3 failed attempts. Time remaining: ${formatTime(lockoutSeconds)}`);
      return;
    }
    if (!password) {
      setErrorMsg("Please enter your Password.");
      return;
    }

    setErrorMsg('');
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();
      const result = await login(cleanEmail, password);
      
      if (!result.success) {
        if (result.isLocked) {
          setIsLocked(true);
          const sec = result.remainingSeconds || 300;
          setLockoutSeconds(sec);
          setLockedUserEmail(cleanEmail);
          const lockTime = result.lockUntil || (Date.now() + sec * 1000);
          localStorage.setItem(`estatex_lockout_${cleanEmail}`, String(lockTime));
          setErrorMsg(result.message || "Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.");
        } else {
          if (result.attemptsRemaining !== undefined) {
            setAttemptsRemaining(result.attemptsRemaining);
          }
          setErrorMsg(result.message || "Invalid credentials. Please verify your email and password.");
        }
        setLoading(false);
        return;
      }

      // Check and sync active subscription for this email
      let existingSubs = [];
      try {
        const parsedSubs = JSON.parse(localStorage.getItem('estatex_subscriptions') || '[]');
        existingSubs = Array.isArray(parsedSubs) ? parsedSubs : [];
      } catch (e) {
        existingSubs = [];
      }
      const userSub = existingSubs.find(s => s.email && s.email.toLowerCase() === cleanEmail);
      
      let userPlan = 'starter';
      let userSubDetails = null;

      if (userSub) {
        const isExpired = userSub.expiresAt && new Date() > new Date(userSub.expiresAt);
        if (isExpired) {
          userSub.status = 'Expired';
          userPlan = 'starter';
          userSubDetails = userSub;
        } else {
          userSub.status = 'Active';
          userPlan = userSub.planId;
          userSubDetails = userSub;
        }
        localStorage.setItem('estatex_subscriptions', JSON.stringify(existingSubs));
      }

      localStorage.setItem('estatex_plan', userPlan);
      if (userSubDetails) {
        localStorage.setItem('estatex_active_subscription', JSON.stringify(userSubDetails));
      } else {
        localStorage.removeItem('estatex_active_subscription');
      }

      // Sync user profile name if provided
      const resultUser = result.user || {};
      const userObj = {
        _id: resultUser._id,
        name: name.trim() || resultUser.name || cleanEmail.split('@')[0],
        email: cleanEmail,
        role: resultUser.role || role,
        plan: userPlan,
        subscription: userSubDetails
      };
      localStorage.setItem('estatex_user', JSON.stringify(userObj));
      localStorage.setItem('estatex_current_user', JSON.stringify(userObj));

      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new Event('estatex_plan_change'));

      setAuthenticatedUser(userObj);
      setLoginSuccess(true);
      // LoginLoadingScreen handles the smooth transition into the Home Screen / Dashboard

    } catch (err) {
      setErrorMsg("Authentication failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex items-center justify-center p-4 pt-28 pb-16 font-mono">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6 relative overflow-hidden">
        
        {/* Brand Top Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600"></div>

        {/* Title Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mx-auto text-xl shadow-xs">
            <FiShield />
          </div>
          <span className="text-[10px] text-blue-600 uppercase font-bold tracking-widest block">
            Sovereign Portal
          </span>
          <h2 className="text-2xl font-extrabold uppercase font-display text-slate-900">
            Sign In to EstateX <span className="text-blue-600">AI</span>
          </h2>
          <p className="text-xs text-slate-500 font-sans">
            Enter your credentials to initialize your private console.
          </p>
        </div>

        {/* Luxury Sovereign Loading Screen: Login -> Loading Page -> Home Screen */}
        {loginSuccess && (
          <LoginLoadingScreen 
            user={authenticatedUser || { name, role }}
            onComplete={() => {
              const cleanEmail = email.trim().toLowerCase();
              const effectiveRole = authenticatedUser?.role || role;
              if (effectiveRole === 'admin' || cleanEmail.includes('admin') || cleanEmail === 'tirthgandhi154@gmail.com') {
                navigate('/admin/dashboard');
              } else {
                navigate('/');
              }
            }}
          />
        )}

        {/* Security Lockout Alert Banner */}
        {isLocked && (
          <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-400 text-rose-800 text-xs font-sans space-y-2.5 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-[11px] text-rose-700">
                <FiAlertCircle size={16} className="text-rose-600 shrink-0" />
                <span>Security Lockout Active</span>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-rose-200 text-rose-900 font-mono text-[10px] font-extrabold">
                3 Failed Attempts
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-700">
              Account <strong className="text-rose-900 font-mono">{lockedUserEmail}</strong> has entered 3 incorrect passwords. Access has been suspended for 5 minutes.
            </p>
            <div className="p-3 bg-white rounded-xl border border-rose-200 flex items-center justify-between font-mono">
              <div className="flex items-center gap-2 text-rose-700 font-bold text-xs">
                <FiClock className="text-rose-600 animate-spin" />
                <span>Retry Cooldown Timer:</span>
              </div>
              <span className="text-base font-extrabold text-rose-600 bg-rose-100 px-2.5 py-0.5 rounded-lg tracking-widest">
                {formatTime(lockoutSeconds)}
              </span>
            </div>
          </div>
        )}

        {/* Remaining Attempts Warning Banner */}
        {!isLocked && attemptsRemaining < 3 && attemptsRemaining > 0 && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-800 text-xs font-sans flex items-center gap-2">
            <FiAlertCircle size={16} className="text-amber-600 shrink-0" />
            <span>
              <strong>Security Alert:</strong> {attemptsRemaining} {attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining before this account is locked for 5 minutes.
            </span>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && !isLocked && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-700 text-xs font-bold flex items-center gap-2">
            <FiAlertCircle size={18} className="shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* 4-Field Form */}
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          
          {/* Account Role */}
          <div>
            <label className="text-[11px] text-slate-700 uppercase font-bold block mb-1.5">
              Account Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl py-2.5 px-3 text-xs text-slate-900 focus:outline-none focus:border-blue-500 cursor-pointer font-bold"
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          {/* User Name (Optional) */}
          <div>
            <label className="text-[11px] text-slate-700 uppercase font-bold block mb-1.5">
              User Name <span className="text-[10px] text-slate-400 font-normal lowercase">(optional)</span>
            </label>
            <div className="relative">
              <FiUser className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="e.g. Choudhary Chirag"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-900 focus:outline-none focus:border-blue-500 font-sans"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-sans">
              This name will be displayed in the top navbar.
            </p>
          </div>

          {/* User ID / Email */}
          <div>
            <label className="text-[11px] text-slate-700 uppercase font-bold block mb-1.5">
              User ID / Email Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <FiMail className="absolute left-3.5 top-3.5 text-slate-400" size={16} />
              <input
                type="email"
                required
                placeholder="e.g. chirag@estatex.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-900 focus:outline-none focus:border-blue-500 font-sans"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-sans">
              Lockout security is tracked strictly per unique User ID / Email.
            </p>
          </div>

          {/* Password (Protected: Disabled until User ID/Email is provided, or if locked) */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[11px] text-slate-700 uppercase font-bold flex items-center gap-1.5">
                <span>Password</span>
                {!isEmailEntered && (
                  <span className="text-[10px] text-amber-600 font-mono font-semibold">(Enter User ID first)</span>
                )}
              </label>
              <Link to="/forgot-password" className="text-[10px] font-bold text-blue-600 hover:underline font-mono">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <FiLock className={`absolute left-3.5 top-3.5 ${!isEmailEntered ? 'text-slate-300' : isLocked ? 'text-rose-400' : 'text-slate-400'}`} size={16} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                disabled={!isEmailEntered || isLocked}
                placeholder={
                  !isEmailEntered 
                    ? "Enter User ID / Email above first..." 
                    : isLocked 
                    ? `Locked (Retry in ${formatTime(lockoutSeconds)})` 
                    : "••••••••"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded-xl py-2.5 pl-10 pr-10 text-xs font-sans transition ${
                  !isEmailEntered 
                    ? 'bg-slate-100 border border-dashed border-slate-300 text-slate-400 cursor-not-allowed select-none' 
                    : isLocked 
                    ? 'bg-rose-50 border border-rose-300 text-rose-500 cursor-not-allowed'
                    : 'bg-white border border-slate-300 text-slate-900 focus:outline-none focus:border-blue-500'
                }`}
              />
              {isEmailEntered && !isLocked && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              )}
            </div>
            {!isEmailEntered && (
              <p className="text-[10px] text-amber-600 font-sans mt-1.5 flex items-center gap-1">
                <span>🔒</span> Enter your User ID / Email address above to unlock the password input.
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !isEmailEntered || isLocked}
            className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 mt-2 shadow-md ${
              isLocked
                ? 'bg-rose-500 text-white cursor-not-allowed'
                : !isEmailEntered
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300'
                : 'bg-blue-600 hover:bg-blue-500 text-white cursor-pointer'
            }`}
          >
            {loading ? (
              'Authenticating...'
            ) : isLocked ? (
              <>
                <FiClock size={14} className="animate-spin" /> Locked ({formatTime(lockoutSeconds)} remaining)
              </>
            ) : !isEmailEntered ? (
              'Enter User ID / Email First'
            ) : (
              <>
                <span>Sign In & Access Console</span> <FiArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        {/* Bottom Link */}
        <div className="text-center text-xs text-slate-500 pt-2 font-sans">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline">
            Register Portal Access
          </Link>
        </div>

      </div>
    </div>
  );
};
