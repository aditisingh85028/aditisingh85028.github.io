export const skillsData = {
  categories: [
    { id: "all", label: "All Disciplines" },
    { id: "languages", label: "Languages" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend & APIs" },
    { id: "database", label: "Database & Architecture" },
    { id: "security-tools", label: "Security & Tools" },
    { id: "exploring", label: "Currently Exploring" }
  ],
  domainGroups: [
    {
      id: "languages",
      title: "Core Languages",
      icon: "Code",
      skills: [
        { name: "JavaScript (ES6+)", desc: "Async/Await, Closures, Event Loop, Web APIs", icon: "Code" },
        { name: "Java", desc: "OOP, Collections Framework, Core DSA", icon: "Coffee" },
        { name: "C", desc: "Pointers, Memory Allocation, Low-Level Structures", icon: "Cpu" },
        { name: "HTML5", desc: "Semantic Markup, Accessibility (ARIA), SEO", icon: "Globe" },
        { name: "CSS3", desc: "Flexbox, CSS Grid, Glassmorphism, Animations", icon: "Palette" }
      ]
    },
    {
      id: "frontend",
      title: "Frontend Engineering",
      icon: "Layers",
      skills: [
        { name: "React.js", desc: "Custom Hooks, Context API, Virtual DOM, Render Optimization", icon: "Layers" },
        { name: "Tailwind CSS", desc: "Utility-First Design, Custom Themes, Responsive Breakpoints", icon: "Feather" },
        { name: "Responsive Web Design", desc: "Mobile-First Thinking, Zero-CLS Fluid Layouts", icon: "Smartphone" },
        { name: "Vite", desc: "Fast HMR, Rollup Chunk Splitting, Production Build Pipeline", icon: "Zap" },
        { name: "State Management", desc: "Context API, Reducers, Optimistic UI Updates", icon: "Repeat" }
      ]
    },
    {
      id: "backend",
      title: "Backend & API Architecture",
      icon: "Server",
      skills: [
        { name: "Node.js", desc: "Event-Driven Runtime, Streams, Modular Architecture", icon: "Server" },
        { name: "Express.js", desc: "Middleware Pipeline, Route Modularization, Error Handling", icon: "Network" },
        { name: "RESTful API Design", desc: "Stateless Resource Endpoints, Precision HTTP Statuses", icon: "Send" },
        { name: "MVC Architecture", desc: "Decoupled Models, Controllers, and Service Layers", icon: "Boxes" },
        { name: "Rate Limiting", desc: "IP Throttling, express-rate-limit Brute Force Protection", icon: "ShieldAlert" },
        { name: "Compression", desc: "Gzip/Brotli Payload Compression for Low Latency", icon: "Minimize2" }
      ]
    },
    {
      id: "database",
      title: "Database & Data Modeling",
      icon: "Database",
      skills: [
        { name: "MongoDB", desc: "Document Modeling, Atlas Cloud, Aggregation Framework", icon: "Database" },
        { name: "Mongoose", desc: "Schema Modeling, Hooks, Validation, Population Virtuals", icon: "Binary" },
        { name: "Compound Indexing", desc: "Multi-Field B-Tree Indices for Sub-100ms Queries", icon: "Filter" },
        { name: "Aggregation Pipelines", desc: "$match, $group, $project, $lookup for Live Analytics", icon: "TrendingUp" },
        { name: "Relational Modeling", desc: "Embedded vs Referenced Sub-documents, Atomic Transactions", icon: "GitFork" }
      ]
    },
    {
      id: "security-tools",
      title: "Security & Developer Tooling",
      icon: "ShieldCheck",
      skills: [
        { name: "JWT Authentication", desc: "Cryptographically Signed Tokens, HTTP-Only Cookies", icon: "Key" },
        { name: "Role-Based Access (RBAC)", desc: "Granular User/Admin Authorization Guards", icon: "Lock" },
        { name: "bcryptjs", desc: "Salt Rounds & One-Way Password Hashing", icon: "ShieldCheck" },
        { name: "Helmet", desc: "Security Headers, CSP, XSS & Clickjacking Mitigation", icon: "Shield" },
        { name: "Git & GitHub", desc: "Version Control, Pull Requests, Branch Workflows", icon: "GitBranch" },
        { name: "Postman", desc: "API Endpoint Testing, Environment Variables, Automated Assertions", icon: "CheckCircle" },
        { name: "VS Code", desc: "Debugging, ESLint, Prettier, Rapid Prototyping", icon: "Terminal" }
      ]
    },
    {
      id: "exploring",
      title: "Currently Exploring",
      icon: "Sparkles",
      skills: [
        { name: "PostgreSQL", desc: "Relational Schemas, ACID Compliance, Foreign Keys, SQL", icon: "Database" },
        { name: "Agentic AI", desc: "Autonomous AI Agent Workflows, Tool Calling, Multi-Step Reasoning", icon: "Bot" },
        { name: "AI Automation", desc: "Generative APIs, Contextual RAG Workflows, Automated Pipelines", icon: "Sparkles" }
      ]
    }
  ],
  engineeringPrinciples: [
    { title: "MVC Architecture", desc: "Clean separation of presentation, business logic, and database entities." },
    { title: "Compound Indexing", desc: "Multi-field database indexing ensuring sub-100ms query latency." },
    { title: "HMAC-SHA256 Verification", desc: "Cryptographic signature validation preventing payment tampering." },
    { title: "Debounced State Sync", desc: "Throttled playback & cart state updates protecting database capacity." },
    { title: "Zero-CLS Layouts", desc: "Skeleton placeholders and reserved dimensions preventing layout shift." }
  ]
};
