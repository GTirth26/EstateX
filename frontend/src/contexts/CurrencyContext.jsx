import React, { createContext, useContext, useState } from 'react';

const RATES = {
  INR: { symbol: '₹', rate: 1, label: 'INR (₹)' },
  USD: { symbol: '$', rate: 0.0012, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.0011, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.00094, label: 'GBP (£)' },
  AED: { symbol: 'د.إ', rate: 0.0044, label: 'AED (د.إ)' }
};

const defaultFormatPrice = (priceInINR) => {
  if (!priceInINR) return '₹0';
  if (priceInINR >= 10000000) return `₹${(priceInINR / 10000000).toFixed(2)} Crore`;
  if (priceInINR >= 100000) return `₹${(priceInINR / 100000).toFixed(0)} Lakh`;
  return `₹${Math.round(priceInINR).toLocaleString()}`;
};

const CurrencyContext = createContext({
  currency: 'INR',
  setCurrency: () => {},
  formatPrice: defaultFormatPrice,
  RATES
});

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState('INR');

  const formatPrice = (priceInINR) => {
    if (!priceInINR) return '₹0';
    const config = RATES[currency] || RATES.INR;
    const converted = priceInINR * config.rate;

    if (currency === 'INR') {
      if (converted >= 10000000) return `₹${(converted / 10000000).toFixed(2)} Crore`;
      if (converted >= 100000) return `₹${(converted / 100000).toFixed(0)} Lakh`;
      return `₹${Math.round(converted).toLocaleString()}`;
    } else {
      if (converted >= 1000000) return `${config.symbol}${(converted / 1000000).toFixed(2)}M`;
      if (converted >= 1000) return `${config.symbol}${(converted / 1000).toFixed(0)}K`;
      return `${config.symbol}${Math.round(converted).toLocaleString()}`;
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, RATES }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
