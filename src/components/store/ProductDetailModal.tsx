import React, { useState } from 'react';
import { 
  X, 
  Star, 
  Download, 
  Check, 
  ShieldCheck, 
  ExternalLink, 
  FileText, 
  HelpCircle, 
  ThumbsUp, 
  MessageSquare, 
  Cpu, 
  Layers, 
  Key, 
  Calendar, 
  User, 
  Sparkles,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { motion, AnimatePresence } from 'motion/react';

export const ProductDetailModal: React.FC = () => {
  const { 
    selectedProduct, 
    setSelectedProduct, 
    addToCart, 
    formatPrice, 
    reviews, 
    addReview, 
    voteHelpfulReview,
    showToast 
  } = useStore();

  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'reviews' | 'faq'>('overview');
  const [selectedLicense, setSelectedLicense] = useState<'standard' | 'extended' | 'team'>('standard');
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Review Form State
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState('');
  const [reviewEmail, setReviewEmail] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  if (!selectedProduct) return null;

  const productReviews = reviews.filter(r => r.productId === selectedProduct.id);

  // Calculate pricing based on license tier
  let licenseMultiplier = 1;
  if (selectedLicense === 'extended') licenseMultiplier = 1.8;
  if (selectedLicense === 'team') licenseMultiplier = 3.2;

  const calculatedPrice = Math.round(selectedProduct.price * licenseMultiplier);

  // Rating breakdown stats
  const totalReviewCount = productReviews.length;
  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  productReviews.forEach(r => {
    const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    ratingCounts[star] = (ratingCounts[star] || 0) + 1;
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName || !reviewTitle || !reviewComment) {
      showToast('Please fill in your name, title, and comment.', 'warning');
      return;
    }

    setIsSubmittingReview(true);
    setTimeout(() => {
      addReview({
        productId: selectedProduct.id,
        customerName: reviewName,
        customerEmail: reviewEmail || 'customer@verified.io',
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment
      });

      setReviewTitle('');
      setReviewComment('');
      setIsSubmittingReview(false);
      setActiveTab('reviews');
    }, 400);
  };

  const images = [selectedProduct.coverImage, ...(selectedProduct.previewImages || [])];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
        
        {/* Modal Backdrop click */}
        <div 
          className="fixed inset-0"
          onClick={() => setSelectedProduct(null)} 
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative bg-[#faf8f5] text-stone-900 w-full max-w-4xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Top Bar with Close Button */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200/80 bg-white/80 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 text-xs font-mono uppercase font-semibold border border-stone-200">
                {selectedProduct.category}
              </span>
              <span className="text-xs text-stone-400 font-mono">
                {selectedProduct.fileDetails.fileName}
              </span>
            </div>

            <button
              onClick={() => setSelectedProduct(null)}
              className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Container */}
          <div className="overflow-y-auto flex-1 p-6 sm:p-8 space-y-8">
            
            {/* Header Product Presentation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Media & Gallery */}
              <div className="lg:col-span-6 space-y-3">
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-stone-900 border border-stone-200 shadow-md">
                  <img
                    src={images[activeImageIndex] || selectedProduct.coverImage}
                    alt={selectedProduct.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {selectedProduct.badge && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs shadow-md">
                      {selectedProduct.badge}
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                          activeImageIndex === idx ? 'border-amber-500 shadow-sm' : 'border-stone-200 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="thumb" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                {/* Author Info Card */}
                <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedProduct.author.avatar}
                      alt={selectedProduct.author.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-stone-200"
                    />
                    <div>
                      <p className="font-bold text-stone-900">{selectedProduct.author.name}</p>
                      <p className="text-stone-500 text-[11px]">{selectedProduct.author.role}</p>
                    </div>
                  </div>
                  <div className="text-right font-mono text-[11px] text-stone-400">
                    <p>Verified Author</p>
                    <p className="text-emerald-600 font-semibold">100% Support</p>
                  </div>
                </div>
              </div>

              {/* Right Summary & License Selection */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-amber-600 font-semibold mb-1">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.round(selectedProduct.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-stone-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span>{selectedProduct.rating.toFixed(2)}</span>
                    <button 
                      onClick={() => setActiveTab('reviews')}
                      className="text-stone-400 font-normal hover:text-amber-700 underline cursor-pointer"
                    >
                      ({totalReviewCount} customer reviews)
                    </button>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 leading-tight font-display">
                    {selectedProduct.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                    {selectedProduct.subtitle}
                  </p>
                </div>

                {/* License Tier Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-700 uppercase tracking-wider font-mono">
                    Select Licensing Tier
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setSelectedLicense('standard')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedLicense === 'standard'
                          ? 'border-amber-500 bg-amber-50/50 shadow-sm'
                          : 'border-stone-200 bg-white hover:bg-stone-50'
                      }`}
                    >
                      <p className="text-xs font-bold text-stone-900">Standard</p>
                      <p className="text-[10px] text-stone-500">1 Project / App</p>
                      <p className="text-xs font-bold text-amber-700 mt-1 font-mono">{formatPrice(selectedProduct.price)}</p>
                    </button>

                    <button
                      onClick={() => setSelectedLicense('extended')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedLicense === 'extended'
                          ? 'border-amber-500 bg-amber-50/50 shadow-sm'
                          : 'border-stone-200 bg-white hover:bg-stone-50'
                      }`}
                    >
                      <p className="text-xs font-bold text-stone-900">Extended</p>
                      <p className="text-[10px] text-stone-500">Multi-Client</p>
                      <p className="text-xs font-bold text-amber-700 mt-1 font-mono">{formatPrice(Math.round(selectedProduct.price * 1.8))}</p>
                    </button>

                    <button
                      onClick={() => setSelectedLicense('team')}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selectedLicense === 'team'
                          ? 'border-amber-500 bg-amber-50/50 shadow-sm'
                          : 'border-stone-200 bg-white hover:bg-stone-50'
                      }`}
                    >
                      <p className="text-xs font-bold text-stone-900">Commercial</p>
                      <p className="text-[10px] text-stone-500">Unlimited Org</p>
                      <p className="text-xs font-bold text-amber-700 mt-1 font-mono">{formatPrice(Math.round(selectedProduct.price * 3.2))}</p>
                    </button>
                  </div>
                </div>

                {/* Pricing & Checkout Actions */}
                <div className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-sm space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-2xl font-extrabold text-stone-900 font-display">
                        {formatPrice(calculatedPrice)}
                      </span>
                      {selectedProduct.originalPrice && selectedLicense === 'standard' && (
                        <span className="text-xs text-stone-400 line-through ml-2">
                          {formatPrice(selectedProduct.originalPrice)}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Instant Release</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        addToCart(selectedProduct, selectedLicense);
                      }}
                      className="py-3 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-stone-600" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      onClick={() => {
                        addToCart(selectedProduct, selectedLicense);
                        setSelectedProduct(null);
                      }}
                      className="py-3 px-4 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-md cursor-pointer"
                    >
                      <span>Checkout Now</span>
                      <ArrowRight className="w-4 h-4 text-amber-300" />
                    </button>
                  </div>

                  {selectedProduct.saasDetails?.liveDemoUrl && (
                    <a
                      href={selectedProduct.saasDetails.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 text-xs font-semibold rounded-xl flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Launch Interactive Live Demo</span>
                      <ExternalLink className="w-3 h-3 text-amber-700" />
                    </a>
                  )}
                </div>

                {/* File Specs grid */}
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="p-2.5 rounded-xl bg-white border border-stone-200">
                    <p className="text-[10px] text-stone-400 font-mono">FILE SIZE</p>
                    <p className="font-bold text-stone-800 mt-0.5">{selectedProduct.fileDetails.size}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-stone-200">
                    <p className="text-[10px] text-stone-400 font-mono">FORMAT</p>
                    <p className="font-bold text-stone-800 mt-0.5">{selectedProduct.fileDetails.format.split(' ')[0]}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-stone-200">
                    <p className="text-[10px] text-stone-400 font-mono">VERSION</p>
                    <p className="font-bold text-stone-800 mt-0.5">{selectedProduct.fileDetails.version}</p>
                  </div>
                </div>

              </div>

            </div>

            {/* Deep Detail Navigation Tabs */}
            <div className="space-y-6 pt-4 border-t border-stone-200">
              
              <div className="flex items-center gap-2 border-b border-stone-200 pb-2 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'overview'
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-200/50'
                  }`}
                >
                  Overview & Specs
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'features'
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-200/50'
                  }`}
                >
                  What's Included ({selectedProduct.features.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'reviews'
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:bg-stone-200/50'
                  }`}
                >
                  Customer Reviews ({productReviews.length})
                </button>
                {selectedProduct.faqs && selectedProduct.faqs.length > 0 && (
                  <button
                    onClick={() => setActiveTab('faq')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeTab === 'faq'
                        ? 'bg-stone-900 text-white'
                        : 'text-stone-600 hover:bg-stone-200/50'
                    }`}
                  >
                    FAQ
                  </button>
                )}
              </div>

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-4 text-xs sm:text-sm text-stone-700 leading-relaxed bg-white p-6 rounded-2xl border border-stone-200">
                  <div className="whitespace-pre-line">
                    {selectedProduct.longDescription}
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-stone-500 font-mono">TAGS:</span>
                    {selectedProduct.tags.map((tag, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 text-xs font-medium">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Features */}
              {activeTab === 'features' && (
                <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
                  <h4 className="text-sm font-bold text-stone-900 font-display">Included In This Digital Package</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedProduct.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-100 text-xs text-stone-800">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Reviews & Ratings */}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  
                  {/* Reviews Summary Header */}
                  <div className="bg-white p-6 rounded-2xl border border-stone-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-stone-100 pb-4 md:pb-0 md:pr-6">
                      <div className="text-4xl font-extrabold text-stone-900 font-display">
                        {selectedProduct.rating.toFixed(1)}
                      </div>
                      <div className="flex items-center justify-center md:justify-start gap-1 text-amber-400 my-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.round(selectedProduct.rating) ? 'fill-amber-400' : 'text-stone-200'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-stone-500">Based on {totalReviewCount} verified purchases</p>
                    </div>

                    {/* Bars */}
                    <div className="md:col-span-8 space-y-1.5 text-xs">
                      {[5, 4, 3, 2, 1].map((stars) => {
                        const count = ratingCounts[stars as keyof typeof ratingCounts] || 0;
                        const pct = totalReviewCount > 0 ? (count / totalReviewCount) * 100 : 0;
                        return (
                          <div key={stars} className="flex items-center gap-2">
                            <span className="w-12 font-mono text-stone-500">{stars} stars</span>
                            <div className="flex-1 h-2 rounded-full bg-stone-100 overflow-hidden">
                              <div
                                className="h-full bg-amber-400 rounded-full"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span className="w-8 text-right font-mono text-stone-400">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Customer Review List */}
                  <div className="space-y-3">
                    {productReviews.length > 0 ? (
                      productReviews.map((rev) => (
                        <div key={rev.id} className="p-5 rounded-2xl bg-white border border-stone-200 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-stone-900">{rev.customerName}</span>
                              {rev.verifiedPurchase && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-200 flex items-center gap-1">
                                  <ShieldCheck className="w-3 h-3" />
                                  <span>Verified Buyer</span>
                                </span>
                              )}
                            </div>
                            <span className="text-stone-400 font-mono text-[11px]">{rev.date}</span>
                          </div>

                          <div className="flex items-center gap-1 text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < rev.rating ? 'fill-amber-400' : 'text-stone-200'
                                }`}
                              />
                            ))}
                          </div>

                          <h5 className="text-sm font-bold text-stone-900">{rev.title}</h5>
                          <p className="text-xs text-stone-600 leading-relaxed">{rev.comment}</p>

                          <div className="pt-2 flex items-center justify-between text-xs text-stone-400">
                            <button
                              onClick={() => voteHelpfulReview(rev.id)}
                              className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded-lg border transition-colors cursor-pointer ${
                                rev.userVotedHelpful
                                  ? 'bg-amber-50 text-amber-800 border-amber-300 font-semibold'
                                  : 'bg-stone-50 hover:bg-stone-100 text-stone-600 border-stone-200'
                              }`}
                            >
                              <ThumbsUp className="w-3 h-3" />
                              <span>Helpful ({rev.helpfulCount})</span>
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-stone-500 italic text-center py-4">
                        Be the first to leave a review for this digital good.
                      </p>
                    )}
                  </div>

                  {/* Write a Review Form */}
                  <form onSubmit={handleReviewSubmit} className="p-6 rounded-2xl bg-stone-100/80 border border-stone-200 space-y-4">
                    <h4 className="text-sm font-bold text-stone-900 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-amber-600" />
                      <span>Write a Verified Customer Review</span>
                    </h4>

                    {/* Star Selector */}
                    <div>
                      <label className="text-xs font-semibold text-stone-700 block mb-1">Your Rating</label>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setReviewRating(star)}
                            className="p-1 text-stone-300 hover:text-amber-400 transition-colors cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 ${
                                star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-xs font-bold text-stone-700 ml-2">{reviewRating} out of 5 stars</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-stone-700 block mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Maya Lin"
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-stone-700 block mb-1">Email (Optional)</label>
                        <input
                          type="email"
                          placeholder="maya@design.co"
                          value={reviewEmail}
                          onChange={(e) => setReviewEmail(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-stone-700 block mb-1">Review Headline</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Phenomenal quality and immediate value"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-stone-700 block mb-1">Your Experience & Feedback</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Share details about what you liked or how this helped your workflow..."
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingReview}
                      className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-sm disabled:opacity-50"
                    >
                      {isSubmittingReview ? 'Publishing...' : 'Submit Verified Review'}
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 4: FAQ */}
              {activeTab === 'faq' && selectedProduct.faqs && (
                <div className="space-y-3">
                  {selectedProduct.faqs.map((faq, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-white border border-stone-200 space-y-1">
                      <p className="text-xs font-bold text-stone-900">{faq.question}</p>
                      <p className="text-xs text-stone-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
