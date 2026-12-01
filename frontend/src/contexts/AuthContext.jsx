import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API_URL = 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('estatex_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('estatex_token');
      localStorage.removeItem('estatex_current_user');
      localStorage.removeItem('estatex_user');
    }
    return Promise.reject(error);
  }
);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('estatex_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCurrentUser = async () => {
      const storedToken = localStorage.getItem('estatex_token');
      if (!storedToken) {
        setToken(null);
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        const response = await api.get('/auth/me');
        if (response.data?.user) {
          setUser(response.data.user);
          localStorage.setItem('estatex_current_user', JSON.stringify(response.data.user));
          localStorage.setItem('estatex_user', JSON.stringify(response.data.user));
        }
      } catch (err) {
        // Fallback to local session user only if valid JSON exists
        try {
          const savedUser = JSON.parse(localStorage.getItem('estatex_current_user') || 'null');
          if (savedUser && savedUser.email) {
            setUser(savedUser);
          } else {
            setUser(null);
            setToken(null);
          }
        } catch (e) {
          setUser(null);
          setToken(null);
        }
      } finally {
        setLoading(false);
      }
    };
    loadCurrentUser();
  }, [token]);

  const checkLockout = async (email) => {
    if (!email) return { isLocked: false, remainingSeconds: 0, attemptsRemaining: 3 };
    const cleanEmail = email.trim().toLowerCase();
    try {
      const res = await api.get(`/auth/lockout-status?email=${encodeURIComponent(cleanEmail)}`);
      return res.data;
    } catch (err) {
      const localLock = localStorage.getItem(`estatex_lockout_${cleanEmail}`);
      if (localLock) {
        const lockUntil = parseInt(localLock, 10);
        const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
        if (remaining > 0) {
          return { isLocked: true, remainingSeconds: remaining, lockUntil, attemptsRemaining: 0 };
        }
        localStorage.removeItem(`estatex_lockout_${cleanEmail}`);
        localStorage.removeItem(`estatex_offline_attempts_${cleanEmail}`);
      }
      const attempts = parseInt(localStorage.getItem(`estatex_offline_attempts_${cleanEmail}`) || '0', 10);
      return { isLocked: false, remainingSeconds: 0, attemptsRemaining: Math.max(0, 3 - attempts) };
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    const cleanEmail = (email || '').trim().toLowerCase();
    try {
      const response = await api.post('/auth/login', { 
        email: cleanEmail, 
        password 
      });
      const { token: receivedToken, user: receivedUser } = response.data;
      
      localStorage.setItem('estatex_token', receivedToken);
      localStorage.setItem('estatex_current_user', JSON.stringify(receivedUser));
      localStorage.setItem('estatex_user', JSON.stringify(receivedUser));
      localStorage.removeItem(`estatex_lockout_${cleanEmail}`);
      localStorage.removeItem(`estatex_offline_attempts_${cleanEmail}`);
      
      setToken(receivedToken);
      setUser(receivedUser);
      setLoading(false);
      
      window.dispatchEvent(new Event('storage'));
      return { success: true, user: receivedUser };
    } catch (err) {
      if (err.response?.status) {
        setLoading(false);
        const data = err.response?.data || {};
        const message = data.message || 'Invalid email or password.';
        return { 
          success: false, 
          message,
          isLocked: data.isLocked || (err.response?.status === 423),
          remainingSeconds: data.remainingSeconds || 0,
          lockUntil: data.lockUntil || null,
          attemptsRemaining: data.attemptsRemaining !== undefined ? data.attemptsRemaining : null
        };
      }

      // Offline / Static Hosting (GitHub Pages) Demo Fallback
      const localLock = localStorage.getItem(`estatex_lockout_${cleanEmail}`);
      if (localLock) {
        const lockUntil = parseInt(localLock, 10);
        const remaining = Math.ceil((lockUntil - Date.now()) / 1000);
        if (remaining > 0) {
          setLoading(false);
          return {
            success: false,
            message: 'Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.',
            isLocked: true,
            remainingSeconds: remaining,
            lockUntil,
            attemptsRemaining: 0
          };
        }
        localStorage.removeItem(`estatex_lockout_${cleanEmail}`);
        localStorage.removeItem(`estatex_offline_attempts_${cleanEmail}`);
      }

      const isTirthAdmin = cleanEmail === 'tirthgandhi154@gmail.com';
      const isAdmin = isTirthAdmin || cleanEmail === 'admin@estatex.com' || cleanEmail === 'admin' || cleanEmail.includes('admin');
      const isSeller = cleanEmail.includes('seller') || cleanEmail.includes('agent');
      const role = isAdmin ? 'admin' : (isSeller ? 'seller' : 'buyer');
      const demoToken = 'demo-jwt-token-' + Date.now();
      
      // Check if user was registered in local session
      let registeredAccount = null;
      try {
        const registeredUsers = JSON.parse(localStorage.getItem('estatex_registered_users') || '{}');
        registeredAccount = registeredUsers[cleanEmail] || null;
      } catch (e) {
        registeredAccount = null;
      }
      const isRegisteredMatch = Boolean(registeredAccount && registeredAccount.password === password);

      // Valid for Tirth admin, password123, matching ID & Password rule, or registered account
      const isTirthPasswordValid = isTirthAdmin && (password === 'Tirth@1980' || password === 'password123');
      const isStandardValid = password === 'password123' || password === cleanEmail || password === (email || '').trim();

      if (isTirthPasswordValid || isStandardValid || isRegisteredMatch) {
        const demoUser = {
          _id: isTirthAdmin ? 'u0-tirth' : ('demo-' + cleanEmail.replace(/[^a-zA-Z0-9]/g, '')),
          name: registeredAccount?.name || (isTirthAdmin ? 'gandhi tirth' : (isAdmin ? 'System Administrator' : cleanEmail.split('@')[0])),
          email: cleanEmail,
          role: registeredAccount?.role || role
        };

        localStorage.setItem('estatex_token', demoToken);
        localStorage.setItem('estatex_current_user', JSON.stringify(demoUser));
        localStorage.setItem('estatex_user', JSON.stringify(demoUser));
        localStorage.removeItem(`estatex_lockout_${cleanEmail}`);
        localStorage.removeItem(`estatex_offline_attempts_${cleanEmail}`);

        setToken(demoToken);
        setUser(demoUser);
        setLoading(false);
        window.dispatchEvent(new Event('storage'));
        return { success: true, user: demoUser };
      }

      // Track failed offline login attempts per user ID
      const prevAttempts = parseInt(localStorage.getItem(`estatex_offline_attempts_${cleanEmail}`) || '0', 10);
      const nextAttempts = prevAttempts + 1;
      if (nextAttempts >= 3) {
        const lockUntil = Date.now() + 5 * 60 * 1000;
        localStorage.setItem(`estatex_lockout_${cleanEmail}`, String(lockUntil));
        localStorage.removeItem(`estatex_offline_attempts_${cleanEmail}`);
        setLoading(false);
        return {
          success: false,
          message: 'Security Alert: Account temporarily locked for 5 minutes due to 3 consecutive failed password attempts.',
          isLocked: true,
          remainingSeconds: 300,
          lockUntil,
          attemptsRemaining: 0
        };
      }

      localStorage.setItem(`estatex_offline_attempts_${cleanEmail}`, String(nextAttempts));
      const remainingAttempts = 3 - nextAttempts;
      setLoading(false);
      return { 
        success: false, 
        message: `Invalid credentials. ${remainingAttempts} ${remainingAttempts === 1 ? 'attempt' : 'attempts'} remaining before a 5-minute security lockout.`,
        isLocked: false,
        remainingSeconds: 0,
        lockUntil: null,
        attemptsRemaining: remainingAttempts
      };
    }
  };

  const register = async (name, email, password, role, agencyName) => {
    setLoading(true);
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name ? name.trim() : cleanEmail.split('@')[0];

    // Always cache registered credentials so sign-in will work immediately
    try {
      const registered = JSON.parse(localStorage.getItem('estatex_registered_users') || '{}');
      registered[cleanEmail] = { name: cleanName, password, role: role || 'buyer', agencyName: agencyName || '' };
      localStorage.setItem('estatex_registered_users', JSON.stringify(registered));
    } catch (e) {}

    try {
      const response = await api.post('/auth/register', { 
        name: cleanName, 
        email: cleanEmail, 
        password, 
        role: role || 'buyer', 
        agencyName: agencyName || '' 
      });
      const { token: receivedToken, user: receivedUser } = response.data;
      
      localStorage.setItem('estatex_token', receivedToken);
      localStorage.setItem('estatex_current_user', JSON.stringify(receivedUser));
      localStorage.setItem('estatex_user', JSON.stringify(receivedUser));
      
      setToken(receivedToken);
      setUser(receivedUser);
      setLoading(false);

      window.dispatchEvent(new Event('storage'));
      return { success: true, user: receivedUser };
    } catch (err) {
      // Offline / fallback registration
      const demoToken = 'demo-token-' + Date.now();
      const demoUser = {
        _id: 'u-' + Date.now(),
        name: cleanName,
        email: cleanEmail,
        role: role || 'buyer'
      };

      localStorage.setItem('estatex_token', demoToken);
      localStorage.setItem('estatex_current_user', JSON.stringify(demoUser));
      localStorage.setItem('estatex_user', JSON.stringify(demoUser));
      
      setToken(demoToken);
      setUser(demoUser);
      setLoading(false);

      window.dispatchEvent(new Event('storage'));
      return { success: true, user: demoUser };
    }
  };

  const logout = () => {
    localStorage.removeItem('estatex_token');
    localStorage.removeItem('estatex_current_user');
    localStorage.removeItem('estatex_user');
    setToken(null);
    setUser(null);
    window.dispatchEvent(new Event('storage'));
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAuthenticated, checkLockout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
