export type ProductCategory = 'all' | 'ebook' | 'template' | 'saas' | 'codekit' | 'graphics';

export interface ProductFileDetails {
  size: string;
  format: string;
  fileName: string;
  version: string;
  sampleContent?: string; // downloadable content text / sample data
}

export interface ProductSaasDetails {
  accessTier: string;
  keyPrefix: string;
  liveDemoUrl?: string;
  apiDocsUrl?: string;
  monthlyValue?: number;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  description: string;
  longDescription: string;
  category: 'ebook' | 'template' | 'saas' | 'codekit' | 'graphics';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  downloadsCount: number;
  coverImage: string;
  previewImages: string[];
  badge?: string; // e.g. "Bestseller", "New Release", "Hot SaaS"
  tags: string[];
  features: string[];
  fileDetails: ProductFileDetails;
  saasDetails?: ProductSaasDetails;
  isFeatured?: boolean;
  publishedAt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  faqs?: ProductFAQ[];
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  customerEmail: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  helpfulCount: number;
  userVotedHelpful?: boolean;
}

export interface CartItem {
  product: Product;
  licenseType: 'standard' | 'extended' | 'team';
  price: number;
  quantity: number;
}

export type PaymentMethod = 
  | 'stripe_card'
  | 'stripe_apple_pay'
  | 'crypto_btc'
  | 'crypto_eth'
  | 'crypto_sol'
  | 'crypto_usdt';

export interface CryptoPaymentDetails {
  currency: 'BTC' | 'ETH' | 'SOL' | 'USDT';
  network: string;
  walletAddress: string;
  cryptoAmount: number;
  txHash: string;
  confirmations: number;
  usdRate: number;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  productCategory: string;
  coverImage: string;
  price: number;
  licenseType: 'standard' | 'extended' | 'team';
  licenseKey?: string;
  downloadUrl: string;
  fileName: string;
  fileSize: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  customerEmail: string;
  customerName: string;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  discountCode?: string;
  affiliateCode?: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'completed' | 'processing' | 'refunded';
  cryptoDetails?: CryptoPaymentDetails;
  stripeReceiptUrl?: string;
  downloadToken: string;
  downloadExpiresAt: string;
  totalDownloadsUsed: number;
}

export interface AffiliatePartner {
  id: string;
  code: string;
  name: string;
  email: string;
  commissionRate: number; // e.g. 25 for 25%
  totalClicks: number;
  conversions: number;
  totalRevenueGenerated: number;
  totalCommissionEarned: number;
  unpaidBalance: number;
  payoutAddress: string;
  joinedDate: string;
  status: 'active' | 'paused';
}

export interface TelemetryEvent {
  id: string;
  timestamp: number;
  type: 
    | 'page_view'
    | 'click'
    | 'product_view'
    | 'add_to_cart'
    | 'checkout_init'
    | 'purchase_complete'
    | 'download_asset'
    | 'search_query'
    | 'filter_apply'
    | 'review_submit'
    | 'affiliate_referral';
  target: string;
  path: string;
  x?: number; // percentage coordinate on screen (0-100)
  y?: number;
  device: 'desktop' | 'mobile' | 'tablet';
  country: string;
  ipHash: string;
  metadata?: Record<string, any>;
}

export interface EmailCampaign {
  id: string;
  title: string;
  subject: string;
  previewText: string;
  sentDate: string;
  recipientsCount: number;
  openRate: number; // percentage e.g. 48.2%
  clickRate: number; // percentage e.g. 21.5%
  revenueGenerated: number;
  status: 'sent' | 'scheduled' | 'draft';
}

export interface DiscountCoupon {
  id: string;
  code: string;
  discountPercentage: number;
  description: string;
  maxUses: number;
  usedCount: number;
  expiryDate: string;
  isActive: boolean;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  country: string;
  totalSpend: number;
  orderCount: number;
  joinedDate: string;
  lastActive: string;
  isVIP: boolean;
}

export type AppViewMode = 'store' | 'admin_operations' | 'admin_statistics' | 'customer_library';
