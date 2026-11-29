import React, { useState } from 'react';
import { useCurrency } from '../contexts/CurrencyContext';
import { FiDollarSign, FiPercent, FiCalendar, FiPieChart, FiTrendingUp, FiCheckCircle } from 'react-icons/fi';

export const Mortgage = () => {
  const { formatPrice } = useCurrency();
  
  const [propertyValue, setPropertyValue] = useState(250000000); // 25 Cr INR
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [loanTermYears, setLoanTermYears] = useState(20);
  const [propertyTaxRate, setPropertyTaxRate] = useState(1.2);

  const downPaymentAmount = (propertyValue * downPaymentPercent) / 100;
  const principal = propertyValue - downPaymentAmount;

  const monthlyRate = interestRate / 12 / 100;
  const totalPayments = loanTermYears * 12;

  let monthlyPrincipalInterest = 0;
  if (principal > 0 && monthlyRate > 0) {
    monthlyPrincipalInterest = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
  }

  const monthlyTax = (propertyValue * (propertyTaxRate / 100)) / 12;
  const totalMonthlyPayment = Math.round(monthlyPrincipalInterest + monthlyTax);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-8 pt-32 pb-16 space-y-12 text-slate-900">
      
      {/* Header Title */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block">
          Quantum Financial Telemetry
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-display">
          Mortgage & ROI Advisory Calculator
        </h1>
        <p className="text-xs text-slate-500 font-mono leading-relaxed">
          Simulate real-time capital allocation, monthly installments (EMI), property tax estimates, and interest amortizations across global currencies.
        </p>
      </div>

      {/* Main Grid Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Controls Column */}
        <div className="lg:col-span-7 p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-4 flex items-center gap-2">
            <FiDollarSign className="text-blue-600" /> Capital Input Variables
          </h2>

          {/* Property Value Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-500 uppercase">Property Valuation</span>
              <span className="text-blue-600 font-bold">{formatPrice(propertyValue)}</span>
            </div>
            <input
              type="range"
              min="10000000"
              max="500000000"
              step="5000000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-100 h-2 rounded cursor-pointer"
            />
          </div>

          {/* Down Payment Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-500 uppercase">Down Payment ({downPaymentPercent}%)</span>
              <span className="text-blue-600 font-bold">{formatPrice(downPaymentAmount)}</span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-100 h-2 rounded cursor-pointer"
            />
          </div>

          {/* Interest Rate Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-500 uppercase">Annual Interest Rate</span>
              <span className="text-blue-600 font-bold">{interestRate}%</span>
            </div>
            <input
              type="range"
              min="3.5"
              max="14.5"
              step="0.25"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-100 h-2 rounded cursor-pointer"
            />
          </div>

          {/* Loan Duration Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-500 uppercase">Loan Tenure</span>
              <span className="text-blue-600 font-bold">{loanTermYears} Years ({totalPayments} Months)</span>
            </div>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={loanTermYears}
              onChange={(e) => setLoanTermYears(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-100 h-2 rounded cursor-pointer"
            />
          </div>

          {/* Property Tax Rate */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-500 uppercase">Estimated Annual Property Tax</span>
              <span className="text-blue-600 font-bold">{propertyTaxRate}%</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={propertyTaxRate}
              onChange={(e) => setPropertyTaxRate(Number(e.target.value))}
              className="w-full accent-blue-500 bg-slate-100 h-2 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-5 p-8 rounded-3xl bg-white border border-slate-200 backdrop-blur-xl shadow-2xl flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 border-b border-slate-200 pb-4 flex items-center gap-2">
              <FiPieChart className="text-blue-600" /> Payment Breakdown
            </h2>

            <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 text-center space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Total Monthly EMI</span>
              <p className="text-4xl font-extrabold text-blue-600 font-mono tracking-tight">
                {formatPrice(totalMonthlyPayment)}<span className="text-xs text-slate-500 font-normal">/mo</span>
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs pt-2">
              <div className="flex justify-between items-center p-3 rounded-xl bg-slate-100">
                <span className="text-slate-500">Principal Loan Amount</span>
                <span className="font-bold text-slate-900">{formatPrice(principal)}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-slate-100">
                <span className="text-slate-500">Monthly Principal & Interest</span>
                <span className="font-bold text-emerald-400">{formatPrice(Math.round(monthlyPrincipalInterest))}</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-xl bg-slate-100">
                <span className="text-slate-500">Monthly Property Tax (Est.)</span>
                <span className="font-bold text-purple-400">{formatPrice(Math.round(monthlyTax))}</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 text-[11px] text-slate-600 font-mono leading-relaxed flex items-start gap-2.5">
            <FiCheckCircle className="text-blue-600 shrink-0 mt-0.5" />
            <span>Mortgage estimates include compound municipal amortizations. Consult EstateX advisors for customized wealth structuring.</span>
          </div>

        </div>

      </div>

    </div>
  );
};
