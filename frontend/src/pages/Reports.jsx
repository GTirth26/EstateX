import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../contexts/CurrencyContext';
import { 
  FiFileText, 
  FiDownload, 
  FiTrendingUp, 
  FiPieChart, 
  FiFilter, 
  FiMapPin, 
  FiCheckCircle, 
  FiShield, 
  FiArrowRight, 
  FiCalendar, 
  FiBarChart2, 
  FiGlobe 
} from 'react-icons/fi';

export const Reports = () => {
  const { formatPrice } = useCurrency();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('all');
  const [downloadSuccess, setDownloadSuccess] = useState('');

  // Comprehensive Market Reports Data
  const reportsData = [
    {
      id: 'rep-q3-2026-mumbai',
      title: 'Q3 2026 Mumbai Ultra-Luxury Corridor Report',
      city: 'Mumbai',
      category: 'quarterly',
      publishDate: 'August 2026',
      readTime: '8 min read',
      fileSize: '4.2 MB',
      avgPriceSqFt: '₹142,500 / sq.ft',
      yoyGrowth: '+14.8%',
      rentalYield: '3.8% Net',
      hnwInflow: '+28% YoY',
      summary: 'Deep-dive analysis of prime corridors in Malabar Hill, Worli Sea Face, and Bandra West. Analyzes the impact of coastal road connectivity and corporate liquidity on trophy penthouse absorption rates.',
      highlights: [
        'Malabar Hill registered record ₹210,000/sq.ft penthouse transaction.',
        'Worli waterfront developments experienced 34% drop in inventory turnaround time.',
        'Foreign NRI capital inflow up 42% compared to Q3 2025.'
      ]
    },
    {
      id: 'rep-lon-prime-2026',
      title: 'Prime Central London Capital Appreciation Index',
      city: 'London',
      category: 'capital-appreciation',
      publishDate: 'July 2026',
      readTime: '12 min read',
      fileSize: '6.1 MB',
      avgPriceSqFt: '£2,850 / sq.ft',
      yoyGrowth: '+8.4%',
      rentalYield: '4.6% Net',
      hnwInflow: '+19% YoY',
      summary: 'Comprehensive audit of Mayfair, Belgravia, and Knightsbridge residential estates. Highlights institutional family office asset allocation, currency advantages for USD/INR investors, and historical tax resilience.',
      highlights: [
        'Belgravia heritage townhouses outperformed broader prime indices by 3.2%.',
        'International cash buyer transactions reached 68% of total volume.',
        '5-Year projected capital appreciation modeled at 7.2% CAGR.'
      ]
    },
    {
      id: 'rep-dxb-trophy-2026',
      title: 'Dubai Waterfront & Super-Prime Yield Analysis',
      city: 'Dubai',
      category: 'rental-yield',
      publishDate: 'August 2026',
      readTime: '10 min read',
      fileSize: '5.4 MB',
      avgPriceSqFt: 'AED 4,800 / sq.ft',
      yoyGrowth: '+21.2%',
      rentalYield: '7.8% Net',
      hnwInflow: '+44% YoY',
      summary: 'Examining Palm Jumeirah mansions, Dubai Hills golf estates, and Downtown branded penthouses. Includes zero-tax yield modeling and golden visa investment threshold benchmarks.',
      highlights: [
        'Palm Jumeirah luxury villas recorded highest rental yields across global gateway cities.',
        'Branded residences traded at an average 26% premium over unbranded stock.',
        'European and Asian HNWI migration drove 58% of new luxury purchases.'
      ]
    },
    {
      id: 'rep-nyc-manhattan-2026',
      title: 'Manhattan Trophy Tower & Penthouse Absorption Report',
      city: 'New York',
      category: 'quarterly',
      publishDate: 'June 2026',
      readTime: '9 min read',
      fileSize: '5.8 MB',
      avgPriceSqFt: '$3,450 / sq.ft',
      yoyGrowth: '+6.9%',
      rentalYield: '4.2% Net',
      hnwInflow: '+15% YoY',
      summary: 'Billionaires’ Row and Tribeca loft market intelligence. Evaluates institutional capital flights, interest rate stabilization, and ultra-high-net-worth real estate portfolio allocation strategies.',
      highlights: [
        'Tribeca full-floor lofts sustained lowest vacancy in 14 quarters.',
        'Cash acquisitions represented 78% of contracts above $15M.',
        'Private terrace and penthouse inventory down 18% YoY.'
      ]
    },
    {
      id: 'rep-ahmedabad-gift-2026',
      title: 'Ahmedabad & GIFT City Financial Hub Valuation Forecast',
      city: 'Ahmedabad',
      category: 'ai-forecast',
      publishDate: 'August 2026',
      readTime: '7 min read',
      fileSize: '3.8 MB',
      avgPriceSqFt: '₹14,200 / sq.ft',
      yoyGrowth: '+24.6%',
      rentalYield: '6.4% Net',
      hnwInflow: '+52% YoY',
      summary: 'Forecast on the GIFT City International Financial Services Centre (IFSC) residential boom, Bodakdev luxury villas, and SG Highway developments driven by global fintech expansions.',
      highlights: [
        'GIFT City SEZ residential zone appreciated 31% over past 18 months.',
        'Corporate lease demand generated highest net yield in western India.',
        'AI algorithmic valuation projects 18.5% annual CAGR through 2028.'
      ]
    },
    {
      id: 'rep-sg-waterfront-2026',
      title: 'Singapore Sentosa & Marina Bay Sovereign Wealth Flow',
      city: 'Singapore',
      category: 'capital-appreciation',
      publishDate: 'May 2026',
      readTime: '11 min read',
      fileSize: '6.5 MB',
      avgPriceSqFt: 'S$ 3,100 / sq.ft',
      yoyGrowth: '+7.6%',
      rentalYield: '3.9% Net',
      hnwInflow: '+22% YoY',
      summary: 'Analysis of family office inflows into Sentosa Cove ocean villas and Marina Bay luxury residences. Details regulatory stamp duty mitigation strategies and wealth preservation models.',
      highlights: [
        'Sentosa waterfront bungalows achieved highest capital retention in Southeast Asia.',
        'Tier-1 international family offices accounted for 48% of prime residential acquisitions.',
        'Green building certified assets fetched 12% valuation premiums.'
      ]
    }
  ];

  // Filtering Logic
  const filteredReports = reportsData.filter(report => {
    const matchesCategory = selectedCategory === 'all' || report.category === selectedCategory;
    const matchesCity = selectedCity === 'all' || report.city.toLowerCase() === selectedCity.toLowerCase();
    return matchesCategory && matchesCity;
  });

  const handleDownload = (report) => {
    // Generate and download a dynamic report dossier summary
    const content = `=====================================================
ESTATEX AI - LUXURY REAL ESTATE MARKET INTELLIGENCE REPORT
=====================================================
Report Title: ${report.title}
Market / City: ${report.city}
Publication Date: ${report.publishDate}
Document Reference: ${report.id.toUpperCase()}
Authority: EstateX Private Client Advisory & Telemetry Core

EXECUTIVE SUMMARY
-----------------
${report.summary}

KEY PERFORMANCE METRICS
-----------------------
Average Price / Sq.Ft: ${report.avgPriceSqFt}
Year-over-Year Appreciation: ${report.yoyGrowth}
Prime Net Rental Yield: ${report.rentalYield}
HNW Foreign Capital Inflow: ${report.hnwInflow}

KEY HIGHLIGHTS & OBSERVATIONS
-----------------------------
${report.highlights.map((h, i) => `${i + 1}. ${h}`).join('\n')}

DATA ATTRIBUTION & COMPLIANCE
-----------------------------
Data synthesized via EstateX Autonomous Real Estate Telemetry.
Aggregated from official municipal land registry data, verified RERA disclosures,
and empirical comparative market transactions.

For bespoke private client advisory or asset acquisition assistance:
Email: advisory@estatex.ai | Web: https://estatex.ai/reports
=====================================================
© ${new Date().getFullYear()} EstateX Luxury Real Estate & Private Client Advisory.`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.id}-market-dossier.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(`Downloaded executive brief for "${report.title}"`);
    setTimeout(() => setDownloadSuccess(''), 4500);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-20">
      
      {/* Hero Header Section */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 md:px-8 border-b border-slate-200/80 bg-gradient-to-b from-white to-slate-50/50">
        <div className="max-w-7xl mx-auto space-y-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <FiBarChart2 className="shrink-0" size={14} />
            <span>Private Client Research & Intelligence Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase font-display tracking-tight text-slate-900 max-w-4xl mx-auto">
            Global Luxury Real Estate <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500">Market Reports</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Institutional-grade market intelligence, capital appreciation indexes, and algorithmic yield forecasts synthesized for ultra-high-net-worth investors across prime global metropolises.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-4 text-left">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Covered Cities</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-0.5">6 Gateway Hubs</p>
              <span className="text-[11px] text-emerald-600 font-semibold">Tier-1 Metropolises</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Avg Global Yield</span>
              <p className="text-2xl font-extrabold text-blue-600 mt-0.5">5.1% Net</p>
              <span className="text-[11px] text-slate-500">Cross-asset benchmark</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Forecast Accuracy</span>
              <p className="text-2xl font-extrabold text-purple-600 mt-0.5">98.4%</p>
              <span className="text-[11px] text-slate-500">AI Telemetry Verified</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Cadence</span>
              <p className="text-2xl font-extrabold text-slate-900 mt-0.5">Quarterly</p>
              <span className="text-[11px] text-emerald-600 font-semibold">Real-time sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-10 space-y-8">
        
        {/* Success Alert */}
        {downloadSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center justify-between text-xs font-bold animate-fadeIn shadow-xs">
            <div className="flex items-center gap-2">
              <FiCheckCircle size={16} className="text-emerald-600 shrink-0" />
              <span>{downloadSuccess}</span>
            </div>
            <button onClick={() => setDownloadSuccess('')} className="text-emerald-600 hover:text-emerald-900 text-xs font-bold cursor-pointer">
              ✕
            </button>
          </div>
        )}

        {/* Filters Bar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {[
              { id: 'all', label: 'All Reports' },
              { id: 'quarterly', label: 'Quarterly Audits' },
              { id: 'capital-appreciation', label: 'Capital Appreciation' },
              { id: 'rental-yield', label: 'Rental Yields' },
              { id: 'ai-forecast', label: 'AI Forecasts' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* City Selector */}
          <div className="flex items-center gap-2 self-stretch md:self-auto">
            <span className="text-xs text-slate-500 font-bold uppercase whitespace-nowrap">Filter City:</span>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full md:w-auto bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Global Cities</option>
              <option value="Mumbai">Mumbai</option>
              <option value="London">London</option>
              <option value="Dubai">Dubai</option>
              <option value="New York">New York</option>
              <option value="Ahmedabad">Ahmedabad (GIFT City)</option>
              <option value="Singapore">Singapore</option>
            </select>
          </div>

        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredReports.map(report => (
            <div 
              key={report.id}
              className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                {/* Badges & Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-bold text-[10px] uppercase flex items-center gap-1">
                      <FiMapPin size={11} /> {report.city}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[10px] uppercase">
                      {report.category.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-[11px] font-mono">
                    <FiCalendar size={12} />
                    <span>{report.publishDate}</span>
                    <span>•</span>
                    <span>{report.readTime}</span>
                  </div>
                </div>

                {/* Title & Summary */}
                <div>
                  <h3 className="text-lg font-extrabold uppercase font-display text-slate-900 group-hover:text-blue-600 transition">
                    {report.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {report.summary}
                  </p>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 font-mono">
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">Avg / Sq.Ft</span>
                    <span className="text-xs font-bold text-slate-800">{report.avgPriceSqFt}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">YoY Growth</span>
                    <span className="text-xs font-bold text-emerald-600">{report.yoyGrowth}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">Net Yield</span>
                    <span className="text-xs font-bold text-blue-600">{report.rentalYield}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">HNW Inflow</span>
                    <span className="text-xs font-bold text-purple-600">{report.hnwInflow}</span>
                  </div>
                </div>

                {/* Key Highlights Bullet points */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Executive Highlights</span>
                  {report.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <FiCheckCircle size={13} className="text-blue-500 mt-0.5 shrink-0" />
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono text-slate-400">
                  Dossier: {report.fileSize} (TXT / PDF Ready)
                </span>
                <button
                  type="button"
                  onClick={() => handleDownload(report)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition cursor-pointer shadow-xs"
                >
                  <FiDownload size={13} />
                  <span>Download Brief</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Advisory Dossier Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest">
              <FiShield size={16} /> Private Client Research Desk
            </div>
            <h2 className="text-2xl font-extrabold uppercase font-display tracking-tight">
              Require a Bespoke Portfolio Feasibility Study?
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our Senior Institutional Analysts provide custom cross-border tax, yield projection, and micro-location feasibility dossiers tailored to your sovereign family office mandates.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/ai-assistant"
              className="px-5 py-3 rounded-2xl bg-white text-slate-900 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition shadow-md whitespace-nowrap"
            >
              Launch AI Advisor
            </Link>
            <Link
              to="/contact"
              className="px-5 py-3 rounded-2xl bg-blue-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-blue-500 transition shadow-md whitespace-nowrap"
            >
              Request Custom Report
            </Link>
          </div>
        </div>

      </section>

    </div>
  );
};

export default Reports;
