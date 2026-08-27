import React, { useState, useRef } from 'react';
import { 
  Layers, 
  PackagePlus, 
  ShoppingBag, 
  Users, 
  Gift, 
  Send, 
  Trash2, 
  Edit3, 
  Plus, 
  Check, 
  X, 
  Coins, 
  CreditCard, 
  Key, 
  Download, 
  ExternalLink, 
  DollarSign, 
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  RefreshCw,
  Mail,
  Share2,
  UploadCloud,
  FileUp,
  HardDrive,
  Image as ImageIcon
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product, ProductCategory, DiscountCoupon, EmailCampaign } from '../../types';
import { motion, AnimatePresence } from 'motion/react';

export const AdminOperationsDashboard: React.FC = () => {
  const { 
    products, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    orders, 
    refundOrder, 
    affiliates, 
    payoutAffiliate,
    coupons, 
    addCoupon, 
    toggleCouponStatus,
    campaigns, 
    sendCampaign,
    customers,
    formatPrice,
    triggerDownload,
    showToast
  } = useStore();

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'marketing' | 'customers'>('products');
  
  // Product creation modal state
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // New Product Form State
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newCategory, setNewCategory] = useState<Product['category']>('saas');
  const [newPrice, setNewPrice] = useState<number>(99);
  const [newOriginalPrice, setNewOriginalPrice] = useState<number>(149);
  const [newCoverImage, setNewCoverImage] = useState('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80');
  const [newFileSize, setNewFileSize] = useState('32.4 MB');
  const [newFileFormat, setNewFileFormat] = useState('ZIP (Full Source + Docs)');
  const [newFileName, setNewFileName] = useState('product-package-v1.zip');
  const [newKeyPrefix, setNewKeyPrefix] = useState('CY-KEY-');
  const [newDescription, setNewDescription] = useState('High-performance production asset with complete source code and documentation.');
  const [newFeatures, setNewFeatures] = useState('TypeScript Type-Safe, Instant API Integration, Lifetime Updates, Discord Lounge Access');

  // File upload refs
  const fileUploadInputRef = useRef<HTMLInputElement>(null);
  const imageUploadInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFileNamePreview, setUploadedFileNamePreview] = useState<string | null>(null);

  // Coupon creator state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPct, setNewCouponPct] = useState(20);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Email campaign creator state
  const [newCampTitle, setNewCampTitle] = useState('');
  const [newCampSubject, setNewCampSubject] = useState('');
  const [newCampPreview, setNewCampPreview] = useState('');

  // Orders filter & search
  const [orderSearch, setOrderSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState<'all' | 'stripe' | 'crypto' | 'refunded'>('all');

  // Handle local device file picker for digital goods
  const handleDevicePackageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const file = files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setNewFileName(file.name);
      setNewFileSize(file.size > 1024 * 1024 ? `${sizeMb} MB` : `${(file.size / 1024).toFixed(0)} KB`);
      setNewFileFormat(file.name.split('.').pop()?.toUpperCase() + ' Archive' || 'ZIP Package');
      setUploadedFileNamePreview(file.name);
      showToast(`Selected "${file.name}" from your device!`);
    }
  };

  // Handle local cover image upload
  const handleDeviceImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result) {
          setNewCoverImage(reader.result as string);
          showToast('Loaded cover preview image from device!');
        }
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) {
      showToast('Please provide a title and price.', 'warning');
      return;
    }

    const featureList = newFeatures.split(',').map(f => f.trim()).filter(Boolean);

    addProduct({
      title: newTitle,
      subtitle: newSubtitle || newTitle,
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: newDescription,
      longDescription: `${newDescription}\n\nIncludes complete unminified source assets, setup walkthroughs, and lifetime commercial usage license.`,
      category: newCategory,
      price: Number(newPrice),
      originalPrice: Number(newOriginalPrice) || undefined,
      coverImage: newCoverImage,
      previewImages: [newCoverImage],
      badge: '✨ Fresh Drop',
      tags: [newCategory, 'Digital', '2026'],
      features: featureList.length > 0 ? featureList : ['Complete Digital Asset', 'Instant Verification', 'Lifetime Updates'],
      fileDetails: {
        size: newFileSize,
        format: newFileFormat,
        fileName: newFileName,
        version: 'v1.0.0',
        sampleContent: `PACKAGE-MANIFEST: ${newTitle}\nLicense: Standard Commercial\nStore: cystore\nDelivery: Verified`
      },
      saasDetails: newCategory === 'saas' || newCategory === 'codekit' ? {
        accessTier: 'Production Commercial License',
        keyPrefix: newKeyPrefix,
        monthlyValue: 49
      } : undefined,
      author: {
        name: 'cystore Admin',
        role: 'Verified Store Creator',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
      }
    });

    setIsCreatingProduct(false);
    setNewTitle('');
    setNewSubtitle('');
    setUploadedFileNamePreview(null);
    showToast('New digital product added to cystore!');
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;
    addCoupon({
      code: newCouponCode,
      discountPercentage: Number(newCouponPct),
      description: newCouponDesc || `${newCouponPct}% Storewide Discount`,
      maxUses: 500,
      expiryDate: '2026-12-31',
      isActive: true
    });
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  const handleSendCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampTitle || !newCampSubject) return;
    sendCampaign({
      title: newCampTitle,
      subject: newCampSubject,
      previewText: newCampPreview || newCampSubject,
      recipientsCount: 4250
    });
    setNewCampTitle('');
    setNewCampSubject('');
    setNewCampPreview('');
  };

  const filteredOrders = orders.filter(o => {
    if (orderFilter === 'stripe' && !o.paymentMethod.startsWith('stripe')) return false;
    if (orderFilter === 'crypto' && !o.paymentMethod.startsWith('crypto')) return false;
    if (orderFilter === 'refunded' && o.paymentStatus !== 'refunded') return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      const matchNum = o.orderNumber.toLowerCase().includes(q);
      const matchEmail = o.customerEmail.toLowerCase().includes(q);
      const matchName = o.customerName.toLowerCase().includes(q);
      if (!matchNum && !matchEmail && !matchName) return false;
    }
    return true;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-stone-900 text-white border border-stone-800 shadow-xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-semibold font-mono">
              cystore Operations Control Center
            </span>
            <span className="text-xs text-stone-400 font-mono">Full Admin Authority</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-stone-50">
            Catalog, Orders, Marketing & CRM
          </h2>
          <p className="text-xs sm:text-sm text-stone-400">
            Upload and manage your digital products, fulfillments, affiliate payouts, discount codes, and customer relations.
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={() => setIsCreatingProduct(true)}
          className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-xl flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer shadow-md shrink-0"
        >
          <PackagePlus className="w-4 h-4" />
          <span>Upload New Digital Product</span>
        </button>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'products' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-200/50'
          }`}
        >
          <Layers className="w-4 h-4 text-amber-400" />
          <span>Products & Stock ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'orders' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-200/50'
          }`}
        >
          <ShoppingBag className="w-4 h-4 text-emerald-400" />
          <span>Orders & Receipts ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('marketing')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'marketing' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-200/50'
          }`}
        >
          <Gift className="w-4 h-4 text-indigo-400" />
          <span>Affiliates & Marketing Hub</span>
        </button>

        <button
          onClick={() => setActiveTab('customers')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'customers' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-600 hover:bg-stone-200/50'
          }`}
        >
          <Users className="w-4 h-4 text-sky-400" />
          <span>Customers CRM ({customers.length})</span>
        </button>
      </div>

      {/* TAB 1: PRODUCTS INVENTORY */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="p-5 rounded-3xl bg-white border border-stone-200 shadow-sm flex flex-col justify-between space-y-4 hover:border-stone-300 transition-all">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <img
                      src={p.coverImage}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover border border-stone-200"
                    />
                    <div className="flex items-center gap-1">
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-mono uppercase font-bold">
                        {p.category}
                      </span>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-stone-900 line-clamp-1">{p.title}</h4>
                    <p className="text-xs text-stone-500 line-clamp-2 mt-0.5">{p.subtitle}</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-stone-50 border border-stone-100 text-xs font-mono space-y-1 text-stone-600">
                    <div className="flex justify-between">
                      <span className="text-stone-400">File Package:</span>
                      <span className="font-bold text-stone-800">{p.fileDetails.fileName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Size / Version:</span>
                      <span>{p.fileDetails.size} ({p.fileDetails.version})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Delivered Count:</span>
                      <span className="text-emerald-700 font-bold">{p.downloadsCount} purchases</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <div className="font-extrabold text-base text-stone-900 font-display">
                    {formatPrice(p.price)}
                  </div>
                  <button
                    onClick={() => triggerDownload(p.fileDetails.fileName, `Sample developer package for ${p.title}. License: cystore Store Admin Master`)}
                    className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-xl flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Test File Vault</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS & FULFILLMENT LEDGER */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {/* Filters and search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search orders by customer email or ID..."
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-none focus:border-stone-900"
              />
            </div>

            <div className="flex items-center gap-1 text-xs">
              <button
                onClick={() => setOrderFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  orderFilter === 'all' ? 'bg-stone-900 text-white font-bold' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                All Orders ({orders.length})
              </button>
              <button
                onClick={() => setOrderFilter('stripe')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  orderFilter === 'stripe' ? 'bg-stone-900 text-white font-bold' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                Stripe
              </button>
              <button
                onClick={() => setOrderFilter('crypto')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  orderFilter === 'crypto' ? 'bg-stone-900 text-white font-bold' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                Crypto
              </button>
              <button
                onClick={() => setOrderFilter('refunded')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
                  orderFilter === 'refunded' ? 'bg-stone-900 text-white font-bold' : 'text-stone-600 hover:bg-stone-100'
                }`}
              >
                Refunded
              </button>
            </div>
          </div>

          {/* Orders Table */}
          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-500 uppercase font-mono border-b border-stone-200">
                  <tr>
                    <th className="px-6 py-3.5 font-bold">Order Ref</th>
                    <th className="px-6 py-3.5 font-bold">Customer</th>
                    <th className="px-6 py-3.5 font-bold">Digital Items</th>
                    <th className="px-6 py-3.5 font-bold">Payment Method</th>
                    <th className="px-6 py-3.5 font-bold">Amount</th>
                    <th className="px-6 py-3.5 font-bold">Status</th>
                    <th className="px-6 py-3.5 font-bold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-stone-50/60 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-stone-900">
                        {ord.orderNumber}
                        <p className="text-[10px] text-stone-400 font-normal">{ord.date}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-stone-900">{ord.customerName}</div>
                        <div className="text-stone-500 font-mono text-[11px]">{ord.customerEmail}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          {ord.items.map((it, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 text-stone-700">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                              <span className="truncate max-w-xs">{it.productTitle}</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono">
                        <span className="capitalize font-bold text-stone-800">
                          {ord.paymentMethod.replace('_', ' ')}
                        </span>
                        {ord.cryptoDetails && (
                          <p className="text-[10px] text-stone-400 truncate max-w-[140px]">
                            TX: {ord.cryptoDetails.txHash}
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4 font-display font-extrabold text-stone-900">
                        {formatPrice(ord.totalAmount)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-md font-mono text-[10px] uppercase font-bold ${
                          ord.paymentStatus === 'completed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}>
                          {ord.paymentStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        {ord.paymentStatus === 'completed' ? (
                          <button
                            onClick={() => refundOrder(ord.id)}
                            className="px-2.5 py-1 rounded-lg text-rose-700 bg-rose-50 hover:bg-rose-100 font-bold border border-rose-200 transition-colors cursor-pointer text-[11px]"
                          >
                            Issue Refund
                          </button>
                        ) : (
                          <span className="text-stone-400 italic">Revoked</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AFFILIATES, COUPONS & MARKETING HUB */}
      {activeTab === 'marketing' && (
        <div className="space-y-8">
          
          {/* Affiliate Payouts and Program Manager */}
          <div className="p-6 rounded-3xl bg-white border border-stone-200 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-amber-600" />
                  <span>Affiliate Partner Ledger & Payouts</span>
                </h4>
                <p className="text-xs text-stone-500">Track partner referred sales, click volume, and settle commission balances.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-500 uppercase font-mono border-b border-stone-200">
                  <tr>
                    <th className="px-4 py-3 font-bold">Partner Name</th>
                    <th className="px-4 py-3 font-bold">Code</th>
                    <th className="px-4 py-3 font-bold">Rate</th>
                    <th className="px-4 py-3 font-bold">Clicks / Sales</th>
                    <th className="px-4 py-3 font-bold">Total Revenue</th>
                    <th className="px-4 py-3 font-bold">Unpaid Due</th>
                    <th className="px-4 py-3 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {affiliates.map((aff) => (
                    <tr key={aff.id} className="hover:bg-stone-50/60">
                      <td className="px-4 py-3 font-bold text-stone-900">
                        {aff.name}
                        <p className="text-[10px] text-stone-400 font-mono font-normal">{aff.email}</p>
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-amber-700">ref={aff.code}</td>
                      <td className="px-4 py-3 font-mono font-bold">{aff.commissionRate}%</td>
                      <td className="px-4 py-3 font-mono">{aff.totalClicks} / {aff.conversions}</td>
                      <td className="px-4 py-3 font-mono font-bold text-stone-900">${aff.totalRevenueGenerated.toFixed(2)}</td>
                      <td className="px-4 py-3 font-mono font-bold text-emerald-600">${aff.unpaidBalance.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => payoutAffiliate(aff.id)}
                          disabled={aff.unpaidBalance <= 0}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold rounded-lg transition-colors cursor-pointer text-[11px]"
                        >
                          Settle Payout
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Discount Coupons & Email Broadcasts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Discount Coupons Creator */}
            <div className="p-6 rounded-3xl bg-white border border-stone-200 space-y-4 shadow-sm">
              <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
                <Gift className="w-4 h-4 text-indigo-600" />
                <span>Store Discount Coupons</span>
              </h4>

              <div className="space-y-2">
                {coupons.map((c) => (
                  <div key={c.id} className="p-3 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center gap-2 font-mono font-bold text-stone-900">
                        <span>{c.code}</span>
                        <span className="px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-700 font-semibold text-[10px]">
                          -{c.discountPercentage}%
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-500 mt-0.5">{c.description} • Used {c.usedCount} times</p>
                    </div>

                    <button
                      onClick={() => toggleCouponStatus(c.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        c.isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {c.isActive ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Coupon Form */}
              <form onSubmit={handleCreateCoupon} className="pt-4 border-t border-stone-100 space-y-3">
                <h5 className="text-xs font-bold text-stone-700">Create New Promo Code</h5>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="CODE (e.g. FLASH30)"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value)}
                    className="px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono uppercase focus:outline-none focus:border-stone-900"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Discount % (e.g. 20)"
                    value={newCouponPct}
                    onChange={(e) => setNewCouponPct(Number(e.target.value))}
                    className="px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono focus:outline-none focus:border-stone-900"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Description..."
                  value={newCouponDesc}
                  onChange={(e) => setNewCouponDesc(e.target.value)}
                  className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-stone-900 text-white text-xs font-bold rounded-xl hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Create & Activate Coupon
                </button>
              </form>
            </div>

            {/* Email Broadcast Marketing */}
            <div className="p-6 rounded-3xl bg-white border border-stone-200 space-y-4 shadow-sm">
              <h4 className="text-sm font-bold text-stone-900 font-mono uppercase flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-600" />
                <span>Email Marketing & Broadcast Blast</span>
              </h4>

              <div className="space-y-2">
                {campaigns.map((camp) => (
                  <div key={camp.id} className="p-3 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-1">
                    <div className="flex items-center justify-between font-bold text-stone-900">
                      <span className="truncate pr-2">{camp.title}</span>
                      <span className="text-emerald-700 font-mono font-bold shrink-0">${camp.revenueGenerated.toFixed(2)}</span>
                    </div>
                    <p className="text-[11px] text-stone-500 truncate">{camp.subject}</p>
                    <div className="flex items-center gap-3 text-[10px] text-stone-400 font-mono pt-1">
                      <span>Recipients: {camp.recipientsCount}</span>
                      <span>Open: {camp.openRate}%</span>
                      <span>CTR: {camp.clickRate}%</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Broadcast Form */}
              <form onSubmit={handleSendCampaign} className="pt-4 border-t border-stone-100 space-y-3">
                <h5 className="text-xs font-bold text-stone-700">Dispatch Marketing Campaign</h5>
                <input
                  type="text"
                  required
                  placeholder="Internal Campaign Name"
                  value={newCampTitle}
                  onChange={(e) => setNewCampTitle(e.target.value)}
                  className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                />
                <input
                  type="text"
                  required
                  placeholder="Email Subject Line"
                  value={newCampSubject}
                  onChange={(e) => setNewCampSubject(e.target.value)}
                  className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-stone-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-amber-300" />
                  <span>Send Broadcast to 4,250 Subscribers</span>
                </button>
              </form>

            </div>

          </div>

        </div>
      )}

      {/* TAB 4: CUSTOMERS CRM */}
      {activeTab === 'customers' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-50 text-stone-500 uppercase font-mono border-b border-stone-200">
                  <tr>
                    <th className="px-6 py-3.5 font-bold">Customer Profile</th>
                    <th className="px-6 py-3.5 font-bold">Region</th>
                    <th className="px-6 py-3.5 font-bold">Orders Placed</th>
                    <th className="px-6 py-3.5 font-bold">Lifetime Value</th>
                    <th className="px-6 py-3.5 font-bold">Member Since</th>
                    <th className="px-6 py-3.5 font-bold text-right">VIP Tier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {customers.map((cust) => (
                    <tr key={cust.id} className="hover:bg-stone-50/60">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img
                          src={cust.avatar}
                          alt={cust.name}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover border border-stone-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-stone-900">{cust.name}</div>
                          <div className="text-stone-500 font-mono text-[11px]">{cust.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-stone-700">{cust.country}</td>
                      <td className="px-6 py-4 font-mono font-bold">{cust.orderCount} orders</td>
                      <td className="px-6 py-4 font-display font-extrabold text-stone-900">
                        {formatPrice(cust.totalSpend)}
                      </td>
                      <td className="px-6 py-4 font-mono text-stone-500">{cust.joinedDate}</td>
                      <td className="px-6 py-4 text-right">
                        {cust.isVIP ? (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] uppercase border border-amber-300">
                            ★ VIP Client
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 text-[10px]">
                            Standard
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* CREATE DIGITAL PRODUCT MODAL */}
      {isCreatingProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="bg-[#faf8f5] text-stone-900 w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 bg-white">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-stone-900 text-amber-300 flex items-center justify-center font-bold text-xs font-mono">
                  cy
                </div>
                <h3 className="text-sm font-bold text-stone-900 font-display">Upload New Digital Product / Template</h3>
              </div>
              <button onClick={() => setIsCreatingProduct(false)} className="p-1 rounded-full text-stone-500 hover:bg-stone-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              
              {/* Device File Upload Trigger */}
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-stone-900 font-bold text-xs">
                    <FileUp className="w-4 h-4 text-amber-700" />
                    <span>Upload Product Package From Your Device</span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono">Direct File Extraction</span>
                </div>

                <input
                  ref={fileUploadInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleDevicePackageUpload}
                />

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileUploadInputRef.current?.click()}
                    className="px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-amber-300 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>Choose File from Device...</span>
                  </button>

                  <div className="text-xs text-stone-600 truncate flex-1 font-mono">
                    {uploadedFileNamePreview ? (
                      <span className="text-emerald-700 font-bold">✓ {uploadedFileNamePreview}</span>
                    ) : (
                      <span className="text-stone-400 italic">No device file chosen yet</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Cover Image Upload */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">Product Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Next.js SaaS Starter Kit"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none focus:border-stone-900"
                  >
                    <option value="saas">SaaS Boilerplate</option>
                    <option value="ebook">eBook & Handbook</option>
                    <option value="template">Figma & UI Kit</option>
                    <option value="codekit">Dev Codekit</option>
                    <option value="graphics">3D Graphics</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Subtitle / Punchline</label>
                <input
                  type="text"
                  placeholder="One sentence describing the unique value proposition..."
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                />
              </div>

              {/* Cover image picker */}
              <div>
                <input
                  ref={imageUploadInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleDeviceImageUpload}
                />
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-stone-700">Cover Image URL or Device File</label>
                  <button
                    type="button"
                    onClick={() => imageUploadInputRef.current?.click()}
                    className="text-[11px] text-amber-700 hover:text-amber-800 font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="w-3 h-3" />
                    <span>Upload Image from Device</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={newCoverImage}
                  onChange={(e) => setNewCoverImage(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900 font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">Price ($ USD)</label>
                  <input
                    type="number"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono font-bold focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">Original Price ($ USD)</label>
                  <input
                    type="number"
                    value={newOriginalPrice}
                    onChange={(e) => setNewOriginalPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono focus:outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">File Name</label>
                  <input
                    type="text"
                    value={newFileName}
                    onChange={(e) => setNewFileName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">File Size</label>
                  <input
                    type="text"
                    value={newFileSize}
                    onChange={(e) => setNewFileSize(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono focus:outline-none focus:border-stone-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700 block mb-1">License Prefix</label>
                  <input
                    type="text"
                    value={newKeyPrefix}
                    onChange={(e) => setNewKeyPrefix(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs font-mono uppercase focus:outline-none focus:border-stone-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Features (Comma Separated)</label>
                <input
                  type="text"
                  value={newFeatures}
                  onChange={(e) => setNewFeatures(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:border-stone-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsCreatingProduct(false)}
                  className="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-md"
                >
                  Publish to cystore
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </motion.div>
  );
};
