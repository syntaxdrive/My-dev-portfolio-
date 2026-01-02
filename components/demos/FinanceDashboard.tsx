import React, { useState, useEffect } from 'react';

const FinanceDashboard = () => {
  const [activeTimeframe, setActiveTimeframe] = useState('1D');
  const [btcPrice, setBtcPrice] = useState(64230.50);

  // Simulated live socket data
  useEffect(() => {
    const interval = setInterval(() => {
      setBtcPrice(prev => prev + (Math.random() - 0.5) * 50);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const ChartLine = () => (
    <svg className="w-full h-64 overflow-visible" viewBox="0 0 800 200" preserveAspectRatio="none">
      <defs>
        <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path 
        d="M0,150 C50,140 100,100 150,110 C200,120 250,160 300,130 C350,100 400,50 450,70 C500,90 550,110 600,90 C650,70 700,20 750,40 L800,30" 
        fill="none" 
        stroke="#22c55e" 
        strokeWidth="3" 
        strokeLinecap="round"
        className="drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]"
      />
      <path 
        d="M0,150 C50,140 100,100 150,110 C200,120 250,160 300,130 C350,100 400,50 450,70 C500,90 550,110 600,90 C650,70 700,20 750,40 L800,30 L800,200 L0,200 Z" 
        fill="url(#gradient)" 
      />
    </svg>
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-green-500/30">
      {/* Top Navigation */}
      <nav className="border-b border-white/5 bg-[#09090b]/80 backdrop-blur fixed top-0 w-full z-50 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            <span className="text-sm font-medium">Exit Demo</span>
          </a>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center font-bold text-black text-xs">N</div>
            <span className="font-bold tracking-tight">NEON<span className="text-green-500">TERMINAL</span></span>
          </div>
        </div>
        <div className="flex gap-4">
           <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full text-xs border border-white/10">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-green-400">Connected</span>
           </div>
           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 border border-white/10"></div>
        </div>
      </nav>

      <div className="pt-20 px-6 pb-6 grid grid-cols-12 gap-6 h-[calc(100vh-80px)]">
        
        {/* Left Sidebar */}
        <aside className="col-span-12 md:col-span-2 hidden md:flex flex-col gap-2">
          {['Dashboard', 'Markets', 'Exchange', 'Wallets', 'Analytics'].map((item, i) => (
            <button key={item} className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
              {item}
            </button>
          ))}
          <div className="mt-auto p-4 rounded-xl bg-gradient-to-br from-green-900/20 to-transparent border border-green-500/20">
            <p className="text-xs text-green-400 font-bold mb-1">PRO ACCOUNT</p>
            <p className="text-[10px] text-gray-400">Leverage unlocked up to 100x</p>
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-span-12 md:col-span-7 flex flex-col gap-6">
          {/* Chart Section */}
          <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <div>
                <div className="flex items-center gap-3 mb-1">
                   <h1 className="text-3xl font-bold">BTC/USD</h1>
                   <span className="bg-white/5 px-2 py-1 rounded text-xs text-gray-400">Bitcoin</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-mono font-medium tracking-tight">${btcPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  <span className="text-green-500 text-sm font-medium flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                    2.45%
                  </span>
                </div>
              </div>
              <div className="flex bg-black/50 p-1 rounded-lg border border-white/5">
                {['1H', '1D', '1W', '1M', '1Y'].map(t => (
                  <button 
                    key={t}
                    onClick={() => setActiveTimeframe(t)} 
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${activeTimeframe === t ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-1 w-full relative">
               <ChartLine />
               {/* Grid lines */}
               <div className="absolute inset-0 border-t border-white/5 top-1/4"></div>
               <div className="absolute inset-0 border-t border-white/5 top-2/4"></div>
               <div className="absolute inset-0 border-t border-white/5 top-3/4"></div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-6">
             {[
               { label: '24h Volume', val: '$42.5B', color: 'text-gray-200' },
               { label: 'Market Cap', val: '$1.2T', color: 'text-gray-200' },
               { label: 'Circulating', val: '19.4M', color: 'text-gray-200' }
             ].map((stat, i) => (
               <div key={i} className="bg-[#121214] border border-white/5 rounded-2xl p-4">
                  <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                  <p className={`text-xl font-bold ${stat.color}`}>{stat.val}</p>
               </div>
             ))}
          </div>
        </main>

        {/* Right Panel */}
        <aside className="col-span-12 md:col-span-3 flex flex-col gap-6">
          <div className="bg-[#121214] border border-white/5 rounded-2xl p-6 h-full">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Order Book</h3>
            <div className="space-y-1 font-mono text-xs">
              {[...Array(8)].map((_, i) => (
                <div key={`sell-${i}`} className="flex justify-between">
                  <span className="text-red-400">{(64250 + i * 5).toFixed(2)}</span>
                  <span className="text-gray-500">{(Math.random()).toFixed(4)}</span>
                </div>
              ))}
              <div className="py-2 border-y border-white/5 my-2 text-center text-lg font-bold text-white">
                 {btcPrice.toFixed(2)}
              </div>
              {[...Array(8)].map((_, i) => (
                <div key={`buy-${i}`} className="flex justify-between">
                  <span className="text-green-400">{(64200 - i * 5).toFixed(2)}</span>
                  <span className="text-gray-500">{(Math.random()).toFixed(4)}</span>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 bg-green-500 hover:bg-green-400 text-black font-bold py-3 rounded-lg transition-colors">
              Place Trade
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default FinanceDashboard;