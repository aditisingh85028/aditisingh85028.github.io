export const projectsData = [
  {
    id: "ott-stream",
    title: "OTT Stream",
    tagline: "Full-Stack Video Streaming & Entertainment Platform",
    category: "Production-Style Full-Stack Media Platform",
    featured: true,
    heroImage: "/assets/screenshots/ott-hero.png",
    githubUrl: "https://github.com/aditisingh85028/test",
    liveDemoUrl: "https://github.com/aditisingh85028/test",
    metrics: [
      { label: "REST Endpoints", value: "31", detail: "Across 9 modular controllers" },
      { label: "Mongoose Schemas", value: "7", detail: "Relational & embedded documents" },
      { label: "Vite Bundle Size", value: "~423KB", detail: "125KB gzipped production build" },
      { label: "Cold-Start Latency", value: "238–386ms", detail: "Optimized Express middleware pipeline" }
    ],
    techStack: [
      "React 18",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Razorpay SDK",
      "Cloudinary CDN",
      "Socket.io",
      "JWT",
      "bcryptjs"
    ],
    architectureOverview: "OTT Stream is engineered as a decoupled high-throughput media streaming architecture. The frontend utilizes React with Vite and Tailwind CSS for rapid client-side rendering and zero-layout-shift video viewing. The Node/Express backend provides a robust REST API with 9 discrete route modules, handling token-authenticated sessions, adaptive video playback state synchronization, automated Razorpay webhook/signature verification, and real-time Watch Party interactions.",
    keyHighlights: [
      {
        title: "Custom Video Engine & State Sync",
        description: "Stand-alone blockbuster & multi-season series schema with auto-sync 'Continue Watching' state debounced and persisted to MongoDB every 5 seconds. Allows users to resume video playback instantly across sessions and devices.",
        badge: "Auto-Sync 5s Debounce"
      },
      {
        title: "In-App Conversational AI Assistant",
        description: "Embedded smart chatbot querying MongoDB catalogs for contextual title, genre, mood, and cast recommendations with persistent session query history and instant suggested prompts.",
        badge: "Contextual Query Engine"
      },
      {
        title: "Hardened Monetization & Razorpay",
        description: "Multi-tier subscription engine (Mobile, Super, Premium) integrated with Razorpay. All transactions require server-side HMAC-SHA256 signature verification before activating subscription entitlements.",
        badge: "HMAC-SHA256 Verified"
      },
      {
        title: "Real-Time Watch Party & Social Cinema",
        description: "Simulated synchronized Watch Party cinema mode featuring synchronized media state and active simulated peer chat stream, accompanied by a compound-indexed rating & review system.",
        badge: "Social Cinema Experience"
      },
      {
        title: "Admin BI & Catalog CMS",
        description: "Role-based Admin Command Center with live gross revenue tracking, active subscription conversion rates, catalog analytics, and full CRUD management for movies, seasons, and episodes.",
        badge: "Live BI Dashboard"
      }
    ],
    endpoints: [
      { method: "POST", path: "/api/auth/register", desc: "User registration with bcrypt password hashing" },
      { method: "POST", path: "/api/auth/login", desc: "JWT generation with secure HTTP-only cookies" },
      { method: "GET", path: "/api/auth/me", desc: "Current authenticated session profile with role checks" },
      { method: "GET", path: "/api/content", desc: "Paginated catalog query with genre, type, & search filters" },
      { method: "GET", path: "/api/content/:id", desc: "Full title metadata, video stream URI, cast, & season tree" },
      { method: "POST", path: "/api/content", desc: "Admin-only title creation with Cloudinary video/poster upload" },
      { method: "PUT", path: "/api/content/:id", desc: "Update catalog metadata, episode list, and age certification" },
      { method: "DELETE", path: "/api/content/:id", desc: "Remove media title and cascade cleanup from watchlists" },
      { method: "GET", path: "/api/continue-watching", desc: "Fetch user playback progress markers" },
      { method: "POST", path: "/api/continue-watching", desc: "Upsert playback timestamp and duration (5s debounce)" },
      { method: "DELETE", path: "/api/continue-watching/:id", desc: "Clear media item from continue watching queue" },
      { method: "GET", path: "/api/watchlist", desc: "Fetch personal user bookmark list with populated media cards" },
      { method: "POST", path: "/api/watchlist/toggle", desc: "Atomic toggle of title in user's saved watchlist array" },
      { method: "GET", path: "/api/plans", desc: "Public subscription tier list with pricing & feature matrices" },
      { method: "POST", path: "/api/plans/create-order", desc: "Initialize Razorpay order id and server signature token" },
      { method: "POST", path: "/api/plans/verify-payment", desc: "Validate payment_signature with crypto HMAC-SHA256" },
      { method: "GET", path: "/api/analytics/dashboard", desc: "Admin KPI stats: total revenue, active users, top streams" },
      { method: "POST", path: "/api/chatbot/message", desc: "Process natural language movie & recommendation queries" },
      { method: "GET", path: "/api/reviews/:contentId", desc: "Fetch paginated reviews with compound user indexing" },
      { method: "POST", path: "/api/reviews", desc: "Submit 5-star rating with verified subscription badge" }
    ],
    schemas: [
      {
        name: "User",
        fields: "name, email, password, role (user/admin), subscription: { planId, status, expiresAt, razorpaySubscriptionId }, watchlist: [ObjectId]",
        notes: "Includes pre-save bcrypt hook and JWT generation helper methods."
      },
      {
        name: "Content",
        fields: "title, description, contentType (Movie/Series), genres: [String], rating, releaseYear, posterUrl, bannerUrl, videoUrl, duration, seasons: [{ seasonNumber, episodes: [{ episodeNumber, title, videoUrl, duration }] }], viewsCount",
        notes: "Compound text index on `title` and `description`; single field index on `genres` and `releaseYear`."
      },
      {
        name: "Transaction",
        fields: "userId (Ref), planId (Ref), amount, currency, razorpayOrderId, razorpayPaymentId, razorpaySignature, status (success/failed/pending), createdAt",
        notes: "Maintains financial audit trail with indexed razorpayPaymentId."
      },
      {
        name: "Plan",
        fields: "name, price, billingCycle (monthly/yearly), resolution (1080p/4K), maxScreens, features: [String], isActive",
        notes: "Seeded subscription options for multi-tier monetization."
      },
      {
        name: "Review",
        fields: "contentId (Ref), userId (Ref), rating (1-5), reviewText, createdAt",
        notes: "Compound unique index on `{ contentId: 1, userId: 1 }` preventing duplicate reviews."
      },
      {
        name: "Chatbot",
        fields: "userId (Ref), query, response, recommendedContent: [ObjectId], createdAt",
        notes: "Persistent audit log of AI assistant recommendation interactions."
      },
      {
        name: "Notification",
        fields: "userId (Ref), title, message, type (system/release/subscription), isRead, createdAt",
        notes: "TTL index on `createdAt` for automated pruning of older notifications."
      }
    ],
    gallery: [
      {
        url: "/assets/screenshots/ott-hero.png",
        caption: "OTT Stream Home Showcase: Featured hero carousel, continue watching tray, and personalized trending rails.",
        alt: "OTT Stream Home Showcase"
      },
      {
        url: "/assets/screenshots/ott-player.png",
        caption: "Custom Video Player: Cinema mode with playback speed control, resolution switcher, and 5s auto-progress sync.",
        alt: "OTT Stream Video Player"
      },
      {
        url: "/assets/screenshots/ott-watchparty.png",
        caption: "Interactive Chatbot & Watch Party: Real-time social engagement and conversational movie recommendation assistant.",
        alt: "OTT Stream Chatbot and Watch Party"
      },
      {
        url: "/assets/screenshots/ott-admin.png",
        caption: "Admin BI Command Dashboard: Live gross revenue metrics, subscriber conversion graphs, and catalog management.",
        alt: "OTT Stream Admin BI Dashboard"
      },
      {
        url: "/assets/screenshots/ott-subscription.png",
        caption: "Multi-Tier Subscription Matrix: Mobile, Super, and Premium pricing tiers with feature comparisons.",
        alt: "OTT Stream Subscription Plans"
      },
      {
        url: "/assets/screenshots/ott-razorpay.png",
        caption: "Razorpay Checkout Integration: Secure payment gateway with server-side HMAC-SHA256 signature verification.",
        alt: "Razorpay Checkout Screen"
      },
      {
        url: "/assets/screenshots/ott-browse.png",
        caption: "Filtered Catalog Explorer: Multi-genre and category filtering with instant sub-second search results.",
        alt: "OTT Stream Filtered Catalog"
      }
    ]
  },
  {
    id: "nexus-ecommerce",
    title: "Nexus",
    tagline: "High-Performance MERN E-Commerce & Conversational Commerce Platform",
    category: "High-Speed E-Commerce & Conversational Commerce",
    featured: true,
    heroImage: "/assets/screenshots/nexus-hero.png",
    githubUrl: "https://github.com/aditisingh85028/E-Commerce-Platform",
    liveDemoUrl: "https://github.com/aditisingh85028/E-Commerce-Platform",
    metrics: [
      { label: "REST Endpoints", value: "26", detail: "Across 6 specialized controllers" },
      { label: "Core Collections", value: "4", detail: "Relational MongoDB with embedded subdocs" },
      { label: "Production Build", value: "<1.5s", detail: "Optimized route-split bundle chunking" },
      { label: "Search Latency", value: "<85ms", detail: "In-memory node-cache & compound index" }
    ],
    techStack: [
      "React 18",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Recharts",
      "Stripe Sandbox",
      "Node-Cache",
      "Helmet",
      "JWT"
    ],
    architectureOverview: "Nexus is engineered for lightning-speed commercial transactions and fluid customer journeys. Designed with an MVC pattern, the Express backend integrates Node-Cache to eliminate redundant database hits on top-selling inventory while compound MongoDB indices accelerate faceted searches. The frontend utilizes React 18 code-splitting and zero-CLS skeleton placeholders, providing a snappy experience even on constrained mobile networks.",
    keyHighlights: [
      {
        title: "Engineered High Performance",
        description: "Compound indexing on `{ category: 1, price: 1 }` coupled with an in-memory caching tier (`node-cache`) delivering sub-85ms search response times. Zero-CLS skeleton loaders eliminate visual layout shifts during image hydration.",
        badge: "Sub-85ms Caching"
      },
      {
        title: "Conversational Shopping Assistant",
        description: "NLP intent extraction parsing user budget ceilings, preferred categories, and specific use cases. Employs a multi-factor recommendation scoring engine with direct in-drawer 'Add to Cart' actions.",
        badge: "NLP Intent Engine"
      },
      {
        title: "Frictionless Checkout & Stripe Terminal",
        description: "Stripe Elements-style terminal with live card network detection, server-side atomic stock reservation to prevent race conditions, promo code engine (`SAVE10`, `NEXUS20`), and timeline order tracking.",
        badge: "Atomic Stock Validation"
      },
      {
        title: "Admin Analytics & Visual BI",
        description: "Executive KPI metric cards and Recharts visualizations displaying 7-day rolling revenue curves, category distribution donuts, and order fulfillment state management.",
        badge: "Recharts Analytics"
      },
      {
        title: "Hardened Security & Data Integrity",
        description: "Helmet HTTP header protection, express-rate-limit brute force mitigation on checkout and auth routes, sanitized mongo queries against NoSQL injection, and strict JWT role validation.",
        badge: "Hardened Security"
      }
    ],
    endpoints: [
      { method: "POST", path: "/api/auth/register", desc: "Customer account creation with email format validation" },
      { method: "POST", path: "/api/auth/login", desc: "JWT token issuing with role-based claim attachment" },
      { method: "GET", path: "/api/products", desc: "Compound-indexed query with pagination, category filter & sorting" },
      { method: "GET", path: "/api/products/:id", desc: "Product detail with populated reviews and aggregate rating" },
      { method: "POST", path: "/api/products", desc: "Admin product creation with image URI and SKU inventory" },
      { method: "PUT", path: "/api/products/:id", desc: "Update product attributes, price adjustments, and stock levels" },
      { method: "DELETE", path: "/api/products/:id", desc: "Soft-delete or purge item with associated cart cleanup" },
      { method: "POST", path: "/api/ai/recommend", desc: "NLP conversational query parsing budget ceiling & preferences" },
      { method: "POST", path: "/api/payments/create-payment-intent", desc: "Stripe PaymentIntent generation with atomic stock check" },
      { method: "POST", path: "/api/payments/apply-coupon", desc: "Server-side coupon evaluation (e.g., SAVE10, NEXUS20)" },
      { method: "POST", path: "/api/orders", desc: "Persist verified order, update SKU quantities, generate order timeline" },
      { method: "GET", path: "/api/orders/my-orders", desc: "Customer order history with delivery milestone tracking" },
      { method: "GET", path: "/api/orders/:id", desc: "Individual receipt and fulfillment status details" },
      { method: "GET", path: "/api/admin/metrics", desc: "Live KPI metrics: Gross merchandise value, orders count, AOV" },
      { method: "GET", path: "/api/admin/sales-chart", desc: "Recharts 7-day revenue aggregation timeline" },
      { method: "PUT", path: "/api/admin/orders/:id/status", desc: "Fulfillment state transition (Processing -> Shipped -> Delivered)" }
    ],
    schemas: [
      {
        name: "Product",
        fields: "name, description, price, originalPrice, category, brand, stock, sku, images: [String], ratings: { average, count }, specifications: [{ key, value }], isFeatured, createdAt",
        notes: "Compound index on `{ category: 1, price: 1 }` and text index on `{ name: 'text', description: 'text' }`."
      },
      {
        name: "Order",
        fields: "user (Ref), orderItems: [{ product (Ref), name, qty, price, image }], shippingAddress: { address, city, postalCode, country }, paymentMethod, paymentResult: { id, status, update_time }, itemsPrice, taxPrice, shippingPrice, discountAmount, totalPrice, isPaid, paidAt, isDelivered, deliveredAt, statusTimeline: [{ status, timestamp, note }]",
        notes: "Atomic session transactions ensure product inventory is decremented without overselling race conditions."
      },
      {
        name: "User",
        fields: "name, email, password, isAdmin, cart: [{ product (Ref), qty }], addresses: [AddressSchema], createdAt",
        notes: "Persistent cart sync across devices; bcrypt password hashing with salt rounds."
      },
      {
        name: "Review",
        fields: "product (Ref), user (Ref), name, rating (1-5), comment, isVerifiedPurchase, createdAt",
        notes: "Populated into Product detail queries and triggers aggregate rating recomputation."
      }
    ],
    gallery: [
      {
        url: "/assets/screenshots/nexus-hero.png",
        caption: "Nexus E-Commerce Home: Dynamic product showcase, seasonal banners, and trending tech collections.",
        alt: "Nexus E-Commerce Home"
      },
      {
        url: "/assets/screenshots/nexus-catalog.png",
        caption: "Product Catalog: Faceted multi-category filtering, instant price sliders, and in-memory cached search.",
        alt: "Nexus Product Catalog"
      },
      {
        url: "/assets/screenshots/nexus-cart-checkout.png",
        caption: "Interactive Cart & Checkout: Real-time cart synchronization, discount voucher engine, and shipping calculator.",
        alt: "Nexus Cart and Checkout"
      },
      {
        url: "/assets/screenshots/nexus-admin.png",
        caption: "Admin Analytics Dashboard: Recharts 7-day revenue graphs, live order status, and inventory alerts.",
        alt: "Nexus Admin Analytics"
      },
      {
        url: "/assets/screenshots/nexus-ai.png",
        caption: "Conversational Shopping Assistant: Smart NLP budget parsing and multi-factor recommendation engine.",
        alt: "Nexus AI Shopping Assistant"
      },
      {
        url: "/assets/screenshots/nexus-detail.png",
        caption: "Product Detail View: High-res gallery, technical specifications table, and verified customer reviews.",
        alt: "Nexus Product Detail"
      },
      {
        url: "/assets/screenshots/nexus-stripe.png",
        caption: "Stripe Terminal Checkout: Live card detection, CVV validation, and cryptographic payment verification.",
        alt: "Stripe Terminal Payment"
      },
      {
        url: "/assets/screenshots/nexus-orders.png",
        caption: "Order Management & Tracking: Real-time fulfillment pipeline from Processing to Out for Delivery.",
        alt: "Nexus Order Management"
      }
    ]
  }
];
