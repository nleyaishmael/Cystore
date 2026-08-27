import { 
  Product, 
  Review, 
  Order, 
  AffiliatePartner, 
  DiscountCoupon, 
  EmailCampaign, 
  CustomerProfile,
  TelemetryEvent 
} from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-saas-nexus',
    title: 'NexusAI — Fullstack Micro-SaaS Boilerplate',
    subtitle: 'Next.js 15, Stripe + Crypto billing, Auth, and Multi-tenant AI workspaces ready to ship.',
    slug: 'nexus-ai-saas-boilerplate',
    description: 'Production-ready starter with multi-provider AI routing, team seat management, Stripe webhooks, and Crypto payment integration.',
    longDescription: `NexusAI is an all-in-one SaaS boiler kit created for indie hackers and high-velocity engineering teams. It eliminates 120+ hours of boilerplate setup with pre-built authentication, customizable billing tiers, dark/light theme systems, AI streaming endpoints, and transactional email triggers.\n\nIncludes 1-click Vercel and Docker deployment configs, automated database migrations with Drizzle ORM, and comprehensive role-based access control (RBAC).`,
    category: 'saas',
    price: 149,
    originalPrice: 249,
    rating: 4.95,
    reviewCount: 42,
    downloadsCount: 388,
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: '🔥 Best Seller',
    tags: ['Next.js', 'TypeScript', 'SaaS', 'Stripe', 'Crypto', 'AI API'],
    features: [
      'Pre-configured Stripe + Solana/ETH Crypto Checkout',
      'Multi-tenant Team Workspaces & Invite System',
      'Streaming AI Markdown Chat & Function Calling UI',
      'Automated Invoicing & License Key Verification Server',
      '100% Type-Safe Drizzle ORM + PostgreSQL / SQLite',
      'Lifetime Updates & Private Discord VIP Lounge Access'
    ],
    fileDetails: {
      size: '42.8 MB',
      format: 'ZIP (Full Repo + Docs)',
      fileName: 'nexus-ai-saas-v2.4.zip',
      version: 'v2.4.2',
      sampleContent: 'NEXUS-AI-SAAS-LICENSE: Thank you for purchasing! Run `npm install` and configure `.env.local`. Documentation: https://docs.nexus-saas.local'
    },
    saasDetails: {
      accessTier: 'Unlimited Production License',
      keyPrefix: 'NXSAAS-PRO-',
      liveDemoUrl: 'https://nexus-ai-demo.preview.io',
      apiDocsUrl: 'https://docs.nexus-ai.dev',
      monthlyValue: 49
    },
    isFeatured: true,
    publishedAt: '2026-06-15',
    author: {
      name: 'Julian Vance',
      role: 'Staff Architect & SaaS Founder',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    faqs: [
      {
        question: 'Can I build and monetize commercial client apps with this?',
        answer: 'Yes! The standard and extended licenses grant 100% royalty-free commercial distribution rights for unlimited client and self-hosted products.'
      },
      {
        question: 'How do crypto payments settle?',
        answer: 'The repository contains instant on-chain verification modules for Solana and EVM wallets with auto-webhook callbacks.'
      }
    ]
  },
  {
    id: 'prod-ebook-microfoundry',
    title: 'The Zero-to-One Indie Micro-SaaS Blueprint',
    subtitle: 'A practical, battle-tested playbook on building $10k/mo automated software businesses without venture capital.',
    slug: 'zero-to-one-micro-saas-playbook',
    description: '320 pages of exact scripts, pricing matrices, Cold DM frameworks, automated onboarding funnels, and SEO growth mechanics.',
    longDescription: `Written by a 4x bootstrapped founder who built and scaled digital software assets to 7-figure exits. This is not high-level fluff—it contains verbatim cold outreach sequences, viral programmatic SEO schema architectures, churn reduction playbooks, and stripe pricing experiments that converted at 8.4%.\n\nAlso includes downloadable Notion operational templates, 15 case studies, and Excel financial modeling sheets.`,
    category: 'ebook',
    price: 39,
    originalPrice: 79,
    rating: 4.98,
    reviewCount: 68,
    downloadsCount: 942,
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: '⭐ Must Read',
    tags: ['eBook', 'Indie Hacker', 'Bootstrapping', 'SaaS Growth', 'Marketing'],
    features: [
      '320 High-Resolution PDF & ePub Formats',
      '14 Downloadable Growth Spreadsheets & Notion Hub',
      'Real Stripe Analytics Case Studies ($0 to $45k MRR)',
      'Programmatic SEO Playbook & Backlink Playbook',
      'Conversion Copywriting Templates for Landing Pages'
    ],
    fileDetails: {
      size: '18.4 MB',
      format: 'PDF + EPUB + MOBI',
      fileName: 'zero-to-one-micro-saas-handbook.pdf',
      version: 'Edition 2026.3',
      sampleContent: 'CHAPTER 1: Ideation Without Validation Is Procrastination. Rule #1: Sell the pain, deliver the relief...'
    },
    isFeatured: true,
    publishedAt: '2026-05-10',
    author: {
      name: 'Elena Rostova',
      role: 'Bootstrapped Founder ($2.4M Exits)',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'prod-template-aura-ui',
    title: 'Aura Design System & Tailwind UI Masterkit',
    subtitle: 'Over 480+ handcrafted responsive components, dashboards, dark mode palettes, and Figma tokens.',
    slug: 'aura-design-system-tailwind-kit',
    description: 'The highest fidelity UI design system for Figma and React Tailwind. Built with accessible WCAG AAA contrast, micro-interactions, and motion presets.',
    longDescription: `Aura UI delivers a pristine, serene visual aesthetic engineered specifically for high-end SaaS applications, fintech platforms, and boutique creator stores. Includes complete Figma design variables, auto-layout 5.0 tokens, and copy-paste React Tailwind components.`,
    category: 'template',
    price: 79,
    originalPrice: 129,
    rating: 4.92,
    reviewCount: 31,
    downloadsCount: 512,
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: '✨ Top Rated',
    tags: ['Figma', 'Tailwind CSS', 'React', 'Design System', 'UI Kit'],
    features: [
      '480+ Clean Tailwind v4 React & HTML Components',
      'Complete Figma File with Variables & Auto Layout 5.0',
      'Light & Obsidian Dark Mode Palette Presets',
      'Interactive Chart & Telemetry Dashboard Widgets',
      'Accessible Form Inputs, Modals, Menus, Data Tables'
    ],
    fileDetails: {
      size: '124.5 MB',
      format: 'Figma (.fig) + React Components (.zip)',
      fileName: 'aura-ui-masterkit-v3.zip',
      version: 'v3.1.0',
      sampleContent: 'AURA-UI-COMPONENTS-EXPORT: 480+ validated components. Check /components/ui folder for instant copy-paste.'
    },
    isFeatured: true,
    publishedAt: '2026-07-01',
    author: {
      name: 'Marcus Chen',
      role: 'Lead Design Engineer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'prod-saas-whisper-api',
    title: 'OmniTranscribe & Voice Summarizer SaaS Engine',
    subtitle: 'Self-hosted AI audio pipeline with speaker diarization, auto-action item extraction, and webhook integrations.',
    slug: 'omni-transcribe-voice-saas-engine',
    description: 'Turn voice memos, podcasts, and video meetings into instant structured notes, chapter timestamps, and task boards.',
    longDescription: `Deploy your own AI transcription enterprise platform in minutes. Comes with pre-configured Docker cluster, FastAPI background queue worker, WebRTC audio recorder, and client dashboard with real-time word highlighting.`,
    category: 'saas',
    price: 199,
    originalPrice: 299,
    rating: 4.88,
    reviewCount: 19,
    downloadsCount: 164,
    coverImage: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: '⚡ AI Powered',
    tags: ['AI Audio', 'Whisper', 'Python', 'FastAPI', 'SaaS', 'Docker'],
    features: [
      'Multi-lingual speech-to-text with 99.1% accuracy',
      'Automated Speaker Diarization (Speaker 1, Speaker 2)',
      'Action Item & Decision Matrix Extraction',
      'Pre-built Stripe Usage-Based Metering API',
      'Full Docker Compose & Helm Chart Deployment'
    ],
    fileDetails: {
      size: '88.2 MB',
      format: 'Full Source Code + Docker Containers',
      fileName: 'omni-transcribe-saas-v1.8.zip',
      version: 'v1.8.0',
      sampleContent: 'OMNITRANSCRIBE-DEPLOY: docker compose up -d. Ready on port 8000.'
    },
    saasDetails: {
      accessTier: 'Commercial Enterprise SaaS License',
      keyPrefix: 'OMNI-VOICE-',
      liveDemoUrl: 'https://voice-demo.auravault.io',
      apiDocsUrl: 'https://api.auravault.io/omni',
      monthlyValue: 79
    },
    publishedAt: '2026-07-20',
    author: {
      name: 'Sophia Lindqvist',
      role: 'AI Infrastructure Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'prod-codekit-solana-pay',
    title: 'CryptoPay SDK & Webhook Merchant Engine',
    subtitle: 'Drop-in crypto checkout for Bitcoin, Ethereum, Solana, and USDT with zero middleman fees.',
    slug: 'cryptopay-sdk-merchant-engine',
    description: 'Accept non-custodial crypto payments straight into your cold or hot wallets. Automatic exchange rate conversion and instant download token triggers.',
    longDescription: `Eliminate 3-5% payment processor fees with non-custodial direct blockchain settlements. Includes QR code generator, live mempool listener, automatic gas optimization, and webhook dispatchers.`,
    category: 'codekit',
    price: 89,
    originalPrice: 149,
    rating: 4.96,
    reviewCount: 24,
    downloadsCount: 410,
    coverImage: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=1200&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: '💎 Web3 & FinTech',
    tags: ['Crypto', 'Solana', 'Ethereum', 'Web3', 'Payments', 'TypeScript'],
    features: [
      'Zero-Fee Direct Wallet Settlement (Self-Custody)',
      'Multi-chain QR Code generator & Deep Link triggers',
      'Real-time WebSocket Block Confirmer (0-conf detection)',
      'Digital Good Escrow & Automated Key Dispenser',
      'Integrates with React, Node.js, Next.js, and Python'
    ],
    fileDetails: {
      size: '14.2 MB',
      format: 'NPM Package Source + Example Store',
      fileName: 'cryptopay-merchant-engine-v2.1.zip',
      version: 'v2.1.4',
      sampleContent: 'CRYPTOPAY-SDK: Import { createCryptoPaymentSession } from "./cryptopay";'
    },
    publishedAt: '2026-08-01',
    author: {
      name: 'Julian Vance',
      role: 'Staff Architect & SaaS Founder',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    }
  },
  {
    id: 'prod-graphics-minimal-3d',
    title: 'Ethereal 3D Glass & Neumorphic Asset Bundle',
    subtitle: '160+ high-resolution transparent PNG & Blender 3D digital product renders and icons.',
    slug: 'ethereal-3d-glass-asset-bundle',
    description: 'Give your digital store, marketing hero sections, and SaaS landing pages a mesmerizing, tactile, luxury aesthetic.',
    longDescription: `Rendered in 8K resolution with realistic caustics, subsurface scattering, and changeable frosted glass tints. Includes original Blender (.blend) scene files and transparent cutouts.`,
    category: 'graphics',
    price: 49,
    originalPrice: 89,
    rating: 4.91,
    reviewCount: 15,
    downloadsCount: 290,
    coverImage: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80',
    previewImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80'
    ],
    badge: '🎨 Creative Asset',
    tags: ['3D Graphics', 'Blender', 'Icons', 'Glassmorphism', 'Renders'],
    features: [
      '160+ Transparent PNG Renders (4000x4000px 300 DPI)',
      'Original Blender (.blend) files with lighting rigs',
      'Customizable Color Gradients & Frosting Intensity',
      'Optimized WebP assets for lightning-fast page speed'
    ],
    fileDetails: {
      size: '410 MB',
      format: 'ZIP (PNGs + Blender Source)',
      fileName: 'ethereal-3d-glass-bundle.zip',
      version: 'v1.4',
      sampleContent: 'ETHEREAL-ASSETS: Extract .zip to view /transparent-png and /blender-sources folders.'
    },
    publishedAt: '2026-08-10',
    author: {
      name: 'Maya Lin',
      role: '3D Visual Artist',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    }
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-saas-nexus',
    customerName: 'Alex Thorne',
    customerEmail: 'alex.t@hypergrowth.co',
    rating: 5,
    title: 'Saved us 3 months of painful boilerplate setup',
    comment: 'The Stripe + Crypto webhook logic alone is worth ten times the price. Everything was typed seamlessly, and we deployed our micro-SaaS in 48 hours.',
    date: '2026-08-20',
    verifiedPurchase: true,
    helpfulCount: 18,
    userVotedHelpful: false
  },
  {
    id: 'rev-2',
    productId: 'prod-saas-nexus',
    customerName: 'Samantha Wu',
    customerEmail: 'sam@devcrafter.io',
    rating: 5,
    title: 'The cleanest TypeScript code I have ever bought',
    comment: 'Modular, properly documented, zero unnecessary dependencies, and the dark mode theme is breathtaking. Highly recommend for any indie founder.',
    date: '2026-08-22',
    verifiedPurchase: true,
    helpfulCount: 12,
    userVotedHelpful: false
  },
  {
    id: 'rev-3',
    productId: 'prod-ebook-microfoundry',
    customerName: 'David K.',
    customerEmail: 'david@solobuilder.net',
    rating: 5,
    title: 'Changed how I think about digital pricing models',
    comment: 'The cold outreach scripts and Notion operational launch checklist are pure gold. No generic advice here—pure tactical execution.',
    date: '2026-08-18',
    verifiedPurchase: true,
    helpfulCount: 27,
    userVotedHelpful: true
  },
  {
    id: 'rev-4',
    productId: 'prod-template-aura-ui',
    customerName: 'Liam O’Connor',
    customerEmail: 'liam@designcraft.studio',
    rating: 5,
    title: 'Flawless Figma variables and Tailwind tokens',
    comment: 'The spacing hierarchy and WCAG accessibility standards make building client dashboards a joy. Super crisp.',
    date: '2026-08-14',
    verifiedPurchase: true,
    helpfulCount: 9,
    userVotedHelpful: false
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1094',
    orderNumber: 'AV-2026-1094',
    date: '2026-08-27 09:12',
    customerEmail: 'sarah.miller@fintechops.com',
    customerName: 'Sarah Miller',
    items: [
      {
        productId: 'prod-saas-nexus',
        productTitle: 'NexusAI — Fullstack Micro-SaaS Boilerplate',
        productCategory: 'saas',
        coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
        price: 149,
        licenseType: 'standard',
        licenseKey: 'NXSAAS-PRO-8924-X99Q-2026',
        downloadUrl: '/downloads/nexus-ai-saas-v2.4.zip',
        fileName: 'nexus-ai-saas-v2.4.zip',
        fileSize: '42.8 MB'
      }
    ],
    subtotal: 149,
    discountAmount: 14.9,
    discountCode: 'WELCOME10',
    affiliateCode: 'TECHLAUNCH',
    totalAmount: 134.1,
    paymentMethod: 'stripe_card',
    paymentStatus: 'completed',
    stripeReceiptUrl: 'https://receipts.stripe.com/auravault/1094',
    downloadToken: 'tok_dwnld_99a83bc12f',
    downloadExpiresAt: '2026-09-27 09:12',
    totalDownloadsUsed: 1
  },
  {
    id: 'ord-1093',
    orderNumber: 'AV-2026-1093',
    date: '2026-08-27 08:35',
    customerEmail: 'crypto_builder@ethmail.cc',
    customerName: 'Vikram Patel',
    items: [
      {
        productId: 'prod-codekit-solana-pay',
        productTitle: 'CryptoPay SDK & Webhook Merchant Engine',
        productCategory: 'codekit',
        coverImage: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=400&q=80',
        price: 89,
        licenseType: 'standard',
        licenseKey: 'CRYPTO-SDK-7712-SOL-8821',
        downloadUrl: '/downloads/cryptopay-merchant-engine-v2.1.zip',
        fileName: 'cryptopay-merchant-engine-v2.1.zip',
        fileSize: '14.2 MB'
      },
      {
        productId: 'prod-ebook-microfoundry',
        productTitle: 'The Zero-to-One Indie Micro-SaaS Blueprint',
        productCategory: 'ebook',
        coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
        price: 39,
        licenseType: 'standard',
        downloadUrl: '/downloads/zero-to-one-micro-saas-handbook.pdf',
        fileName: 'zero-to-one-micro-saas-handbook.pdf',
        fileSize: '18.4 MB'
      }
    ],
    subtotal: 128,
    discountAmount: 0,
    totalAmount: 128,
    paymentMethod: 'crypto_sol',
    paymentStatus: 'completed',
    cryptoDetails: {
      currency: 'SOL',
      network: 'Solana Mainnet-Beta',
      walletAddress: '8xZpW8K9Y3d19p7B2A9uL0qN3sM6cV1gE4hT7jR5kF2a',
      cryptoAmount: 0.74,
      txHash: '5K3y...9uLm2Vp8XqRs7W1nZt0bF6cE',
      confirmations: 32,
      usdRate: 172.97
    },
    downloadToken: 'tok_dwnld_55bc8120fa',
    downloadExpiresAt: '2026-09-27 08:35',
    totalDownloadsUsed: 2
  },
  {
    id: 'ord-1092',
    orderNumber: 'AV-2026-1092',
    date: '2026-08-26 18:44',
    customerEmail: 'claire.design@nordic.se',
    customerName: 'Claire Bernard',
    items: [
      {
        productId: 'prod-template-aura-ui',
        productTitle: 'Aura Design System & Tailwind UI Masterkit',
        productCategory: 'template',
        coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80',
        price: 79,
        licenseType: 'extended',
        licenseKey: 'AURA-UI-EXT-4401-2026',
        downloadUrl: '/downloads/aura-ui-masterkit-v3.zip',
        fileName: 'aura-ui-masterkit-v3.zip',
        fileSize: '124.5 MB'
      }
    ],
    subtotal: 79,
    discountAmount: 0,
    affiliateCode: 'DESIGNGURU',
    totalAmount: 79,
    paymentMethod: 'stripe_card',
    paymentStatus: 'completed',
    stripeReceiptUrl: 'https://receipts.stripe.com/auravault/1092',
    downloadToken: 'tok_dwnld_33ef1028ba',
    downloadExpiresAt: '2026-09-26 18:44',
    totalDownloadsUsed: 3
  }
];

export const INITIAL_AFFILIATES: AffiliatePartner[] = [
  {
    id: 'aff-1',
    code: 'TECHLAUNCH',
    name: 'Indie Tech Newsletter',
    email: 'partners@indietech.club',
    commissionRate: 25,
    totalClicks: 1420,
    conversions: 84,
    totalRevenueGenerated: 8940,
    totalCommissionEarned: 2235,
    unpaidBalance: 460,
    payoutAddress: '0x71C...49A2 (USDC Polygon)',
    joinedDate: '2026-03-10',
    status: 'active'
  },
  {
    id: 'aff-2',
    code: 'DESIGNGURU',
    name: 'Figma Creators Hub',
    email: 'affiliate@figmacraft.design',
    commissionRate: 20,
    totalClicks: 890,
    conversions: 52,
    totalRevenueGenerated: 4108,
    totalCommissionEarned: 821.6,
    unpaidBalance: 175,
    payoutAddress: 'stripe_connect_acct_8992',
    joinedDate: '2026-04-18',
    status: 'active'
  },
  {
    id: 'aff-3',
    code: 'SOLANADEV',
    name: 'Web3 Builder Community',
    email: 'collab@solanadev.xyz',
    commissionRate: 30,
    totalClicks: 630,
    conversions: 39,
    totalRevenueGenerated: 3471,
    totalCommissionEarned: 1041.3,
    unpaidBalance: 320,
    payoutAddress: '8xZpW8K9Y3d19p7B2A9uL0qN3sM6cV1gE4hT7jR5kF2a (SOL)',
    joinedDate: '2026-05-02',
    status: 'active'
  }
];

export const INITIAL_COUPONS: DiscountCoupon[] = [
  {
    id: 'coup-1',
    code: 'WELCOME10',
    discountPercentage: 10,
    description: '10% off for all first-time store visitors',
    maxUses: 1000,
    usedCount: 342,
    expiryDate: '2026-12-31',
    isActive: true
  },
  {
    id: 'coup-2',
    code: 'LAUNCH25',
    discountPercentage: 25,
    description: 'Special 25% Flash Launch Discount',
    maxUses: 100,
    usedCount: 78,
    expiryDate: '2026-09-30',
    isActive: true
  },
  {
    id: 'coup-3',
    code: 'CRYPTOVIP',
    discountPercentage: 15,
    description: '15% savings when paying with Bitcoin or Solana',
    maxUses: 500,
    usedCount: 119,
    expiryDate: '2026-11-30',
    isActive: true
  }
];

export const INITIAL_CAMPAIGNS: EmailCampaign[] = [
  {
    id: 'camp-1',
    title: 'August Feature Drop: Next.js 15 + AI Agents update',
    subject: '⚡ Major Release: NexusAI Boilerplate now supports streaming tool calls',
    previewText: 'Download the updated v2.4 package from your customer vault today.',
    sentDate: '2026-08-22',
    recipientsCount: 3840,
    openRate: 54.8,
    clickRate: 26.2,
    revenueGenerated: 4620,
    status: 'sent'
  },
  {
    id: 'camp-2',
    title: 'Summer Digital Assets Flash Sale',
    subject: '🔥 48 Hours Only: 25% off all UI kits, eBooks, and code repositories',
    previewText: 'Use coupon code LAUNCH25 at checkout before midnight.',
    sentDate: '2026-08-10',
    recipientsCount: 3620,
    openRate: 49.3,
    clickRate: 19.8,
    revenueGenerated: 6180,
    status: 'sent'
  },
  {
    id: 'camp-3',
    title: 'Free Micro-SaaS Financial Model & Pricing Calculator',
    subject: '🎁 Free Download: How to price your digital SaaS for maximum LTV',
    previewText: 'A high-converting spreadsheet formula to calculate churn vs expansion MRR.',
    sentDate: '2026-08-01',
    recipientsCount: 3100,
    openRate: 61.2,
    clickRate: 34.5,
    revenueGenerated: 2890,
    status: 'sent'
  }
];

export const INITIAL_CUSTOMERS: CustomerProfile[] = [
  {
    id: 'cust-1',
    name: 'Sarah Miller',
    email: 'sarah.miller@fintechops.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    country: 'United States',
    totalSpend: 347,
    orderCount: 3,
    joinedDate: '2026-04-12',
    lastActive: 'Just now',
    isVIP: true
  },
  {
    id: 'cust-2',
    name: 'Vikram Patel',
    email: 'crypto_builder@ethmail.cc',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    country: 'Singapore',
    totalSpend: 267,
    orderCount: 2,
    joinedDate: '2026-06-04',
    lastActive: '1 hour ago',
    isVIP: true
  },
  {
    id: 'cust-3',
    name: 'Claire Bernard',
    email: 'claire.design@nordic.se',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    country: 'Sweden',
    totalSpend: 158,
    orderCount: 2,
    joinedDate: '2026-05-19',
    lastActive: 'Yesterday',
    isVIP: false
  },
  {
    id: 'cust-4',
    name: 'Liam Davies',
    email: 'liam@cloudforge.uk',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
    country: 'United Kingdom',
    totalSpend: 49,
    orderCount: 1,
    joinedDate: '2026-07-28',
    lastActive: '3 days ago',
    isVIP: false
  }
];

export const INITIAL_TELEMETRY_EVENTS: TelemetryEvent[] = [
  {
    id: 'te-1',
    timestamp: Date.now() - 1000 * 60 * 2,
    type: 'page_view',
    target: 'Storefront Homepage',
    path: '/',
    x: 45,
    y: 22,
    device: 'desktop',
    country: 'US',
    ipHash: '9a88...fe1'
  },
  {
    id: 'te-2',
    timestamp: Date.now() - 1000 * 60 * 5,
    type: 'product_view',
    target: 'NexusAI SaaS Boilerplate',
    path: '/product/nexus-ai-saas-boilerplate',
    x: 58,
    y: 44,
    device: 'desktop',
    country: 'DE',
    ipHash: '3c12...89a'
  },
  {
    id: 'te-3',
    timestamp: Date.now() - 1000 * 60 * 8,
    type: 'click',
    target: 'Quick Buy Button - Zero to One eBook',
    path: '/',
    x: 72,
    y: 65,
    device: 'mobile',
    country: 'GB',
    ipHash: '1a90...4f2'
  },
  {
    id: 'te-4',
    timestamp: Date.now() - 1000 * 60 * 12,
    type: 'checkout_init',
    target: 'Stripe Card Checkout Gateway',
    path: '/checkout',
    x: 50,
    y: 60,
    device: 'desktop',
    country: 'SG',
    ipHash: '8b44...7c0'
  },
  {
    id: 'te-5',
    timestamp: Date.now() - 1000 * 60 * 15,
    type: 'purchase_complete',
    target: 'Order #AV-2026-1094 Completed ($134.10)',
    path: '/order-success',
    x: 50,
    y: 50,
    device: 'desktop',
    country: 'US',
    ipHash: '9a88...fe1',
    metadata: { orderId: 'ord-1094', amount: 134.1 }
  },
  {
    id: 'te-6',
    timestamp: Date.now() - 1000 * 60 * 20,
    type: 'download_asset',
    target: 'zero-to-one-micro-saas-handbook.pdf (18.4 MB)',
    path: '/vault/downloads',
    x: 62,
    y: 35,
    device: 'mobile',
    country: 'CA',
    ipHash: '5e33...88d'
  },
  {
    id: 'te-7',
    timestamp: Date.now() - 1000 * 60 * 30,
    type: 'affiliate_referral',
    target: 'Referral link followed: ref=TECHLAUNCH',
    path: '/?ref=TECHLAUNCH',
    device: 'desktop',
    country: 'US',
    ipHash: '9a88...fe1'
  }
];
