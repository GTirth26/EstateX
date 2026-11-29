import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mockProperties } from '../utils/mockProperties';
import { useCurrency } from '../contexts/CurrencyContext';
import { FiCpu, FiSend, FiUser, FiHome, FiTrendingUp, FiZap, FiCheckCircle, FiArrowRight, FiShield } from 'react-icons/fi';

export const AIAssistantPage = () => {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Greetings. I am the EstateX AI Sovereign Telemetry Advisor. How may I assist your portfolio today? You can inquire about trophy penthouses, 5-year CAGR forecasts, mortgage calculations, or verified smart city holdings.',
      properties: []
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textInput) => {
    const queryText = textInput || inputValue;
    if (!queryText.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: queryText, properties: [] };
    setMessages(prev => [...prev, userMsg]);
    if (!textInput) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const q = queryText.toLowerCase();
      let replyText = "Analyzing central registry logs. Here are matching sovereign holdings:";
      let matchedProps = [];

      if (q.includes('monaco') || q.includes('penthouse') || q.includes('luxury')) {
        matchedProps = mockProperties.filter(p => p.type === 'Penthouse' || p.city === 'Monaco');
        replyText = `Found ${matchedProps.length} verified trophy penthouses matching your parameters:`;
      } else if (q.includes('mumbai') || q.includes('india') || q.includes('ahmedabad') || q.includes('gift')) {
        matchedProps = mockProperties.filter(p => p.country === 'India');
        replyText = `Found ${matchedProps.length} smart city tech and seafront holdings across India:`;
      } else if (q.includes('rent') || q.includes('rental')) {
        matchedProps = mockProperties.filter(p => p.category === 'rent');
        replyText = `Found ${matchedProps.length} high-yield rental assets with verified leases:`;
      } else if (q.includes('cagr') || q.includes('yield') || q.includes('roi') || q.includes('growth')) {
        matchedProps = mockProperties.slice(0, 2);
        replyText = "AI Valuation Telemetry projects an average 14.2% 5-year CAGR across Monaco, Dubai, and Mumbai GIFT City. Recommended top picks:";
      } else {
        matchedProps = mockProperties.slice(0, 3);
        replyText = "Here are our top recommended global assets indexed for maximum yield and security:";
      }

      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'ai',
        text: replyText,
        properties: matchedProps
      }]);
    }, 600);
  };

  const promptPresets = [
    "Show me luxury penthouses in Monaco.",
    "Which smart cities offer highest 5Y CAGR growth?",
    "Find 4 BHK villas in Mumbai or London.",
    "Explain mortgage EMI down payment calculations."
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 py-12 px-4 sm:px-6 lg:px-8 font-mono">
      <div className="max-w-4xl mx-auto space-y-8 min-h-[85vh] flex flex-col">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 font-mono text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 shadow-xs">
            <FiCpu className="animate-pulse" /> All-in-One Conversational Assistant
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase font-display text-slate-900 tracking-tight">
            EstateX <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">AI Advisor</span> Console
          </h1>
          <p className="text-xs text-slate-500 font-sans max-w-xl mx-auto">
            Real-time conversational intelligence for property matching, valuation analytics, and investment advisory.
          </p>
        </div>

        {/* Preset Prompts */}
        <div className="flex gap-2 overflow-x-auto pb-1 text-xs font-mono scrollbar-thin">
          {promptPresets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(preset)}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 text-slate-700 hover:text-blue-600 shrink-0 cursor-pointer transition shadow-xs flex items-center gap-1.5"
            >
              <FiZap className="text-blue-600" size={12} /> {preset}
            </button>
          ))}
        </div>

        {/* Chat Messages Container */}
        <div className="flex-1 p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6 overflow-y-auto max-h-[520px] flex flex-col">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              
              {msg.sender === 'ai' && (
                <div className="h-9 w-9 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <FiCpu size={16} />
                </div>
              )}

              <div className="space-y-4 max-w-[85%]">
                <div className={`p-4 rounded-2xl text-xs leading-relaxed font-sans shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                    : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-none font-medium'
                }`}>
                  {msg.text}
                </div>

                {/* Inline Property Cards returned by AI */}
                {msg.properties && msg.properties.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 font-mono">
                    {msg.properties.map(prop => (
                      <div 
                        key={prop._id}
                        onClick={() => navigate(`/property/${prop._id}`)}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200 hover:border-blue-400 hover:shadow-md transition cursor-pointer space-y-2 group"
                      >
                        <div className="relative h-28 w-full overflow-hidden rounded-xl">
                          <img src={prop.images?.[0]} alt="" className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                          <span className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-0.5 rounded text-[9px] font-bold uppercase">
                            {prop.category === 'buy' ? 'For Sale' : 'For Rent'}
                          </span>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition truncate">{prop.title}</h4>
                          <p className="text-[10px] text-slate-500">{prop.city}, {prop.country}</p>
                          <p className="text-xs font-bold text-blue-600 mt-1">{formatPrice(prop.price)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {msg.sender === 'user' && (
                <div className="h-9 w-9 rounded-2xl bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <FiUser size={16} />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 items-center text-xs text-slate-400 font-mono italic">
              <div className="h-7 w-7 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <FiCpu size={14} className="animate-spin" />
              </div>
              <span>EstateX AI is querying global registry telemetry...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="p-2.5 rounded-2xl bg-white border border-slate-200 flex gap-2.5 shadow-md"
        >
          <input
            type="text"
            placeholder="Ask AI about trophy penthouses, 5Y ROI, locations, prices..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-transparent px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none font-sans"
          />
          <button 
            type="submit" 
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs uppercase cursor-pointer flex items-center gap-1.5 shadow-sm transition"
          >
            <FiSend size={13} /> Ask AI
          </button>
        </form>

      </div>
    </div>
  );
};
