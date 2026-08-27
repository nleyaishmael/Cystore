import React from 'react';
import { 
  ShoppingBag, 
  Search, 
  Sparkles, 
  Layers, 
  BarChart3, 
  ShieldCheck, 
  Coins, 
  Activity,
  ArrowUpRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { motion } from 'motion/react';

export const Header: React.FC = () => {
  const { 
    viewMode, 
    setViewMode, 
    cartItemCount, 
    setIsCartOpen, 
    searchQuery, 
    setSearchQuery,
    currency,
    setCurrency,
    referralCode,
    orders,
    simulateLiveTraffic
  } = useStore();

  return (
    <header className="sticky top-0 z-40 bg-[#faf8f5]/90 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      {/* Top micro-announcement banner */}
      {referralCode && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-stone-900 text-stone-200 px-4 py-1.5 text-xs font-medium flex items-center justify-between border-b border-stone-800"
        >
          <div className="flex items-center gap-2 mx-auto">
            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] uppercase tracking-wider font-semibold">
              Partner Referral
            </span>
            <span>You are shopping with partner code <strong className="text-amber-300 font-mono">"{referralCode}"</strong> — bonuses active at checkout.</span>
          </div>
          <button 
            onClick={simulateLiveTraffic}
            title="Simulate visitor click events to test the telemetry engine"
            className="hidden sm:flex items-center gap-1.5 text-stone-400 hover:text-amber-300 transition-colors cursor-pointer text-[11px] px-2 py-0.5 rounded bg-stone-800 hover:bg-stone-700 font-mono"
          >
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Simulate Traffic</span>
          </button>
        </motion.div>
      )}

      {/* Main navigation header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Brand */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={() => setViewMode('store')}
          >
            {/* Modern Minimalist cystore Logo */}
            <div className="relative w-10 h-10 rounded-2xl bg-stone-950 flex items-center justify-center text-white shadow-sm border border-stone-800 transition-transform group-hover:border-amber-500/50">
              <span className="font-mono font-extrabold text-sm tracking-tighter text-stone-100 flex items-center">
                cy<span className="w-1.5 h-1.5 rounded-full bg-amber-400 ml-0.5 inline-block"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-stone-950 font-display">
                  cy<span className="text-stone-700 font-light">store</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-100 text-amber-900 border border-amber-200/80 font-mono uppercase tracking-wider">
                  v2.6
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-normal">Digital Artifacts & Software Vault</p>
            </div>
          </motion.div>

          {/* Mode Navigation Switcher */}
          <nav className="hidden lg:flex items-center bg-stone-200/70 p-1.5 rounded-2xl border border-stone-300/60">
            <button
              id="nav-storefront-btn"
              onClick={() => setViewMode('store')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                viewMode === 'store'
                  ? 'bg-white text-stone-950 shadow-sm border border-stone-200/80 font-bold'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/40'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-amber-600" />
              <span>Storefront</span>
            </button>

            <button
              id="nav-customer-vault-btn"
              onClick={() => setViewMode('customer_library')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer relative ${
                viewMode === 'customer_library'
                  ? 'bg-white text-stone-950 shadow-sm border border-stone-200/80 font-bold'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/40'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Customer Vault</span>
              {orders.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] flex items-center justify-center font-bold font-mono">
                  {orders.length}
                </span>
              )}
            </button>

            <button
              id="nav-admin-ops-btn"
              onClick={() => setViewMode('admin_operations')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                viewMode === 'admin_operations'
                  ? 'bg-white text-stone-950 shadow-sm border border-stone-200/80 font-bold'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/40'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Store Operations</span>
              <span className="px-1 py-0.2 rounded bg-indigo-50 text-indigo-700 text-[9px] font-mono border border-indigo-200">
                Admin
              </span>
            </button>

            <button
              id="nav-admin-stats-btn"
              onClick={() => setViewMode('admin_statistics')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                viewMode === 'admin_statistics'
                  ? 'bg-white text-stone-950 shadow-sm border border-stone-200/80 font-bold'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/40'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 text-amber-600" />
              <span>Telemetry & Stats</span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </button>
          </nav>

          {/* Right Action Tools: Search, Currency, Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search bar */}
            {viewMode === 'store' && (
              <div className="relative hidden md:block w-48 lg:w-64">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="global-search-input"
                  type="text"
                  placeholder="Search eBooks, SaaS..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-stone-100/90 hover:bg-stone-200/70 focus:bg-white text-xs text-stone-800 rounded-xl border border-stone-200 focus:outline-none focus:border-stone-400 focus:ring-1 focus:ring-stone-400 transition-all placeholder:text-stone-400"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs font-bold"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            {/* Currency Selector */}
            <div className="flex items-center bg-stone-100 border border-stone-200 rounded-xl p-1 text-xs">
              <select
                id="currency-selector"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as any)}
                className="bg-transparent font-medium text-stone-700 focus:outline-none px-1 py-0.5 cursor-pointer text-xs"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="ETH">ETH (Ξ)</option>
                <option value="SOL">SOL (◎)</option>
              </select>
            </div>

            {/* Cart Button with Smooth Spring Bounce */}
            <motion.button
              id="header-cart-trigger"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 bg-stone-950 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors shadow-sm cursor-pointer border border-stone-800"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">Cart</span>
              {cartItemCount > 0 && (
                <motion.span 
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 rounded-full bg-amber-400 text-stone-950 font-extrabold text-[11px] flex items-center justify-center font-mono"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </motion.button>
          </div>

        </div>

        {/* Mobile View Switcher */}
        <div className="lg:hidden flex items-center justify-between pb-3 pt-1 border-t border-stone-200/60 overflow-x-auto gap-1 text-xs">
          <button
            onClick={() => setViewMode('store')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
              viewMode === 'store' ? 'bg-stone-950 text-white font-bold' : 'text-stone-600'
            }`}
          >
            Storefront
          </button>
          <button
            onClick={() => setViewMode('customer_library')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
              viewMode === 'customer_library' ? 'bg-stone-950 text-white font-bold' : 'text-stone-600'
            }`}
          >
            Customer Vault ({orders.length})
          </button>
          <button
            onClick={() => setViewMode('admin_operations')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
              viewMode === 'admin_operations' ? 'bg-stone-950 text-white font-bold' : 'text-stone-600'
            }`}
          >
            Admin Ops
          </button>
          <button
            onClick={() => setViewMode('admin_statistics')}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium ${
              viewMode === 'admin_statistics' ? 'bg-stone-950 text-white font-bold' : 'text-stone-600'
            }`}
          >
            Telemetry
          </button>
        </div>

      </div>
    </header>
  );
};

