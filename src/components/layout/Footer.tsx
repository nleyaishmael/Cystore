import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Coins, 
  CreditCard, 
  Heart, 
  ArrowRight, 
  Check, 
  Gift, 
  Sparkles,
  Lock
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const { setViewMode, showToast, applyCouponCode } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address.', 'warning');
      return;
    }
    setSubscribed(true);
    applyCouponCode('WELCOME10');
    showToast('Subscribed! Promo code WELCOME10 (10% off) automatically applied.');
  };

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 mt-20">
      
      {/* Guarantees bar */}
      <div className="border-b border-stone-800/80 bg-stone-950/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/40 border border-stone-800/60">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-stone-100">Instant Digital Delivery</h4>
                <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                  Download tokens, files, and SaaS license keys are generated immediately upon checkout confirmation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/40 border border-stone-800/60">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-stone-100">Zero-Risk 14-Day Guarantee</h4>
                <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                  If the eBook, template, or code doesn't meet your standard, request an instant 1-click refund from admin.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/40 border border-stone-800/60">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                <Coins className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-stone-100">Stripe & Native Web3 Crypto</h4>
                <p className="text-xs text-stone-400 mt-0.5 leading-relaxed">
                  Pay with Credit Card, Apple Pay, or non-custodial Bitcoin, Ethereum, Solana, and USDT on-chain.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Brand info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-stone-950 border border-stone-700 flex items-center justify-center text-stone-100 font-bold font-mono text-xs">
                cy<span className="w-1.5 h-1.5 rounded-full bg-amber-400 ml-0.5"></span>
              </div>
              <span className="text-xl font-bold text-white tracking-tight font-display">
                cy<span className="text-stone-400 font-light">store</span>
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Curated digital artifacts, SaaS boilerplates, and knowledge assets built with pristine attention to detail for founders, engineers, and creators.
            </p>
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>All payment channels & download servers operational</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-semibold text-stone-200 uppercase tracking-wider font-mono">Marketplace</h5>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button onClick={() => setViewMode('store')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  All Digital Products
                </button>
              </li>
              <li>
                <button onClick={() => setViewMode('customer_library')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Customer Vault
                </button>
              </li>
              <li>
                <button onClick={() => setViewMode('admin_operations')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Admin Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setViewMode('admin_statistics')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Telemetry & Analytics
                </button>
              </li>
            </ul>
          </div>

          {/* Marketing & Affiliate */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-semibold text-stone-200 uppercase tracking-wider font-mono">Partners</h5>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button onClick={() => setViewMode('admin_operations')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Affiliate Program (25%)
                </button>
              </li>
              <li>
                <button onClick={() => setViewMode('admin_operations')} className="hover:text-amber-400 transition-colors cursor-pointer">
                  Creator Upload Portal
                </button>
              </li>
              <li>
                <span className="text-stone-500">Commercial Licensing</span>
              </li>
              <li>
                <span className="text-stone-500">API Documentation</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-4 space-y-3">
            <h5 className="text-xs font-semibold text-stone-200 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-amber-400" />
              <span>Get 10% Off Instant Discount</span>
            </h5>
            <p className="text-xs text-stone-400">
              Join 4,200+ creators and get weekly product drops, free templates, and an instant coupon code.
            </p>

            {subscribed ? (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center gap-2 text-amber-300 text-xs">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Coupon <strong className="font-mono">WELCOME10</strong> applied to your cart!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-800 border border-stone-700 rounded-xl text-xs text-stone-100 placeholder:text-stone-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-xs rounded-xl flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                >
                  <span>Claim</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-10 mt-10 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 cystore Marketplace. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-stone-400">
              <Lock className="w-3 h-3 text-emerald-400" />
              256-Bit SSL Encrypted & Non-Custodial Verification
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
