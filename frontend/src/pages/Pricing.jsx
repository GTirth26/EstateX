import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiCheck, FiCpu, FiShield, FiAward, FiZap, FiCreditCard, FiCheckCircle, FiLock, FiX, FiArrowRight, FiDollarSign } from 'react-icons/fi';
import { useCurrency } from '../contexts/CurrencyContext';
import { useAuth } from '../contexts/AuthContext';

export const Pricing = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const { user } = useAuth();

  const [activePlan, setActivePlan] = useState(() => {
    const currentUserStr = localStorage.getItem('estatex_current_user');
    if (!currentUserStr) return 'starter';
    try {
      const u = JSON.parse(currentUserStr);
      return u?.plan || localStorage.getItem('estatex_plan') || 'starter';
    } catch (e) {
      return 'starter';
    }
  });

  // Modal State
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'online'
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (user) {
      setCustomerName(user.name || '');
      setCustomerEmail(user.email || '');
      setActivePlan(user.plan || localStorage.getItem('estatex_plan') || 'starter');
    } else {
      setCustomerName('');
      setCustomerEmail('');
      setActivePlan('starter');
    }
  }, [user]);

  const plans = [
    {
      id: "starter",
      name: "Starter Investor",
      price: 0,
      period: "Always Active (Lifetime Access)",
      desc: "Ideal for private individuals exploring international luxury real estate listings.",
      badge: "Basic Access",
      durationBadge: "Always Active",
      unlockedFeatures: "Villa Opening Date only",
      features: [
        "Access to global luxury catalog (20+ Smart City Holdings)",
        "✅ Villa Opening Date Telemetry (Always Active)",
        "🔒 Premium Closing Date (Wealth Tier Required)",
        "🔒 Buyer Purchase Name (Sovereign Tier Required)",
        "Basic Mortgage EMI Calculator",
        "Save up to 5 properties in Wishlist"
      ],
      popular: false,
      color: "border-slate-200 bg-white"
    },
    {
      id: "wealth",
      name: "Wealth Advisory",
      price: 24900,
      period: "8 Months Active Validity",
      desc: "Designed for high-net-worth investors seeking priority access and complete closing dates.",
      badge: "Most Popular",
      durationBadge: "8 Months Duration",
      unlockedFeatures: "Villa Opening Date + Premium Closing Date",
      features: [
        "Everything in Starter Investor",
        "⏱️ Active for 8 Months (Auto-renewal option)",
        "✅ Villa Opening Date Telemetry",
        "✅ Verified Premium Closing Date Telemetry",
        "🔒 Buyer Purchase Name (Sovereign Tier Required)",
        "Unlimited Property Wishlist & Comparison Matrix",
        "3D Digital Twin VR Room Tours",
        "Dedicated AI Advisor Chat Assistant 24/7"
      ],
      popular: true,
      color: "border-blue-400 bg-blue-50/40 shadow-blue-500/10"
    },
    {
      id: "sovereign",
      name: "Sovereign Capital",
      price: 99900,
      period: "12 Months Full Year Validity",
      desc: "For institutional funds and family offices requiring full buyer identity & transaction intelligence.",
      badge: "Enterprise Grade",
      durationBadge: "12 Months Duration",
      unlockedFeatures: "Opening Date + Closing Date + Buyer Purchase Name & Private Syndicate Intelligence",
      features: [
        "Everything in Wealth Advisory",
        "⏱️ Active for 12 Months (Full 1-Year Sovereign License)",
        "✅ Villa Opening Date Telemetry",
        "✅ Verified Premium Closing Date Telemetry",
        "✅ Buyer Purchase Name & Private Syndicate Details",
        "✅ Net Worth & Helipad Verification Nodes",
        "Custom Municipal Land Registry Data Extraction",
        "Helicopter & Superyacht Charter Visit Coordination"
      ],
      popular: false,
      color: "border-purple-300 bg-purple-50/30"
    }
  ];

  const handleOpenCheckout = (plan) => {
    setSelectedPlan(plan);
    setPaymentSuccess(false);
    setErrorMessage('');
  };

  const handleProcessPayment = (e) => {
    e.preventDefault();
    if (!customerName || !customerEmail) {
      setErrorMessage("Please enter your name and email.");
      return;
    }
    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv)) {
      setErrorMessage("Please complete all credit/debit card fields.");
      return;
    }
    if (paymentMethod === 'online' && !upiId && !selectedBank) {
      setErrorMessage("Please enter UPI ID or choose a Bank.");
      return;
    }

    setErrorMessage('');
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      // Calculate duration & expiry dates
      const now = new Date();
      let expiresAt = null;
      let durationText = 'Lifetime';
      
      if (selectedPlan.id === 'wealth') {
        const exp = new Date(now);
        exp.setMonth(exp.getMonth() + 8);
        expiresAt = exp.toISOString();
        durationText = '8 Months';
      } else if (selectedPlan.id === 'sovereign') {
        const exp = new Date(now);
        exp.setFullYear(exp.getFullYear() + 1);
        expiresAt = exp.toISOString();
        durationText = '12 Months';
      }

      const txnId = 'TXN-ESTX-' + Math.floor(100000 + Math.random() * 900000);
      const subRecord = {
        txnId,
        email: customerEmail.toLowerCase().trim(),
        name: customerName.trim(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        amount: selectedPlan.price,
        duration: durationText,
        purchasedAt: now.toISOString(),
        purchasedAtFormatted: now.toLocaleString(),
        expiresAt: expiresAt,
        expiresAtFormatted: expiresAt ? new Date(expiresAt).toLocaleDateString() : 'Never (Lifetime)',
        status: 'Active',
        paymentMethod: paymentMethod.toUpperCase(),
        paymentDetails: paymentMethod === 'card' 
          ? `Card ending ${cardNumber.slice(-4) || '8842'}` 
          : `Online / UPI (${upiId || selectedBank || 'Direct NetBanking'})`
      };

      // 1. Save to persistent estatex_subscriptions list for email retrieval
      const existingSubs = JSON.parse(localStorage.getItem('estatex_subscriptions') || '[]');
      const filteredSubs = existingSubs.filter(s => s.email.toLowerCase() !== customerEmail.toLowerCase().trim());
      filteredSubs.unshift(subRecord);
      localStorage.setItem('estatex_subscriptions', JSON.stringify(filteredSubs));

      // 2. Persist active plan and active subscription
      localStorage.setItem('estatex_plan', selectedPlan.id);
      localStorage.setItem('estatex_active_subscription', JSON.stringify(subRecord));
      setActivePlan(selectedPlan.id);

      // 3. Update user object if present
      const userStr = localStorage.getItem('estatex_user');
      if (userStr) {
        try {
          const u = JSON.parse(userStr);
          u.plan = selectedPlan.id;
          u.subscription = subRecord;
          localStorage.setItem('estatex_user', JSON.stringify(u));
        } catch (err) {}
      }

      // 4. Log transaction in Admin Telemetry
      const logs = JSON.parse(localStorage.getItem('estatex_activity_logs') || '[]');
      logs.unshift({
        timestamp: now.toLocaleString(),
        role: 'member',
        email: customerEmail,
        action: `Plan Activated: [${selectedPlan.name}] (${durationText} - Txn: ${txnId}) via ${paymentMethod.toUpperCase()}`
      });
      localStorage.setItem('estatex_activity_logs', JSON.stringify(logs));

      // 5. Trigger payment success state & dispatch global events
      setPaymentSuccess(true);
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new Event('estatex_plan_change'));
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-12 px-4 sm:px-6 lg:px-8 font-mono">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2">
            <span className="px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-block shadow-xs">
              Sovereign Membership Tiers
            </span>
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1 shadow-xs">
              <FiCheckCircle /> Active Plan: {plans.find(p => p.id === activePlan)?.name}
            </span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase font-display text-slate-900">
            Advisory & Property Telemetry Plans
          </h1>
          <p className="text-xs text-slate-500 font-sans leading-relaxed">
            Choose your membership tier to unlock progressive property telemetry: Opening Dates, Closing Dates, and Buyer Intelligence.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const isCurrent = activePlan === plan.id;
            return (
              <div 
                key={plan.id}
                className={`p-8 rounded-3xl border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-8 relative ${plan.color} ${plan.popular ? 'scale-105 border-blue-500 shadow-md ring-2 ring-blue-500/20' : ''}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-md">
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">{plan.badge}</span>
                    <h3 className="text-2xl font-extrabold uppercase font-display text-slate-900">{plan.name}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">{plan.desc}</p>
                  </div>

                  <div className="py-4 border-y border-slate-100 space-y-1">
                    <p className="text-3xl font-extrabold text-blue-600 font-mono">
                      {plan.price === 0 ? "Free" : formatPrice(plan.price)}
                    </p>
                    <span className="text-[11px] font-mono text-slate-400 block">{plan.period}</span>
                  </div>

                  {/* Telemetry Unlocked Badge */}
                  <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1 text-xs">
                    <span className="text-[10px] text-blue-600 uppercase font-bold tracking-wider block">Unlocked Telemetry</span>
                    <p className="text-[11px] font-bold text-slate-800">{plan.unlockedFeatures}</p>
                  </div>

                  <ul className="space-y-3 text-xs font-sans">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-slate-700">
                        <span className="text-sm shrink-0">{feat.startsWith('🔒') ? '🔒' : '✅'}</span>
                        <span className={feat.startsWith('🔒') ? 'text-slate-400' : 'font-medium'}>{feat.replace(/^[🔒✅]\s*/, '')}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleOpenCheckout(plan)}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest transition cursor-pointer shadow-md flex items-center justify-center gap-2 ${
                    isCurrent
                      ? 'bg-emerald-600 text-white cursor-default'
                      : plan.popular 
                        ? 'bg-blue-600 hover:bg-blue-500 text-white' 
                        : 'bg-slate-900 hover:bg-blue-600 text-white'
                  }`}
                >
                  {isCurrent ? <><FiCheckCircle size={14} /> Current Active Plan</> : <><span>Select {plan.name}</span> <FiArrowRight size={13} /></>}
                </button>
              </div>
            );
          })}
        </div>

      </div>

      {/* ================= PAYMENT & MEMBERSHIP CHECKOUT MODAL ================= */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto animate-fadeIn">
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedPlan(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <FiX size={20} />
            </button>

            {/* Modal Header */}
            <div className="space-y-1">
              <span className="text-[10px] text-blue-600 uppercase font-bold tracking-widest block">
                Secure Membership Checkout
              </span>
              <h3 className="text-xl font-extrabold uppercase font-display text-slate-900">
                Activate {selectedPlan.name}
              </h3>
              <p className="text-xs text-slate-500 font-sans">
                Price: <strong className="text-blue-600">{selectedPlan.price === 0 ? 'Free' : formatPrice(selectedPlan.price)}</strong> // Instant Telemetry Activation
              </p>
            </div>

            {paymentSuccess ? (
              /* Success Screen */
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-scaleIn">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto text-2xl shadow-md">
                  <FiCheckCircle />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-emerald-900 uppercase font-display">Payment Successful!</h4>
                  <p className="text-xs text-emerald-700 font-sans mt-1">
                    Your account has been upgraded to <strong>{selectedPlan.name}</strong>. Telemetry levels have been unlocked.
                  </p>
                </div>
                <button
                  onClick={() => { setSelectedPlan(null); navigate('/properties'); }}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md"
                >
                  Explore Unlocked Properties Catalog →
                </button>
              </div>
            ) : (
              /* Checkout Form */
              <form onSubmit={handleProcessPayment} className="space-y-4 font-sans">
                
                {errorMessage && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                    {errorMessage}
                  </div>
                )}

                {/* Customer Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-700 uppercase font-bold block mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Choudhary Chirag"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-700 uppercase font-bold block mb-1">Email Endpoint</label>
                    <input
                      type="email"
                      required
                      placeholder="chirag@estatex.ai"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {/* Payment Method Selector (Card vs Online Payment) */}
                {selectedPlan.price > 0 && (
                  <div className="space-y-3 pt-2">
                    <label className="text-[11px] text-slate-700 uppercase font-bold block">
                      Choose Payment Method
                    </label>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition ${
                          paymentMethod === 'card' 
                            ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-xs' 
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <FiCreditCard size={15} /> Credit / Debit Card
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('online')}
                        className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition ${
                          paymentMethod === 'online' 
                            ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-xs' 
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        <FiZap size={15} /> Online UPI / NetBanking
                      </button>
                    </div>

                    {/* Method 1: Credit / Debit Card Form */}
                    {paymentMethod === 'card' && (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-fadeIn">
                        <div>
                          <label className="text-[10px] text-slate-600 uppercase font-bold block mb-1">Cardholder Name</label>
                          <input
                            type="text"
                            placeholder="Name on card"
                            value={cardHolder}
                            onChange={(e) => setCardHolder(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-600 uppercase font-bold block mb-1">Card Number</label>
                          <input
                            type="text"
                            maxLength={19}
                            placeholder="4532 8892 1029 4482"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                            className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs text-slate-900 font-mono focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-slate-600 uppercase font-bold block mb-1">Expiry (MM/YY)</label>
                            <input
                              type="text"
                              maxLength={5}
                              placeholder="12/28"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs text-slate-900 font-mono text-center focus:outline-none focus:border-blue-500"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-600 uppercase font-bold block mb-1">CVV / CVC</label>
                            <input
                              type="password"
                              maxLength={4}
                              placeholder="•••"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs text-slate-900 font-mono text-center focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Method 2: Online UPI / NetBanking */}
                    {paymentMethod === 'online' && (
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 animate-fadeIn">
                        <div>
                          <label className="text-[10px] text-slate-600 uppercase font-bold block mb-1">Instant UPI ID</label>
                          <input
                            type="text"
                            placeholder="username@okhdfcbank / username@upi"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs text-slate-900 font-mono focus:outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-600 uppercase font-bold block mb-1">Or Select NetBanking Bank</label>
                          <select
                            value={selectedBank}
                            onChange={(e) => setSelectedBank(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-xl p-2 text-xs text-slate-900 focus:outline-none focus:border-blue-500 cursor-pointer"
                          >
                            <option value="HDFC Bank">HDFC Bank Sovereign Portal</option>
                            <option value="ICICI Bank">ICICI Bank Private Banking</option>
                            <option value="SBI">State Bank of India Corporate</option>
                            <option value="Axis Bank">Axis Bank Burgundy</option>
                          </select>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-2 mt-4 font-mono transition"
                >
                  {isProcessing ? (
                    'Processing Secure Authorization...'
                  ) : (
                    <>
                      <FiLock size={14} />
                      <span>{selectedPlan.price === 0 ? 'Activate Free Plan' : `Authorize & Pay ${formatPrice(selectedPlan.price)}`}</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
