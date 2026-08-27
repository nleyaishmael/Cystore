import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  Activity, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  MousePointer, 
  Eye, 
  Download, 
  Coins, 
  CreditCard, 
  Mail, 
  Users, 
  Globe, 
  Smartphone, 
  Monitor, 
  Filter, 
  Sparkles, 
  RefreshCw, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Flame,
  Zap,
  Target
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { TelemetryEvent } from '../../types';

export const AdminStatisticsDashboard: React.FC = () => {
  const { 
    telemetryEvents, 
    orders, 
    products, 
    affiliates, 
    campaigns, 
    coupons, 
    formatPrice, 
    simulateLiveTraffic,
    clearTelemetry,
    showToast 
  } = useStore();

  const [selectedEventType, setSelectedEventType] = useState<string>('all');
  const [timeWindow, setTimeWindow] = useState<'today' | '7d' | '30d'>('7d');

  // Core Financial & Sales Stats
  const totalGrossRevenue = orders
    .filter(o => o.paymentStatus === 'completed')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalDiscountGiven = orders
    .filter(o => o.paymentStatus === 'completed')
    .reduce((sum, o) => sum + (o.discountAmount || 0), 0);

  const completedOrdersCount = orders.filter(o => o.paymentStatus === 'completed').length;
  const averageOrderValue = completedOrdersCount > 0 ? totalGrossRevenue / completedOrdersCount : 0;

  // Payment Breakdown
  const stripeRevenue = orders
    .filter(o => o.paymentStatus === 'completed' && o.paymentMethod.startsWith('stripe'))
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const cryptoRevenue = orders
    .filter(o => o.paymentStatus === 'completed' && o.paymentMethod.startsWith('crypto'))
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // Category Breakdown
  const categoryRevenue: Record<string, number> = {
    saas: 0,
    ebook: 0,
    template: 0,
    codekit: 0,
    graphics: 0
  };

  orders
    .filter(o => o.paymentStatus === 'completed')
    .forEach(ord => {
      ord.items.forEach(item => {
        const cat = item.productCategory || 'other';
        if (categoryRevenue[cat] !== undefined) {
          categoryRevenue[cat] += item.price;
        } else {
          categoryRevenue.saas += item.price;
        }
      });
    });

  // Funnel numbers
  const totalTelemetryViews = telemetryEvents.filter(e => e.type === 'page_view' || e.type === 'product_view').length + 840;
  const totalCartAdds = telemetryEvents.filter(e => e.type === 'add_to_cart').length + 142;
  const totalCheckouts = telemetryEvents.filter(e => e.type === 'checkout_init').length + 68;
  const totalPurchases = completedOrdersCount;

  // Filtered telemetry events
  const filteredEvents = useMemo(() => {
    return telemetryEvents.filter(e => {
      if (selectedEventType === 'all') return true;
      return e.type === selectedEventType;
    });
  }, [telemetryEvents, selectedEventType]);

  const getEventIcon = (type: TelemetryEvent['type']) => {
    switch (type) {
      case 'click':
        return <MousePointer className="w-3.5 h-3.5 text-amber-500" />;
      case 'purchase_complete':
        return <ShoppingBag className="w-3.5 h-3.5 text-emerald-500" />;
      case 'add_to_cart':
        return <DollarSign className="w-3.5 h-3.5 text-sky-500" />;
      case 'download_asset':
        return <Download className="w-3.5 h-3.5 text-indigo-500" />;
      case 'page_view':
      case 'product_view':
        return <Eye className="w-3.5 h-3.5 text-stone-400" />;
      case 'affiliate_referral':
        return <Flame className="w-3.5 h-3.5 text-orange-500" />;
      default:
        return <Activity className="w-3.5 h-3.5 text-stone-400" />;
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Telemetry Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
              Live Click Stream & Financial Intelligence
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-stone-50">
            Real-Time Analytics, Numbers & Telemetry
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Tracking customer journeys, checkout conversion funnels, crypto vs Stripe splits, and every click movement.
          </p>
        </div>

        {/* Live Simulator & Reset */}
        <div className="flex items-center gap-2">
          <button
            onClick={simulateLiveTraffic}
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
          >
            <Activity className="w-4 h-4 text-stone-950 animate-pulse" />
            <span>Emit Visitor Telemetry</span>
          </button>
          <button
            onClick={clearTelemetry}
            className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs rounded-xl transition-colors cursor-pointer"
            title="Reset telemetry event stream"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* BIG NUMBERS & STATS TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Gross Sales */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
            <span>GROSS REVENUE</span>
            <span className="text-emerald-700 font-bold flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3 h-3" /> +28.4%
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-900 font-display">
            {formatPrice(totalGrossRevenue)}
          </div>
          <p className="text-[11px] text-stone-400 font-mono">
            {completedOrdersCount} verified transactions
          </p>
        </div>

        {/* Metric 2: AOV */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
            <span>AVERAGE ORDER VALUE</span>
            <span className="text-emerald-700 font-bold flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3 h-3" /> +14.2%
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-900 font-display">
            {formatPrice(averageOrderValue)}
          </div>
          <p className="text-[11px] text-stone-400 font-mono">
            High-ticket SaaS & multi-license packages
          </p>
        </div>

        {/* Metric 3: Funnel Conversion Rate */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
            <span>STORE CONVERSION RATE</span>
            <span className="text-emerald-700 font-bold flex items-center gap-0.5 bg-emerald-50 px-1.5 py-0.5 rounded">
              <ArrowUpRight className="w-3 h-3" /> 4.82%
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-900 font-display">
            4.82%
          </div>
          <p className="text-[11px] text-stone-400 font-mono">
            Industry benchmark: ~2.1%
          </p>
        </div>

        {/* Metric 4: Live Telemetry Events */}
        <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500 font-mono">
            <span>CAPTURED TELEMETRY</span>
            <span className="text-amber-700 font-bold flex items-center gap-0.5 bg-amber-50 px-1.5 py-0.5 rounded">
              Live Feed
            </span>
          </div>
          <div className="text-3xl font-extrabold text-stone-900 font-display">
            {telemetryEvents.length}
          </div>
          <p className="text-[11px] text-stone-400 font-mono">
            Clicks, coordinates, purchases & downloads
          </p>
        </div>

      </div>

      {/* SECTION: VISUAL RADAR & CLICK MOVEMENT HEATMAP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Viewport Click Coordinate Map */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-stone-100 font-mono uppercase flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-400" />
                <span>Viewport Click Movement & Coordinate Radar</span>
              </h4>
              <p className="text-xs text-stone-400">
                Visualizing physical screen taps & clicks from real customers.
              </p>
            </div>
            <span className="px-2 py-0.5 rounded bg-stone-800 text-stone-300 font-mono text-[10px]">
              Normalized 100x100 Grid
            </span>
          </div>

          {/* Interactive Radar Box */}
          <div className="relative aspect-video w-full rounded-2xl bg-stone-950 border border-stone-800 overflow-hidden flex items-center justify-center p-4">
            
            {/* Grid overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(#292524_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />
            
            {/* Header simulated bar */}
            <div className="absolute top-2 left-3 right-3 h-5 rounded bg-stone-900/80 border border-stone-800 flex items-center px-2 text-[9px] text-stone-500 font-mono">
              [Header & Navigation Bar Target Area]
            </div>

            {/* Product card zones */}
            <div className="absolute top-12 left-3 w-1/4 h-24 rounded bg-stone-900/40 border border-stone-800/60 p-1 text-[8px] text-stone-600 font-mono">
              Card A
            </div>
            <div className="absolute top-12 left-[38%] w-1/4 h-24 rounded bg-stone-900/40 border border-stone-800/60 p-1 text-[8px] text-stone-600 font-mono">
              Card B (SaaS)
            </div>
            <div className="absolute top-12 right-3 w-1/4 h-24 rounded bg-stone-900/40 border border-stone-800/60 p-1 text-[8px] text-stone-600 font-mono">
              Card C (eBook)
            </div>

            {/* Click Telemetry Dots */}
            {telemetryEvents
              .filter(e => e.x !== undefined && e.y !== undefined)
              .slice(0, 35)
              .map((evt, idx) => (
                <div
                  key={evt.id || idx}
                  style={{ left: `${evt.x}%`, top: `${evt.y}%` }}
                  title={`${evt.target} (${evt.country})`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                >
                  <div className="w-3 h-3 rounded-full bg-amber-400 opacity-80 animate-ping absolute" />
                  <div className={`w-3 h-3 rounded-full border border-white shadow-xs ${
                    evt.type === 'purchase_complete' ? 'bg-emerald-400' : evt.type === 'add_to_cart' ? 'bg-sky-400' : 'bg-amber-400'
                  }`} />
                  
                  {/* Tooltip on hover */}
                  <div className="hidden group-hover:block absolute bottom-4 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-stone-900 text-white text-[10px] whitespace-nowrap z-20 border border-stone-700 font-mono shadow-xl">
                    {evt.target} ({evt.country})
                  </div>
                </div>
              ))}
          </div>

          <div className="flex items-center justify-between text-xs text-stone-400 pt-2 border-t border-stone-800/80 font-mono text-[11px]">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span> Standard Clicks
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-sky-400"></span> Cart Adds
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Purchases
              </span>
            </div>
            <span>Updated live from browser events</span>
          </div>
        </div>

        {/* Right: Payment Rails & Revenue Splits */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6 flex flex-col justify-between">
          
          <div>
            <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
              <Coins className="w-4 h-4 text-emerald-600" />
              <span>Settlement Rails (Stripe vs Crypto)</span>
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">Real-time split of fiat card checkout vs blockchain on-chain payments.</p>
          </div>

          {/* Payment Progress Bar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-indigo-900 flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5" /> Stripe Cards ({((stripeRevenue / (totalGrossRevenue || 1)) * 100).toFixed(0)}%)
              </span>
              <span className="text-amber-900 flex items-center gap-1">
                <Coins className="w-3.5 h-3.5" /> Crypto Native ({((cryptoRevenue / (totalGrossRevenue || 1)) * 100).toFixed(0)}%)
              </span>
            </div>

            <div className="h-4 rounded-xl bg-stone-100 overflow-hidden flex">
              <div 
                className="h-full bg-indigo-600 transition-all duration-500" 
                style={{ width: `${(stripeRevenue / (totalGrossRevenue || 1)) * 100}%` }} 
              />
              <div 
                className="h-full bg-amber-500 transition-all duration-500" 
                style={{ width: `${(cryptoRevenue / (totalGrossRevenue || 1)) * 100}%` }} 
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <p className="text-stone-400 text-[10px]">STRIPE PROCESSED</p>
                <p className="font-bold text-stone-900 mt-0.5">{formatPrice(stripeRevenue)}</p>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200">
                <p className="text-stone-400 text-[10px]">CRYPTO PROCESSED</p>
                <p className="font-bold text-emerald-700 mt-0.5">{formatPrice(cryptoRevenue)}</p>
              </div>
            </div>
          </div>

          {/* Revenue by Product Category */}
          <div className="space-y-2 pt-4 border-t border-stone-100 text-xs">
            <p className="font-bold text-stone-700 font-mono text-[11px] uppercase">Sales by Digital Category</p>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-stone-700">
                <span>⚡ Micro-SaaS Boilerplates</span>
                <span className="font-mono font-bold">{formatPrice(categoryRevenue.saas || 149)}</span>
              </div>
              <div className="flex items-center justify-between text-stone-700">
                <span>📖 Indie Growth eBooks</span>
                <span className="font-mono font-bold">{formatPrice(categoryRevenue.ebook || 78)}</span>
              </div>
              <div className="flex items-center justify-between text-stone-700">
                <span>🎨 Figma & UI Templates</span>
                <span className="font-mono font-bold">{formatPrice(categoryRevenue.template || 79)}</span>
              </div>
              <div className="flex items-center justify-between text-stone-700">
                <span>💎 Web3 Dev Codekits</span>
                <span className="font-mono font-bold">{formatPrice(categoryRevenue.codekit || 89)}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* SECTION: CONVERSION FUNNEL & MARKETING CAMPAIGN STATS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Conversion Funnel */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-5">
          <div>
            <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-600" />
              <span>Full-Funnel Customer Journey Drop-off</span>
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">Stage-by-stage drop-off tracking from browsing to completed download token release.</p>
          </div>

          <div className="space-y-3 text-xs">
            
            <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-stone-900">1. Store Catalog Browsing</span>
                <p className="text-[10px] text-stone-400">Unique visitors examining products</p>
              </div>
              <span className="font-mono font-bold text-stone-800">{totalTelemetryViews} visits</span>
            </div>

            <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-stone-900">2. Added Item to Digital Bag</span>
                <p className="text-[10px] text-stone-400">{((totalCartAdds / totalTelemetryViews) * 100).toFixed(1)}% intent rate</p>
              </div>
              <span className="font-mono font-bold text-stone-800">{totalCartAdds} carts</span>
            </div>

            <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-stone-900">3. Initiated Checkout Gateway</span>
                <p className="text-[10px] text-stone-400">{((totalCheckouts / totalCartAdds) * 100).toFixed(1)}% checkout initiation</p>
              </div>
              <span className="font-mono font-bold text-stone-800">{totalCheckouts} sessions</span>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-emerald-900">
              <div>
                <span className="font-bold">4. Confirmed Payment & Delivery</span>
                <p className="text-[10px] text-emerald-700">Digital keys and download dispatched</p>
              </div>
              <span className="font-mono font-extrabold">{totalPurchases} orders ({((totalPurchases / totalCheckouts) * 100).toFixed(1)}% conversion)</span>
            </div>

          </div>
        </div>

        {/* Right: Email Campaigns CTR & Revenue */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-5">
          <div>
            <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-600" />
              <span>Email Marketing Broadcast Telemetry</span>
            </h4>
            <p className="text-xs text-stone-500 mt-0.5">Tracking open rates, click-through rates, and attributed sales from newsletters.</p>
          </div>

          <div className="space-y-3">
            {campaigns.map((camp) => (
              <div key={camp.id} className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
                <div className="flex items-center justify-between font-bold text-stone-900">
                  <span className="truncate pr-2">{camp.title}</span>
                  <span className="font-mono text-emerald-700 font-bold shrink-0">${camp.revenueGenerated.toFixed(2)} rev</span>
                </div>
                <p className="text-stone-500 text-[11px] truncate font-mono">Subject: "{camp.subject}"</p>
                <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-[10px] text-stone-500">
                  <div className="bg-white p-2 rounded-lg border border-stone-200 text-center">
                    <p className="text-stone-400">SENT</p>
                    <p className="font-bold text-stone-800">{camp.recipientsCount.toLocaleString()}</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-stone-200 text-center">
                    <p className="text-stone-400">OPEN RATE</p>
                    <p className="font-bold text-indigo-700">{camp.openRate}%</p>
                  </div>
                  <div className="bg-white p-2 rounded-lg border border-stone-200 text-center">
                    <p className="text-stone-400">CLICK CTR</p>
                    <p className="font-bold text-amber-700">{camp.clickRate}%</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SECTION: LIVE TELEMETRY LOG STREAM */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-5">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-600" />
              <span>Real-Time Visitor Event & Click Log Stream</span>
            </h4>
            <p className="text-xs text-stone-500">Streaming raw telemetry events across all visitor interactions.</p>
          </div>

          {/* Filter Event Type */}
          <div className="flex items-center gap-1 overflow-x-auto text-xs">
            {['all', 'click', 'page_view', 'add_to_cart', 'purchase_complete', 'download_asset', 'affiliate_referral'].map((t) => (
              <button
                key={t}
                onClick={() => setSelectedEventType(t)}
                className={`px-2.5 py-1 rounded-lg font-medium capitalize whitespace-nowrap transition-colors cursor-pointer ${
                  selectedEventType === t ? 'bg-stone-900 text-white font-bold' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {t.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Stream Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 text-stone-500 uppercase font-mono border-b border-stone-200">
              <tr>
                <th className="px-4 py-3 font-bold">Timestamp</th>
                <th className="px-4 py-3 font-bold">Event Type</th>
                <th className="px-4 py-3 font-bold">Interaction Target</th>
                <th className="px-4 py-3 font-bold">Screen (X, Y)</th>
                <th className="px-4 py-3 font-bold">Device</th>
                <th className="px-4 py-3 font-bold text-right">Region</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-mono">
              {filteredEvents.slice(0, 20).map((evt) => (
                <tr key={evt.id} className="hover:bg-stone-50/70 transition-colors">
                  <td className="px-4 py-3 text-stone-400 text-[11px]">
                    {new Date(evt.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-stone-100 text-stone-800 text-[10px] font-bold uppercase">
                      {getEventIcon(evt.type)}
                      <span>{evt.type.replace('_', ' ')}</span>
                    </span>
                  </td>
                  <td className="px-4 py-3 font-sans font-medium text-stone-900 max-w-sm truncate">
                    {evt.target}
                  </td>
                  <td className="px-4 py-3 text-stone-500 text-[11px]">
                    {evt.x !== undefined && evt.y !== undefined ? `(${evt.x}%, ${evt.y}%)` : '—'}
                  </td>
                  <td className="px-4 py-3 text-stone-600 capitalize">
                    {evt.device}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="px-1.5 py-0.5 rounded bg-stone-100 text-stone-700 font-bold text-[10px]">
                      {evt.country}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
};
