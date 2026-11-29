import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCpu, FiX, FiSend, FiActivity, FiHome, FiTrendingUp } from 'react-icons/fi';
import axios from 'axios';

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Welcome to EstateX AI Telemetry Node. Ask me about luxury holdings, pricing, or ROI forecasts.' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [properties, setProperties] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/properties')
      .then(res => setProperties(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    setMessages(prev => [...prev, { id: Date.now(), type: 'user', text }]);
    if (!textToSend) setInputValue('');

    setTimeout(() => {
      let reply = "Querying sovereign registries. Try asking for 'mansions', 'ROI', or 'Monaco penthouses'.";
      const q = text.toLowerCase();
      if (q.includes('mansion') || q.includes('luxury') || q.includes('villa')) {
        const list = properties.filter(p => p.type === 'Villa' || p.type === 'Mansion');
        if (list.length > 0) {
          reply = `Found ${list.length} luxury mansions. Recommended: ${list[0].title} in ${list[0].city}.`;
        }
      } else if (q.includes('price') || q.includes('predict') || q.includes('yield')) {
        reply = "EstateX AI Valuation telemetry projects an average 12.8% 5Y CAGR yield across world capitals.";
      }
      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-mono">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="mb-4 w-80 sm:w-88 h-[440px] rounded-3xl bg-white/95 border border-slate-200 backdrop-blur-2xl shadow-2xl flex flex-col overflow-hidden text-slate-900"
          >
            {/* Header */}
            <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs">
                  <FiCpu />
                </div>
                <span className="text-xs font-extrabold uppercase font-display text-slate-900">EstateX AI Advisor</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <FiX size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3 flex flex-col text-xs font-sans">
              {messages.map(msg => (
                <div 
                  key={msg.id}
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    msg.type === 'bot' 
                      ? 'bg-slate-100 text-slate-800 self-start border border-slate-200 rounded-tl-none font-medium' 
                      : 'bg-blue-600 text-white self-end rounded-tr-none font-medium shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Input Bar */}
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="p-2.5 border-t border-slate-100 bg-white flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask AI Advisor..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:border-blue-500 font-sans"
              />
              <button type="submit" className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl cursor-pointer shadow-xs">
                <FiSend size={13} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-13 h-13 bg-gradient-to-tr from-blue-600 to-sky-500 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-105 transition-all cursor-pointer border-2 border-white"
        title="Open AI Real Estate Advisor"
      >
        <FiCpu size={22} className="animate-pulse" />
      </button>
    </div>
  );
}

export default AIChatWidget;
