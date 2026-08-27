import React from 'react';
import { 
  Star, 
  Download, 
  Sparkles, 
  ArrowRight, 
  Check, 
  FileCode, 
  BookOpen, 
  Layout, 
  Layers, 
  Cpu, 
  Eye,
  Plus
} from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { setSelectedProduct, addToCart, formatPrice } = useStore();

  const getCategoryIcon = (category: Product['category']) => {
    switch (category) {
      case 'ebook':
        return <BookOpen className="w-3.5 h-3.5" />;
      case 'template':
        return <Layout className="w-3.5 h-3.5" />;
      case 'saas':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'codekit':
        return <FileCode className="w-3.5 h-3.5" />;
      case 'graphics':
        return <Layers className="w-3.5 h-3.5" />;
      default:
        return <Sparkles className="w-3.5 h-3.5" />;
    }
  };

  const getCategoryLabel = (category: Product['category']) => {
    switch (category) {
      case 'ebook':
        return 'eBook & Playbook';
      case 'template':
        return 'Figma & UI Kit';
      case 'saas':
        return 'SaaS Boilerplate';
      case 'codekit':
        return 'Dev SDK & Code';
      case 'graphics':
        return '3D Graphics';
      default:
        return category;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Product Image Banner with overlays */}
      <div 
        className="relative h-52 w-full overflow-hidden bg-stone-100 cursor-pointer"
        onClick={() => setSelectedProduct(product)}
      >
        <img
          src={product.coverImage}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-70 group-hover:opacity-60 transition-opacity" />

        {/* Category Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-950/80 backdrop-blur-md text-white text-[11px] font-medium border border-white/10">
          {getCategoryIcon(product.category)}
          <span>{getCategoryLabel(product.category)}</span>
        </div>

        {/* Badge (e.g. Best Seller) */}
        {product.badge && (
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-amber-500 text-stone-950 text-[10px] font-bold tracking-wide shadow-sm">
            {product.badge}
          </div>
        )}

        {/* Hover quick preview button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 text-stone-900 text-xs font-semibold shadow-lg backdrop-blur-md hover:bg-white transition-all transform translate-y-2 group-hover:translate-y-0 duration-200 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-stone-700" />
            <span>Inspect Product & Reviews</span>
          </button>
        </div>

        {/* File meta footer on image */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white/90 font-mono">
          <span>{product.fileDetails.format}</span>
          <span>{product.fileDetails.size}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          
          {/* Rating and Downloads */}
          <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
            <div className="flex items-center gap-1 text-amber-500 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-stone-400 font-normal">({product.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-stone-400 text-[11px]">
              <Download className="w-3 h-3 text-stone-400" />
              <span>{product.downloadsCount} delivered</span>
            </div>
          </div>

          {/* Title */}
          <h3 
            onClick={() => setSelectedProduct(product)}
            className="text-base font-bold text-stone-900 leading-snug group-hover:text-amber-800 transition-colors cursor-pointer line-clamp-2"
          >
            {product.title}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-stone-500 mt-1.5 leading-relaxed line-clamp-2">
            {product.subtitle}
          </p>

          {/* Key Feature highlights */}
          <div className="mt-3.5 space-y-1">
            {product.features.slice(0, 2).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-1.5 text-[11px] text-stone-600">
                <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Card Footer: Price & Action */}
        <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-stone-900 font-display">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-stone-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-600 font-medium">Instant Download Vault</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => addToCart(product, 'standard')}
              title="Add to Cart"
              className="p-2 rounded-xl bg-stone-100 text-stone-700 hover:bg-amber-100 hover:text-amber-900 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                addToCart(product, 'standard');
              }}
              className="px-3 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-xl flex items-center gap-1 transition-colors shadow-sm cursor-pointer"
            >
              <span>Get Now</span>
              <ArrowRight className="w-3 h-3 text-amber-300" />
            </button>
          </div>

        </div>

      </div>
    </motion.div>
  );
};
