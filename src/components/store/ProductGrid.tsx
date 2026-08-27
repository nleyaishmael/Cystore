import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Layout, 
  Cpu, 
  FileCode, 
  Layers, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Search, 
  ShieldCheck, 
  Zap, 
  Coins,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from './ProductCard';
import { ProductCategory } from '../../types';

export const ProductGrid: React.FC = () => {
  const { 
    products, 
    activeCategory, 
    setActiveCategory, 
    searchQuery, 
    setSearchQuery,
    orders
  } = useStore();

  const [sortBy, setSortBy] = useState<'featured' | 'rating' | 'downloads' | 'price-asc' | 'price-desc'>('featured');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under50' | '50to100' | 'above100'>('all');

  const categories: Array<{ id: ProductCategory; label: string; icon: any }> = [
    { id: 'all', label: 'All Artifacts', icon: Sparkles },
    { id: 'saas', label: 'SaaS Boilerplates', icon: Cpu },
    { id: 'ebook', label: 'eBooks & Handbooks', icon: BookOpen },
    { id: 'template', label: 'UI Kits & Templates', icon: Layout },
    { id: 'codekit', label: 'Dev Codekits', icon: FileCode },
    { id: 'graphics', label: '3D Graphics', icon: Layers },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        // Category filter
        if (activeCategory !== 'all' && p.category !== activeCategory) {
          return false;
        }
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = p.title.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchTag = p.tags.some(t => t.toLowerCase().includes(q));
          if (!matchTitle && !matchDesc && !matchTag) return false;
        }
        // Price filter
        if (priceFilter === 'under50' && p.price >= 50) return false;
        if (priceFilter === '50to100' && (p.price < 50 || p.price > 100)) return false;
        if (priceFilter === 'above100' && p.price <= 100) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'downloads') return b.downloadsCount - a.downloadsCount;
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        // Default featured
        return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      });
  }, [products, activeCategory, searchQuery, priceFilter, sortBy]);

  return (
    <div className="space-y-10">
      
      {/* Hero Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white p-8 sm:p-12 border border-stone-800 shadow-xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Curated Digital Assets & Micro-SaaS Blueprints</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight font-display text-stone-50">
            Build faster with verified digital products, templates & SaaS.
          </h1>

          <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl">
            Acquire production-ready codebases, high-converting eBooks, and Figma systems. Instant file vault access, lifetime updates, and non-custodial crypto or Stripe checkout.
          </p>

          {/* Quick Assurance Badges */}
          <div className="pt-3 flex flex-wrap items-center gap-4 text-xs text-stone-400">
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Instant Download Vault</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Coins className="w-4 h-4 text-emerald-400" />
              <span>BTC, ETH, SOL & Stripe</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-sky-400" />
              <span>Verified License Keys Included</span>
            </div>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-amber-500/10 via-transparent to-transparent pointer-events-none" />
      </section>

      {/* Filter and Category Navigation Bar */}
      <section className="space-y-4">
        
        {/* Category Tabs */}
        <div className="flex items-center justify-between gap-4 flex-wrap pb-2 border-b border-stone-200/80">
          
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'bg-white text-stone-600 border border-stone-200/90 hover:bg-stone-100 hover:text-stone-900'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-stone-400'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Filters (Sort, Price) */}
          <div className="flex items-center gap-2.5 flex-wrap">
            
            {/* Price Pill Filter */}
            <div className="flex items-center bg-white border border-stone-200 rounded-xl p-1 text-xs">
              <button
                onClick={() => setPriceFilter('all')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  priceFilter === 'all' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                All Prices
              </button>
              <button
                onClick={() => setPriceFilter('under50')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  priceFilter === 'under50' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                &lt;$50
              </button>
              <button
                onClick={() => setPriceFilter('50to100')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  priceFilter === '50to100' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                $50-$100
              </button>
              <button
                onClick={() => setPriceFilter('above100')}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  priceFilter === 'above100' ? 'bg-stone-100 text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                $100+
              </button>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-xl px-2.5 py-1.5 text-xs text-stone-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-stone-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-medium focus:outline-none cursor-pointer text-xs"
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="downloads">Sort: Most Downloaded</option>
                <option value="price-asc">Sort: Price Low → High</option>
                <option value="price-desc">Sort: Price High → Low</option>
              </select>
            </div>

          </div>

        </div>

        {/* Search Active Indicator */}
        {searchQuery && (
          <div className="flex items-center justify-between px-4 py-2.5 bg-amber-50 border border-amber-200/60 rounded-xl text-xs text-amber-900">
            <span>Showing results for <strong>"{searchQuery}"</strong> ({filteredProducts.length} items found)</span>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-amber-700 underline font-semibold hover:text-amber-900 cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}

      </section>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-4 bg-white rounded-3xl border border-stone-200/90 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-stone-900">No products match your criteria</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Try adjusting your search keywords, category tab, or price range filters.
          </p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
              setPriceFilter('all');
            }}
            className="px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}

    </div>
  );
};
