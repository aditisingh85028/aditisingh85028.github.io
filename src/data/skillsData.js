export const skillsData = {
  categories: [
    { id: "all", label: "All Skills" },
    { id: "languages", label: "Languages" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend & APIs" },
    { id: "database", label: "Database & Architecture" },
    { id: "security-tools", label: "Security & Tools" },
    { id: "exploring", label: "Currently Exploring" }
  ],
  skills: [
    // Languages
    {
      name: "JavaScript (ES6+)",
      category: "languages",
      proficiency: 95,
      level: "Advanced",
      highlight: "Async/Await, Closures, Event Loop, Functional Patterns, Web APIs",
      icon: "Code"
    },
    {
      name: "Java",
      category: "languages",
      proficiency: 85,
      level: "Proficient",
      highlight: "Object-Oriented Design, Collections Framework, Multithreading, Core DSA",
      icon: "Coffee"
    },
    {
      name: "C",
      category: "languages",
      proficiency: 80,
      level: "Proficient",
      highlight: "Memory Allocation, Pointers, Low-Level Data Structures, Embedded Basics",
      icon: "Cpu"
    },
    {
      name: "HTML5",
      category: "languages",
      proficiency: 95,
      level: "Advanced",
      highlight: "Semantic Elements, Accessibility (ARIA), SEO Optimization, Web Storage",
      icon: "Globe"
    },
    {
      name: "CSS3",
      category: "languages",
      proficiency: 90,
      level: "Advanced",
      highlight: "Flexbox, CSS Grid, Custom Animations, Media Queries, Glassmorphism",
      icon: "Palette"
    },

    // Frontend
    {
      name: "React.js",
      category: "frontend",
      proficiency: 92,
      level: "Advanced",
      highlight: "Hooks (Custom & Built-in), Context API, Component Lifecycle, Virtual DOM",
      icon: "Layers"
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      proficiency: 95,
      level: "Advanced",
      highlight: "Utility-First Styling, Custom Themes, Responsive Breakpoints, Transitions",
      icon: "Feather"
    },
    {
      name: "Responsive Web Design",
      category: "frontend",
      proficiency: 94,
      level: "Advanced",
      highlight: "Mobile-First Thinking, Fluid Typography, Zero-CLS Layouts, Touch Targets",
      icon: "Smartphone"
    },
    {
      name: "Vite",
      category: "frontend",
      proficiency: 90,
      level: "Advanced",
      highlight: "Instant HMR, Rollup Production Chunking, Asset Optimization, Plugin Setup",
      icon: "Zap"
    },
    {
      name: "State Management",
      category: "frontend",
      proficiency: 88,
      level: "Proficient",
      highlight: "Context API, Reducers, Local Storage Sync, Optimistic UI Updates",
      icon: "Repeat"
    },

    // Backend & APIs
    {
      name: "Node.js",
      category: "backend",
      proficiency: 90,
      level: "Advanced",
      highlight: "Non-Blocking Event Loop, Streams, File System, Cluster, Microservices",
      icon: "Server"
    },
    {
      name: "Express.js",
      category: "backend",
      proficiency: 92,
      level: "Advanced",
      highlight: "Middleware Chains, Router Modularization, Error Handling Pipelines",
      icon: "Network"
    },
    {
      name: "RESTful API Design",
      category: "backend",
      proficiency: 94,
      level: "Advanced",
      highlight: "Stateless Endpoints, HTTP Status Precision, Pagination, Input Sanitization",
      icon: "Send"
    },
    {
      name: "MVC Pattern",
      category: "backend",
      proficiency: 90,
      level: "Advanced",
      highlight: "Decoupled Models, Controllers & Services, Clean Separation of Concerns",
      icon: "Boxes"
    },
    {
      name: "Rate Limiting",
      category: "backend",
      proficiency: 86,
      level: "Proficient",
      highlight: "express-rate-limit, DDoS & Brute Force Prevention, IP Throttling",
      icon: "ShieldAlert"
    },
    {
      name: "Compression",
      category: "backend",
      proficiency: 85,
      level: "Proficient",
      highlight: "Gzip/Brotli payload compression, Reduced network payload latency",
      icon: "Minimize2"
    },

    // Database & Architecture
    {
      name: "MongoDB",
      category: "database",
      proficiency: 92,
      level: "Advanced",
      highlight: "BSON Documents, Aggregation Framework, Sharding, Replica Sets, Atlas",
      icon: "Database"
    },
    {
      name: "Mongoose",
      category: "database",
      proficiency: 94,
      level: "Advanced",
      highlight: "Schema Validation, Middleware Hooks, Population, Virtuals, Plugins",
      icon: "Binary"
    },
    {
      name: "Compound Indexing",
      category: "database",
      proficiency: 88,
      level: "Proficient",
      highlight: "Multi-key indexes, Text search queries, Query execution plan optimization",
      icon: "Filter"
    },
    {
      name: "Aggregation Pipelines",
      category: "database",
      proficiency: 86,
      level: "Proficient",
      highlight: "$match, $group, $project, $lookup stages for real-time analytics",
      icon: "TrendingUp"
    },
    {
      name: "Schema Modeling",
      category: "database",
      proficiency: 92,
      level: "Advanced",
      highlight: "Embedding vs Referencing tradeoffs, Atomic transactions, Sub-documents",
      icon: "GitFork"
    },

    // Security & Tools
    {
      name: "JWT Authentication",
      category: "security-tools",
      proficiency: 92,
      level: "Advanced",
      highlight: "HMAC signed tokens, Expiration handling, HTTP-only secure cookie storage",
      icon: "Key"
    },
    {
      name: "Role-Based Access (RBAC)",
      category: "security-tools",
      proficiency: 90,
      level: "Advanced",
      highlight: "Granular admin/user authorization guards, protected route middleware",
      icon: "Lock"
    },
    {
      name: "bcryptjs",
      category: "security-tools",
      proficiency: 92,
      level: "Advanced",
      highlight: "Salt generation rounds, one-way cryptographically secure password hashing",
      icon: "ShieldCheck"
    },
    {
      name: "Helmet",
      category: "security-tools",
      proficiency: 88,
      level: "Proficient",
      highlight: "XSS prevention, CSP headers, MIME sniffing disable, HSTS configuration",
      icon: "Shield"
    },
    {
      name: "Git & GitHub",
      category: "security-tools",
      proficiency: 90,
      level: "Advanced",
      highlight: "Feature branch workflows, Pull requests, Merge conflict resolution, CI/CD",
      icon: "GitBranch"
    },
    {
      name: "Postman",
      category: "security-tools",
      proficiency: 92,
      level: "Advanced",
      highlight: "Collection test suites, Environment variables, Automated payload assertions",
      icon: "CheckCircle"
    },
    {
      name: "VS Code",
      category: "security-tools",
      proficiency: 95,
      level: "Advanced",
      highlight: "Debugging, Extension ecosystems, Linting (ESLint, Prettier), Snippets",
      icon: "Terminal"
    },

    // Exploring
    {
      name: "PostgreSQL",
      category: "exploring",
      proficiency: 75,
      level: "Active Learning",
      highlight: "Relational modeling, SQL dialect, Foreign keys, ACID transactions, Prisma ORM",
      icon: "Database"
    },
    {
      name: "Agentic AI",
      category: "exploring",
      proficiency: 80,
      level: "Active Learning",
      highlight: "Autonomous agent workflows, tool calling, multi-step LLM reasoning systems",
      icon: "Bot"
    },
    {
      name: "AI Automation",
      category: "exploring",
      proficiency: 78,
      level: "Active Learning",
      highlight: "Prompt engineering, dynamic RAG pipelines, API-driven generative workflows",
      icon: "Sparkles"
    }
  ],
  engineeringPrinciples: [
    { title: "MVC Architecture", desc: "Strict separation of concerns across models, business logic, and presentation." },
    { title: "Compound Indexing", desc: "Optimizing database B-tree indexes for multi-field queries to ensure sub-100ms response." },
    { title: "HMAC-SHA256 Signatures", desc: "Cryptographic payment verification eliminating man-in-the-middle payment fraud." },
    { title: "Debounced State Sync", desc: "Throttling high-frequency client events to balance real-time sync with database write capacity." },
    { title: "Zero-CLS Hydration", desc: "Pre-allocated skeleton bounds preventing layout jumping during client-side asset loading." }
  ]
};
