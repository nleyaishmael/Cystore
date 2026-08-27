import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { 
  Product, 
  Review, 
  Order, 
  CartItem, 
  AffiliatePartner, 
  DiscountCoupon, 
  EmailCampaign, 
  CustomerProfile, 
  TelemetryEvent,
  AppViewMode,
  PaymentMethod,
  CryptoPaymentDetails
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_REVIEWS, 
  INITIAL_ORDERS, 
  INITIAL_AFFILIATES, 
  INITIAL_COUPONS, 
  INITIAL_CAMPAIGNS, 
  INITIAL_CUSTOMERS, 
  INITIAL_TELEMETRY_EVENTS 
} from '../data/mockData';
import confetti from 'canvas-confetti';

interface StoreContextType {
  // Navigation & View Mode
  viewMode: AppViewMode;
  setViewMode: (mode: AppViewMode) => void;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (prod: Product | null) => void;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'downloadsCount' | 'publishedAt'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  // Reviews
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'verifiedPurchase'>) => void;
  voteHelpfulReview: (reviewId: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, licenseType?: 'standard' | 'extended' | 'team') => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Checkout & Orders
  appliedCoupon: DiscountCoupon | null;
  applyCouponCode: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  referralCode: string;
  setReferralCode: (code: string) => void;
  processCheckout: (params: {
    customerName: string;
    customerEmail: string;
    paymentMethod: PaymentMethod;
    cryptoDetails?: CryptoPaymentDetails;
  }) => Promise<Order>;
  orders: Order[];
  refundOrder: (orderId: string) => void;
  activeOrderModal: Order | null;
  setActiveOrderModal: (order: Order | null) => void;

  // Affiliates & Marketing
  affiliates: AffiliatePartner[];
  addAffiliate: (partner: Omit<AffiliatePartner, 'id' | 'totalClicks' | 'conversions' | 'totalRevenueGenerated' | 'totalCommissionEarned' | 'unpaidBalance' | 'joinedDate' | 'status'>) => void;
  recordAffiliateClick: (code: string) => void;
  payoutAffiliate: (affiliateId: string) => void;

  // Coupons
  coupons: DiscountCoupon[];
  addCoupon: (coupon: Omit<DiscountCoupon, 'id' | 'usedCount'>) => void;
  toggleCouponStatus: (couponId: string) => void;

  // Email Campaigns
  campaigns: EmailCampaign[];
  sendCampaign: (campaign: Omit<EmailCampaign, 'id' | 'sentDate' | 'openRate' | 'clickRate' | 'revenueGenerated' | 'status'>) => void;

  // Customers CRM
  customers: CustomerProfile[];

  // Telemetry & Analytics
  telemetryEvents: TelemetryEvent[];
  logTelemetryEvent: (event: Omit<TelemetryEvent, 'id' | 'timestamp' | 'country' | 'ipHash'>) => void;
  clearTelemetry: () => void;
  simulateLiveTraffic: () => void;

  // File Download simulation
  triggerDownload: (fileName: string, content: string, orderId?: string) => void;

  // Currency
  currency: 'USD' | 'EUR' | 'GBP' | 'ETH' | 'SOL';
  setCurrency: (c: 'USD' | 'EUR' | 'GBP' | 'ETH' | 'SOL') => void;
  formatPrice: (amount: number) => string;

  // Toast notifications
  toast: { message: string; type: 'success' | 'info' | 'warning' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PRODUCTS = 'auravault_products_v1';
const LOCAL_STORAGE_KEY_REVIEWS = 'auravault_reviews_v1';
const LOCAL_STORAGE_KEY_ORDERS = 'auravault_orders_v1';
const LOCAL_STORAGE_KEY_AFFILIATES = 'auravault_affiliates_v1';
const LOCAL_STORAGE_KEY_COUPONS = 'auravault_coupons_v1';
const LOCAL_STORAGE_KEY_CAMPAIGNS = 'auravault_campaigns_v1';
const LOCAL_STORAGE_KEY_TELEMETRY = 'auravault_telemetry_v1';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation
  const [viewMode, setViewMode] = useState<AppViewMode>('store');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currency, setCurrency] = useState<'USD' | 'EUR' | 'GBP' | 'ETH' | 'SOL'>('USD');

  // Core Data with localStorage hydration
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PRODUCTS);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_REVIEWS);
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ORDERS);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [affiliates, setAffiliates] = useState<AffiliatePartner[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_AFFILIATES);
      return saved ? JSON.parse(saved) : INITIAL_AFFILIATES;
    } catch {
      return INITIAL_AFFILIATES;
    }
  });

  const [coupons, setCoupons] = useState<DiscountCoupon[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_COUPONS);
      return saved ? JSON.parse(saved) : INITIAL_COUPONS;
    } catch {
      return INITIAL_COUPONS;
    }
  });

  const [campaigns, setCampaigns] = useState<EmailCampaign[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CAMPAIGNS);
      return saved ? JSON.parse(saved) : INITIAL_CAMPAIGNS;
    } catch {
      return INITIAL_CAMPAIGNS;
    }
  });

  const [customers, setCustomers] = useState<CustomerProfile[]>(INITIAL_CUSTOMERS);

  const [telemetryEvents, setTelemetryEvents] = useState<TelemetryEvent[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY_TELEMETRY);
      return saved ? JSON.parse(saved) : INITIAL_TELEMETRY_EVENTS;
    } catch {
      return INITIAL_TELEMETRY_EVENTS;
    }
  });

  // Shopping Cart & Checkout
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [appliedCoupon, setAppliedCoupon] = useState<DiscountCoupon | null>(null);
  const [referralCode, setReferralCode] = useState<string>('TECHLAUNCH');
  const [activeOrderModal, setActiveOrderModal] = useState<Order | null>(null);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'warning' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4000);
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_REVIEWS, JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_ORDERS, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_AFFILIATES, JSON.stringify(affiliates));
    } catch (e) {
      console.error(e);
    }
  }, [affiliates]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_COUPONS, JSON.stringify(coupons));
    } catch (e) {
      console.error(e);
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_CAMPAIGNS, JSON.stringify(campaigns));
    } catch (e) {
      console.error(e);
    }
  }, [campaigns]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY_TELEMETRY, JSON.stringify(telemetryEvents.slice(0, 100)));
    } catch (e) {
      console.error(e);
    }
  }, [telemetryEvents]);

  // Telemetry logger helper
  const logTelemetryEvent = useCallback((eventData: Omit<TelemetryEvent, 'id' | 'timestamp' | 'country' | 'ipHash'>) => {
    const countries = ['US', 'DE', 'GB', 'SG', 'CA', 'FR', 'NL', 'JP', 'AU', 'IN'];
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    const ipHash = Math.random().toString(36).substring(2, 6) + '...' + Math.random().toString(36).substring(2, 5);

    const newEvent: TelemetryEvent = {
      id: 'te-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      timestamp: Date.now(),
      country: randomCountry,
      ipHash,
      ...eventData
    };

    setTelemetryEvents(prev => [newEvent, ...prev.slice(0, 150)]);
  }, []);

  // Global click tracker for telemetry movement map
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      // Calculate normalized viewport percentage
      const x = Math.round((e.clientX / window.innerWidth) * 100);
      const y = Math.round((e.clientY / window.innerHeight) * 100);
      
      const targetElement = e.target as HTMLElement;
      const targetText = targetElement?.innerText?.slice(0, 30) || targetElement?.tagName || 'Screen Surface';

      logTelemetryEvent({
        type: 'click',
        target: `Click on "${targetText.trim()}"`,
        path: window.location.pathname || '/',
        x,
        y,
        device: window.innerWidth < 768 ? 'mobile' : window.innerWidth < 1024 ? 'tablet' : 'desktop'
      });
    };

    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, [logTelemetryEvent]);

  // Simulate random incoming visitors & interactions for telemetry dashboard
  const simulateLiveTraffic = useCallback(() => {
    const actions: Array<{ type: TelemetryEvent['type']; target: string; path: string }> = [
      { type: 'page_view', target: 'Browsing Storefront Catalog', path: '/' },
      { type: 'product_view', target: 'Viewing NexusAI Boilerplate', path: '/product/nexus-ai-saas-boilerplate' },
      { type: 'product_view', target: 'Viewing Zero-to-One Micro-SaaS Blueprint', path: '/product/zero-to-one-micro-saas-playbook' },
      { type: 'add_to_cart', target: 'Added Aura UI Masterkit to Cart', path: '/cart' },
      { type: 'checkout_init', target: 'Initiated Crypto Solana Checkout', path: '/checkout' },
      { type: 'search_query', target: 'Searched for "Next.js AI"', path: '/search' },
      { type: 'affiliate_referral', target: 'Referral hit from Twitter via ref=TECHLAUNCH', path: '/?ref=TECHLAUNCH' },
    ];

    const randomAction = actions[Math.floor(Math.random() * actions.length)];
    const x = Math.floor(Math.random() * 80) + 10;
    const y = Math.floor(Math.random() * 70) + 15;

    logTelemetryEvent({
      ...randomAction,
      x,
      y,
      device: Math.random() > 0.4 ? 'desktop' : 'mobile',
      metadata: { simulated: true }
    });

    showToast(`Incoming visitor event: ${randomAction.target}`, 'info');
  }, [logTelemetryEvent, showToast]);

  // Currency formatting
  const formatPrice = useCallback((amount: number): string => {
    if (currency === 'EUR') return `€${(amount * 0.92).toFixed(2)}`;
    if (currency === 'GBP') return `£${(amount * 0.79).toFixed(2)}`;
    if (currency === 'ETH') return `Ξ${(amount / 3450).toFixed(4)}`;
    if (currency === 'SOL') return `◎${(amount / 172).toFixed(2)}`;
    return `$${amount.toFixed(2)}`;
  }, [currency]);

  // Product CRUD
  const addProduct = useCallback((productData: Omit<Product, 'id' | 'rating' | 'reviewCount' | 'downloadsCount' | 'publishedAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: 'prod-' + Date.now(),
      rating: 5.0,
      reviewCount: 1,
      downloadsCount: 0,
      publishedAt: new Date().toISOString().split('T')[0],
      faqs: productData.faqs || [
        {
          question: 'How do I access this digital product after checkout?',
          answer: 'You will receive immediate download links in your customer vault and via email receipt, along with SaaS license keys.'
        }
      ]
    };

    setProducts(prev => [newProduct, ...prev]);
    showToast(`Published product: "${newProduct.title}" successfully!`);
    logTelemetryEvent({
      type: 'page_view',
      target: `New Product Created: ${newProduct.title}`,
      path: '/admin/products',
      device: 'desktop'
    });
  }, [showToast, logTelemetryEvent]);

  const updateProduct = useCallback((updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    showToast(`Updated product: "${updated.title}"`);
  }, [showToast]);

  const deleteProduct = useCallback((productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product removed from store', 'warning');
  }, [showToast]);

  // Reviews
  const addReview = useCallback((reviewData: Omit<Review, 'id' | 'date' | 'helpfulCount' | 'verifiedPurchase'>) => {
    const newReview: Review = {
      ...reviewData,
      id: 'rev-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      helpfulCount: 1,
      verifiedPurchase: true,
      userVotedHelpful: false
    };

    setReviews(prev => [newReview, ...prev]);

    // Recalculate product rating
    setProducts(prev => prev.map(prod => {
      if (prod.id === reviewData.productId) {
        const prodReviews = [...reviews.filter(r => r.productId === prod.id), newReview];
        const avg = prodReviews.reduce((sum, r) => sum + r.rating, 0) / prodReviews.length;
        return {
          ...prod,
          rating: Number(avg.toFixed(2)),
          reviewCount: prodReviews.length
        };
      }
      return prod;
    }));

    showToast('Thank you! Your verified rating & review has been published.');
    logTelemetryEvent({
      type: 'review_submit',
      target: `New Review on Product: ${reviewData.productId} (${reviewData.rating} Stars)`,
      path: `/product/${reviewData.productId}`,
      device: 'desktop'
    });
  }, [reviews, showToast, logTelemetryEvent]);

  const voteHelpfulReview = useCallback((reviewId: string) => {
    setReviews(prev => prev.map(r => {
      if (r.id === reviewId) {
        const hasVoted = r.userVotedHelpful;
        return {
          ...r,
          helpfulCount: hasVoted ? r.helpfulCount - 1 : r.helpfulCount + 1,
          userVotedHelpful: !hasVoted
        };
      }
      return r;
    }));
  }, []);

  // Cart operations
  const addToCart = useCallback((product: Product, licenseType: 'standard' | 'extended' | 'team' = 'standard') => {
    let multiplier = 1;
    if (licenseType === 'extended') multiplier = 1.8;
    if (licenseType === 'team') multiplier = 3.2;

    const itemPrice = Math.round(product.price * multiplier);

    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.licenseType === licenseType);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id && item.licenseType === licenseType
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, licenseType, price: itemPrice, quantity: 1 }];
    });

    setIsCartOpen(true);
    showToast(`Added "${product.title}" to cart!`);
    logTelemetryEvent({
      type: 'add_to_cart',
      target: `Added ${product.title} (${licenseType} license)`,
      path: `/product/${product.slug}`,
      device: 'desktop',
      metadata: { productId: product.id, price: itemPrice }
    });
  }, [showToast, logTelemetryEvent]);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateCartQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
    }
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Coupon application
  const applyCouponCode = useCallback((codeToTest: string) => {
    const cleanCode = codeToTest.trim().toUpperCase();
    const found = coupons.find(c => c.code.toUpperCase() === cleanCode && c.isActive);

    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }

    setAppliedCoupon(found);
    showToast(`Coupon applied! ${found.discountPercentage}% discount added.`);
    logTelemetryEvent({
      type: 'filter_apply',
      target: `Applied Discount Coupon: ${found.code} (${found.discountPercentage}%)`,
      path: '/checkout',
      device: 'desktop'
    });
    return { success: true, message: `Success! ${found.discountPercentage}% off applied.` };
  }, [coupons, showToast, logTelemetryEvent]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  // Affiliates
  const addAffiliate = useCallback((partnerData: Omit<AffiliatePartner, 'id' | 'totalClicks' | 'conversions' | 'totalRevenueGenerated' | 'totalCommissionEarned' | 'unpaidBalance' | 'joinedDate' | 'status'>) => {
    const newPartner: AffiliatePartner = {
      ...partnerData,
      id: 'aff-' + Date.now(),
      totalClicks: 0,
      conversions: 0,
      totalRevenueGenerated: 0,
      totalCommissionEarned: 0,
      unpaidBalance: 0,
      joinedDate: new Date().toISOString().split('T')[0],
      status: 'active'
    };

    setAffiliates(prev => [newPartner, ...prev]);
    showToast(`Affiliate partner created: ${newPartner.name} (Code: ${newPartner.code})`);
  }, [showToast]);

  const recordAffiliateClick = useCallback((code: string) => {
    setAffiliates(prev => prev.map(aff => {
      if (aff.code.toUpperCase() === code.toUpperCase()) {
        return { ...aff, totalClicks: aff.totalClicks + 1 };
      }
      return aff;
    }));

    logTelemetryEvent({
      type: 'affiliate_referral',
      target: `Referral Link Click: ref=${code}`,
      path: `/?ref=${code}`,
      device: 'desktop'
    });
  }, [logTelemetryEvent]);

  const payoutAffiliate = useCallback((affiliateId: string) => {
    setAffiliates(prev => prev.map(aff => {
      if (aff.id === affiliateId) {
        showToast(`Paid out $${aff.unpaidBalance.toFixed(2)} to ${aff.payoutAddress || aff.email}!`);
        return { ...aff, unpaidBalance: 0 };
      }
      return aff;
    }));
  }, [showToast]);

  // Coupons management
  const addCoupon = useCallback((couponData: Omit<DiscountCoupon, 'id' | 'usedCount'>) => {
    const newCoupon: DiscountCoupon = {
      ...couponData,
      id: 'coup-' + Date.now(),
      usedCount: 0,
      code: couponData.code.trim().toUpperCase()
    };
    setCoupons(prev => [newCoupon, ...prev]);
    showToast(`Created promotion code: ${newCoupon.code} (${newCoupon.discountPercentage}% off)`);
  }, [showToast]);

  const toggleCouponStatus = useCallback((couponId: string) => {
    setCoupons(prev => prev.map(c => c.id === couponId ? { ...c, isActive: !c.isActive } : c));
  }, []);

  // Email Campaigns
  const sendCampaign = useCallback((campaignData: Omit<EmailCampaign, 'id' | 'sentDate' | 'openRate' | 'clickRate' | 'revenueGenerated' | 'status'>) => {
    const newCampaign: EmailCampaign = {
      ...campaignData,
      id: 'camp-' + Date.now(),
      sentDate: new Date().toISOString().split('T')[0],
      openRate: Number((Math.random() * 20 + 45).toFixed(1)),
      clickRate: Number((Math.random() * 15 + 18).toFixed(1)),
      revenueGenerated: 0,
      status: 'sent'
    };

    setCampaigns(prev => [newCampaign, ...prev]);
    showToast(`Broadcast sent to ${newCampaign.recipientsCount.toLocaleString()} subscribers!`);
  }, [showToast]);

  // File Download Simulator: Creates and downloads a real Blob file into customer's browser!
  const triggerDownload = useCallback((fileName: string, content: string, orderId?: string) => {
    try {
      const blob = new Blob([
        `AURAVAULT DIGITAL PRODUCT ASSET DISPATCH\n=========================================\nFile: ${fileName}\nOrder ID: ${orderId || 'DIRECT-VAULT'}\nIssued: ${new Date().toISOString()}\n\nVerified License Content & Setup Instructions:\n-------------------------------------------------\n${content}\n\n=========================================\nSupport: support@auravault.io | Thank you for your business!`
      ], { type: 'text/plain;charset=utf-8' });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName.endsWith('.txt') || fileName.endsWith('.pdf') || fileName.endsWith('.zip') ? fileName : `${fileName}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      showToast(`Downloading "${fileName}"...`);

      // Update downloads count on order
      if (orderId) {
        setOrders(prev => prev.map(ord => ord.id === orderId ? { ...ord, totalDownloadsUsed: ord.totalDownloadsUsed + 1 } : ord));
      }

      logTelemetryEvent({
        type: 'download_asset',
        target: `Asset Download: ${fileName}`,
        path: '/customer/vault',
        device: 'desktop',
        metadata: { fileName, orderId }
      });
    } catch (e) {
      console.error(e);
      showToast('Download started', 'info');
    }
  }, [showToast, logTelemetryEvent]);

  // Process Checkout
  const processCheckout = useCallback(async (params: {
    customerName: string;
    customerEmail: string;
    paymentMethod: PaymentMethod;
    cryptoDetails?: CryptoPaymentDetails;
  }): Promise<Order> => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const discountAmount = appliedCoupon 
      ? Math.round((subtotal * (appliedCoupon.discountPercentage / 100)) * 100) / 100 
      : 0;
    const finalAmount = Math.max(0, subtotal - discountAmount);

    // Build order items with digital license keys and download links
    const orderItems = cart.map(item => {
      const p = item.product;
      const keyPrefix = p.saasDetails?.keyPrefix || 'AV-KEY-';
      const randomKey = `${keyPrefix}${Math.floor(1000 + Math.random() * 9000)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-2026`;

      return {
        productId: p.id,
        productTitle: p.title,
        productCategory: p.category,
        coverImage: p.coverImage,
        price: item.price,
        licenseType: item.licenseType,
        licenseKey: p.category === 'saas' || p.category === 'codekit' ? randomKey : undefined,
        downloadUrl: `/downloads/${p.fileDetails.fileName}`,
        fileName: p.fileDetails.fileName,
        fileSize: p.fileDetails.size
      };
    });

    const orderNum = `AV-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderNumber: orderNum,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      customerEmail: params.customerEmail,
      customerName: params.customerName,
      items: orderItems,
      subtotal,
      discountAmount,
      discountCode: appliedCoupon?.code,
      affiliateCode: referralCode || undefined,
      totalAmount: finalAmount,
      paymentMethod: params.paymentMethod,
      paymentStatus: 'completed',
      cryptoDetails: params.cryptoDetails,
      stripeReceiptUrl: params.paymentMethod.startsWith('stripe') ? `https://receipts.stripe.com/auravault/${orderNum}` : undefined,
      downloadToken: 'tok_' + Math.random().toString(36).substring(2, 14),
      downloadExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().replace('T', ' ').slice(0, 16),
      totalDownloadsUsed: 0
    };

    // Save order
    setOrders(prev => [newOrder, ...prev]);

    // Update coupon usage
    if (appliedCoupon) {
      setCoupons(prev => prev.map(c => c.id === appliedCoupon.id ? { ...c, usedCount: c.usedCount + 1 } : c));
    }

    // Update affiliate stats if referral code used
    if (referralCode) {
      setAffiliates(prev => prev.map(aff => {
        if (aff.code.toUpperCase() === referralCode.toUpperCase()) {
          const commissionEarned = (finalAmount * aff.commissionRate) / 100;
          return {
            ...aff,
            conversions: aff.conversions + 1,
            totalRevenueGenerated: aff.totalRevenueGenerated + finalAmount,
            totalCommissionEarned: aff.totalCommissionEarned + commissionEarned,
            unpaidBalance: aff.unpaidBalance + commissionEarned
          };
        }
        return aff;
      }));
    }

    // Update product downloads and customer list
    setProducts(prev => prev.map(prod => {
      const ordered = cart.find(ci => ci.product.id === prod.id);
      if (ordered) {
        return { ...prod, downloadsCount: prod.downloadsCount + ordered.quantity };
      }
      return prod;
    }));

    // Update or add customer profile
    setCustomers(prev => {
      const exists = prev.find(c => c.email.toLowerCase() === params.customerEmail.toLowerCase());
      if (exists) {
        return prev.map(c => c.email.toLowerCase() === params.customerEmail.toLowerCase() ? {
          ...c,
          totalSpend: c.totalSpend + finalAmount,
          orderCount: c.orderCount + 1,
          lastActive: 'Just now'
        } : c);
      }
      return [
        {
          id: 'cust-' + Date.now(),
          name: params.customerName,
          email: params.customerEmail,
          avatar: `https://images.unsplash.com/photo-${1534528741775 + Math.floor(Math.random() * 1000)}?auto=format&fit=crop&w=150&q=80`,
          country: 'United States',
          totalSpend: finalAmount,
          orderCount: 1,
          joinedDate: new Date().toISOString().split('T')[0],
          lastActive: 'Just now',
          isVIP: finalAmount > 150
        },
        ...prev
      ];
    });

    // Clear cart
    clearCart();
    setAppliedCoupon(null);

    // Fire celebratory confetti!
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    // Log telemetry
    logTelemetryEvent({
      type: 'purchase_complete',
      target: `Order ${orderNum} Confirmed ($${finalAmount}) via ${params.paymentMethod}`,
      path: '/order-success',
      device: 'desktop',
      metadata: { orderId: newOrder.id, amount: finalAmount, paymentMethod: params.paymentMethod }
    });

    setActiveOrderModal(newOrder);
    return newOrder;
  }, [cart, appliedCoupon, referralCode, clearCart, logTelemetryEvent]);

  // Refund Order
  const refundOrder = useCallback((orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, paymentStatus: 'refunded' } : o));
    showToast('Order refunded and licenses revoked.', 'info');
  }, [showToast]);

  const clearTelemetry = useCallback(() => {
    setTelemetryEvents([]);
    showToast('Telemetry stream reset.', 'info');
  }, [showToast]);

  return (
    <StoreContext.Provider
      value={{
        viewMode,
        setViewMode,
        activeCategory,
        setActiveCategory,
        searchQuery,
        setSearchQuery,
        selectedProduct,
        setSelectedProduct,

        products,
        addProduct,
        updateProduct,
        deleteProduct,

        reviews,
        addReview,
        voteHelpfulReview,

        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        cartItemCount,
        isCartOpen,
        setIsCartOpen,

        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        referralCode,
        setReferralCode,
        processCheckout,
        orders,
        refundOrder,
        activeOrderModal,
        setActiveOrderModal,

        affiliates,
        addAffiliate,
        recordAffiliateClick,
        payoutAffiliate,

        coupons,
        addCoupon,
        toggleCouponStatus,

        campaigns,
        sendCampaign,

        customers,

        telemetryEvents,
        logTelemetryEvent,
        clearTelemetry,
        simulateLiveTraffic,

        triggerDownload,

        currency,
        setCurrency,
        formatPrice,

        toast,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = (): StoreContextType => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
