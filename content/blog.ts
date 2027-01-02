export interface BlogStackRow {
  layer: string;
  technology: string;
}

export interface BlogDocLink {
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  publishedLabel: string;
  readingTime: string;
  excerpt: string;
  liveUrl?: string;
  repoUrl?: string;
  license?: string;
  highlights: { label: string; value: string }[];
  stack: BlogStackRow[];
  docs: BlogDocLink[];
  securityPoints: string[];
  sections: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    steps?: { title: string; detail: string }[];
    callout?: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "introducing-orbit-finds",
    title:
      "Introducing Orbit Finds: A Repo Search Engine Built for What You Actually Need",
    metaDescription:
      "Meet Orbit Finds — a fast, open-source repository search engine that helps you find verified tools, local AI runtimes, APIs, and alternatives by plain-language intent.",
    category: "Engineering / Open Source / Launch",
    publishedLabel: "24 December 2026",
    readingTime: "5 min read",
    excerpt:
      "Why GitHub stars aren't enough — and how we built an ultra-lightweight, 100% pure TypeScript repository search engine designed to be server-friendly with zero Python, PyTorch, or GPU overhead.",
    liveUrl: "https://orbitfinds.theorbit.in",
    repoUrl: "https://github.com/TheOrbit-Org/Orbitfinds",
    license: "GNU AGPL-3.0",
    highlights: [
      { label: "Engine", value: "100% Pure TypeScript (Node.js)" },
      { label: "Micro-Model", value: "orbit-discovery-slm-v1 (~483 KB)" },
      { label: "Avg Inference", value: "~0.15 ms (Zero GPU / Python)" },
      { label: "204-Query Eval", value: "98.5% hit@5 · 83.8% hit@1 · 0.906 MRR" },
    ],
    stack: [
      {
        layer: "Frontend",
        technology:
          "Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS, @xyflow/react, Framer Motion",
      },
      {
        layer: "Backend",
        technology: "Node.js 22, Fastify 5, TypeScript, Zod, jose (RS256 JWKS)",
      },
      {
        layer: "Database",
        technology: "MongoDB Atlas (official Node.js driver)",
      },
      {
        layer: "Search & ML",
        technology:
          "orbit-discovery-slm-v1 (~483 KB JSON weights, ~0.15 ms inference) + field-weighted BM25 + fuzzy edit-distance normalization + Reciprocal Rank Fusion (RRF)",
      },
      {
        layer: "Auth",
        technology:
          "External OIDC / OAuth 2.0 Identity Provider (PKCE S256, jose JWKS)",
      },
      {
        layer: "Automation",
        technology:
          "GitHub Actions (03:00 UTC daily crawl + GitHub Trending sync)",
      },
    ],
    docs: [
      {
        label: "Architecture",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/ARCHITECTURE.md",
      },
      {
        label: "API Documentation",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/API_DOCUMENTATION.md",
      },
      {
        label: "Database Schema",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/DATABASE_SCHEMA.md",
      },
      {
        label: "Search Engine",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/SEARCH_ENGINE.md",
      },
      {
        label: "Discovery Pipeline",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/DISCOVERY_PIPELINE.md",
      },
      {
        label: "Intelligence Engine",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/INTELLIGENCE_ENGINE.md",
      },
      {
        label: "Authentication Integration",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/AUTH_INTEGRATION.md",
      },
      {
        label: "Security",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/SECURITY.md",
      },
      {
        label: "Deployment",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/DEPLOYMENT.md",
      },
      {
        label: "User Guide",
        href: "https://github.com/TheOrbit-Org/Orbitfinds/blob/main/docs/USER_GUIDE.md",
      },
    ],
    securityPoints: [
      "Sole Identity Provider: No duplicate password storage or second auth system; all tokens are RS256-verified against the IdP's remote JWKS endpoint with issuer, audience, and clockTolerance checks.",
      "Strict Authorization: Every user-owned route (saved, collections, diagrams, ideas, submissions) enforces server-side ownership checks (userId === auth.sub); admin routes enforce server-side RBAC.",
      "Zero Untrusted Execution: Never executes discovered repository code and never renders arbitrary external HTML.",
      "SSRF & Rate Limiting: External URL fetches enforce SSRF validation; search, suggestions, click feedback, and auth endpoints enforce rate limits.",
      "HTTP Hardening: poweredByHeader: false, X-Content-Type-Options: nosniff, X-Frame-Options: DENY, Referrer-Policy, Permissions-Policy, and Strict-Transport-Security.",
      "Zero Secret/Token Logging: OTPs, verification tokens, reset tokens, and SMTP credentials are never echoed in responses or logged.",
    ],
    sections: [
      {
        id: "why-orbit-finds",
        heading: "Why GitHub Stars Aren't Enough",
        paragraphs: [
          "Finding great open-source software shouldn't feel like digging through a popularity contest. Most directories sort everything by GitHub stars—meaning established giants dominate the front page while genuinely useful, lightweight, or newly built tools stay invisible.",
          "That's why we built Orbit Finds (orbitfinds.theorbit.in) — an open-source repository search engine designed around plain-language intent, honest licensing, and daily discovery.",
        ],
      },
      {
        id: "search-by-intent",
        heading: "Search Like a Human, Not a Keyword Database",
        paragraphs: [
          "People rarely know the exact name of the tool they're looking for. They search for a need:",
          "Instead of relying on heavy GPU models or paid third-party AI APIs at runtime, we built an ultra-lightweight hybrid search engine 100% in pure TypeScript (Node.js) specifically to be Vercel-friendly and server-friendly with zero Python, PyTorch, ONNX, or GPU runtime overhead:",
        ],
        bullets: [
          '"alternative for google photos"',
          '"something to store my files self-hosted"',
          '"free crm to track customers"',
          '"alteneate for gta 6" (even with typos)',
        ],
        steps: [
          {
            title: "01. Normalization & Typo Recovery",
            detail:
              "Fixes everyday misspellings and slang using fuzzy edit-distance normalization before searching.",
          },
          {
            title: "02. Rule-Based Intent Parsing",
            detail:
              "Detects phrases like alternative to, free, open source, self-hosted, and category intent (Gaming, AI, Security, Design, APIs, Databases).",
          },
          {
            title: "03. Field-Weighted BM25 + Custom Micro-Model",
            detail:
              "Pairs lexical matching with orbit-discovery-slm-v1, our lightweight TF-IDF micro-model (~483 KB JSON weights, ~0.15 ms average inference).",
          },
          {
            title: "04. Reciprocal Rank Fusion (RRF)",
            detail:
              "Merges lexical and intent signals so relevance always beats raw star counts.",
          },
        ],
        callout:
          "Held-out 204-query evaluation benchmark: hit@1 = 83.8% · hit@5 = 98.5% · MRR = 0.906 — running entirely on serverless Node.js infrastructure.",
      },
      {
        id: "honest-labels",
        heading: "Open Source Means Honest Labels",
        paragraphs: [
          "Not every public GitHub repository is truly open source. Orbit Finds distinguishes OSI-approved open source, open core, source-available, and genuinely free developer services based on what can actually be verified:",
        ],
        bullets: [
          "OSI-approved open-source tools are marked clearly once repository and website checks pass.",
          "Projects with non-standard licences, missing LICENSE files, newly created repositories, or incomplete metadata are transparently flagged (CAUTION / UNDER_REVIEW — Verify before download) rather than silently approved.",
          "Orbit Finds never executes discovered repository code and never renders untrusted external HTML.",
        ],
      },
      {
        id: "daily-discovery",
        heading: "Growing Automatically Every Day",
        paragraphs: [
          "Open source moves fast. An automated GitHub Actions pipeline runs daily ingestion (job:discover) and GitHub Trending sync (job:trending) at 03:00 UTC, runs weighted domain classification, and keeps 475+ tools, APIs, local AI runtimes, gaming utilities, and self-hosted apps searchable in one place.",
          'On the homepage, "Useful things, found." Daily Picks rotates 4 category-diverse projects daily using a deterministic UTC date seed, framed by a custom SVG Living Cityscape driven by real local time of day and live Open-Meteo weather (day/evening/night lighting, animated rain/snow, umbrella-carrying residents, and forward-driving street traffic).',
        ],
      },
      {
        id: "workspace-studio",
        heading: "Built for Users, Not Just Browsing",
        paragraphs: [
          "When you sign in via external OIDC / OAuth 2.0 (PKCE S256), Orbit Finds doubles as a lightweight workspace and engineering studio:",
        ],
        bullets: [
          "Save tools and organize them into Collections",
          "Track Ideas and submit new open-source projects",
          "Map self-hosted stacks in the lazy-loaded React Flow Architecture Diagram Studio (freehand-to-box drawing, double-click inline rename, and PNG / SVG / JSON export)",
          "Admin Console with server-side RBAC for reviewing submissions and managing projects, categories, sources, users, analytics, and audit logs",
          "SEO ready with dynamic paginated sitemap.xml, robots.txt, and JSON-LD structured data",
        ],
      },
      {
        id: "open-source-agpl",
        heading: "Open Source Under GNU AGPL-3.0",
        paragraphs: [
          "Orbit Finds itself is open source under the GNU Affero General Public License v3.0 (AGPL-3.0). If you modify and run Orbit Finds as a network service, you must make your modified source code available under AGPL-3.0. Note that the Orbit Finds / Orbit Discovery names, logos, and theorbit.in domain remain protected under TRADEMARKS.md.",
          "Hosted identity and internal infrastructure services are maintained separately; to self-host, configure your own MongoDB instance and OIDC-compatible identity provider using the repository .env.example templates.",
        ],
      },
    ],
  },
  {
    slug: "inside-rushes",
    title:
      "Inside Rushes: Building a Real-Time Movie Social Platform with Next.js",
    metaDescription:
      "How Rushes pairs a Next.js Backend-for-Frontend, Upstash Redis caching, MongoDB Takes feeds, Supabase WebSockets, and a custom recommendation engine into one cinephile platform.",
    category: "Engineering / Social / Architecture",
    publishedLabel: "24 December 2026",
    readingTime: "4 min read",
    excerpt:
      "Rushes grew beyond simple movie lookups into a full-stack social network for cinephiles — combining resilient TMDB caching, real-time WebSocket watch parties, automated BSON disaster recovery, and a decoupled moderation console.",
    liveUrl: "https://rushes.theorbit.in",
    repoUrl: "https://github.com/core-ctrl/Rushes",
    license: "MIT License",
    highlights: [
      { label: "Monolith", value: "Next.js BFF + Node.js APIs" },
      { label: "Realtime", value: "Supabase WebSockets (Chat & Parties)" },
      { label: "Caching", value: "Upstash Redis over TMDB API" },
      { label: "License", value: "Open Source (MIT)" },
    ],
    stack: [
      {
        layer: "Frontend & BFF",
        technology:
          "Next.js (Pages & App Router), React, Redux Toolkit, Framer Motion, Lenis smooth scrolling, Tailwind CSS",
      },
      {
        layer: "Database & Models",
        technology:
          "MongoDB + Mongoose schemas (User profiles & watchlists, Takes social posts, Notifications)",
      },
      {
        layer: "Caching & Rate Limit",
        technology:
          "Upstash Redis sitting in front of TMDB API calls for sub-millisecond response caching",
      },
      {
        layer: "Real-Time Layer",
        technology:
          "Supabase WebSockets handling peer-to-peer chat, live alerts, and Watch Party synchronization",
      },
      {
        layer: "Auth & Moderation",
        technology:
          "JWT + NextAuth hybrid auth with HTTP-only cookies, 2-step OTP verification, and decoupled rushes-admin console (Tremor)",
      },
      {
        layer: "Ops & Backups",
        technology:
          "Docker standalone mode + Nginx, plus automated node-cron BSON/GZ MongoDB backup & restore scripts",
      },
    ],
    docs: [
      {
        label: "PROJECT.md (Ecosystem Blueprint)",
        href: "https://github.com/core-ctrl/Rushes/blob/main/PROJECT.md",
      },
      {
        label: "BACKUP.md (Backup & Restore)",
        href: "https://github.com/core-ctrl/Rushes/blob/main/BACKUP.md",
      },
      {
        label: "ADMIN.md (Admin Portal)",
        href: "https://github.com/core-ctrl/Rushes/blob/main/ADMIN.md",
      },
      {
        label: "MIT License",
        href: "https://github.com/core-ctrl/Rushes/blob/main/LICENSE",
      },
    ],
    securityPoints: [
      "Backend-for-Frontend (BFF): Next.js API routes act as a secure proxy, keeping TMDB API keys off the client and formatting payloads server-side.",
      "Hybrid Auth & OTP: Email/password authentication with HTTP-only cookies, Zod schema validation, bcrypt hashing, and 2-step OTP verification for password updates.",
      "Decoupled Admin Console: rushes-admin runs as an isolated administration interface with separate JWT-based admin authorization.",
      "Community Moderation: Built-in reporting workflows for Takes/Posts reviewed from the Admin Panel.",
      "TMDB Discovery Disclaimer: Rushes uses the TMDB API (not endorsed or certified by TMDB) as a discovery tool only — no video content is hosted or streamed.",
    ],
    sections: [
      {
        id: "beyond-lookup",
        heading: "Beyond Simple Movie Lookups",
        paragraphs: [
          "Rushes (rushes.theorbit.in) started as a fast way to look up films and watch trailers, and evolved into a full-stack social network for cinephiles. Instead of splitting frontend, proxy APIs, and social feeds across fragmented services upfront, Rushes is structured as a clean Next.js monolith ready for modular extraction.",
        ],
        bullets: [
          "Social Feeds (\"Takes\"): publish reviews and hot takes, follow users, and like posts backed by MongoDB.",
          "Global Trailers & OTT Routing: autoplaying YouTube trailers in a floating modal plus partner-ready OTT referral routing.",
          "Smart Recommendations: custom decision engine tailoring suggestions from watch history and onboarding preferences.",
        ],
      },
      {
        id: "hybrid-architecture",
        heading: "BFF Caching, Hybrid State & Real-Time Layer",
        paragraphs: [
          "To stay responsive even under TMDB rate limits or live watch parties, Rushes separates state and real-time messaging across dedicated layers:",
        ],
        steps: [
          {
            title: "01. Secure TMDB BFF + Upstash Redis",
            detail:
              "Next.js API routes hide TMDB API keys, normalize responses server-side, and cache hot endpoints in Upstash Redis.",
          },
          {
            title: "02. Hybrid Redux + MongoDB State",
            detail:
              "Redux Toolkit manages transient UI and guest localStorage state, while MongoDB persists authenticated user profiles, watchlists, and Takes.",
          },
          {
            title: "03. Independent Supabase WebSockets",
            detail:
              "Peer-to-peer chat, live notifications, and Watch Party synchronization run over Supabase WebSockets independent of Node.js API routes.",
          },
          {
            title: "04. Automated BSON Disaster Recovery",
            detail:
              "Built-in node-cron schedulers, mongodump BSON/GZ backup services, and restore utilities protect database snapshots daily.",
          },
        ],
      },
      {
        id: "admin-and-ops",
        heading: "Decoupled Admin Portal & Open Source (MIT)",
        paragraphs: [
          "Community moderation and platform health live in a decoupled Next.js App Router administration console (rushes-admin) built with Tremor data visualizations and isolated JWT admin auth — enabling global user management, report review, and engagement monitoring.",
          "Rushes is open-source software licensed under the MIT License at github.com/core-ctrl/Rushes. All movie data, images, and metadata belong to their respective rights holders via TMDB.",
        ],
      },
    ],
  },
  {
    slug: "orbitdeck-edge-security-and-ai",
    title:
      "Inside OrbitDeck & Guardian AI: Open-Source PaaS with Edge Firewall, Bot Protection, and CDN",
    metaDescription:
      "How OrbitDeck combines simple app and database deployments with a built-in Edge Firewall, Bot Protection, CDN caching, and the lightweight 0.5B Orbit Guardian AI engine.",
    category: "Infrastructure / Security / AI",
    publishedLabel: "02 January 2027",
    readingTime: "4 min read",
    excerpt:
      "OrbitDeck brings app hosting, managed databases, edge CDN, bot protection, and lightweight local AI operations together into one open-source platform you run on your own hardware.",
    liveUrl: "https://orbitdeck.theorbit.in",
    repoUrl: "https://github.com/core-ctrl",
    license: "Open Source",
    highlights: [
      { label: "Platform", value: "OrbitDeck (orbitdeck.theorbit.in)" },
      { label: "Edge Layer", value: "Firewall, Bot Protection & CDN" },
      { label: "AI Runtime", value: "Orbit Guardian 0.5B QLoRA" },
      { label: "Model", value: "100% Open Source" },
    ],
    stack: [
      {
        layer: "Deployment Control Plane",
        technology:
          "Push apps, APIs, and managed databases from Git or containers onto your own laptop, VPS, or bare-metal server.",
      },
      {
        layer: "Edge Firewall & Bot Protection",
        technology:
          "Real-time rate limiting, challenge checks, IP/ASN rules, and automated bot defense in front of every hosted route.",
      },
      {
        layer: "Built-In CDN & Routing",
        technology:
          "Edge caching headers, HTTPS termination, clean reverse proxy rules, and Cloudflare Tunnel support out of the box.",
      },
      {
        layer: "Orbit Guardian (0.5B SLM)",
        technology:
          "A lightweight cybersecurity-trained small language model tuned for crash insight, firewall planning, and safe rollback.",
      },
    ],
    docs: [
      {
        label: "Open OrbitDeck Live",
        href: "https://orbitdeck.theorbit.in",
      },
      {
        label: "TheOrbit GitHub",
        href: "https://github.com/core-ctrl",
      },
    ],
    securityPoints: [
      "Plan-First AI Operations: Orbit Guardian inspects live state and prepares a clear step-by-step plan before any firewall or network change is approved.",
      "Always-On Bot Defense: Bad bots and abusive bursts are filtered at the edge before they reach your application processes.",
      "Zero Heavyweight Tax: The 0.5B model loads lazily and stays quiet when idle so your apps keep the server's CPU and memory.",
      "Complete Ownership: Open-source software with no vendor lock-in — your servers, your keys, and your logs stay with you.",
    ],
    sections: [
      {
        id: "one-platform",
        heading: "Infrastructure That Protects Itself",
        paragraphs: [
          "Running your own server usually means stitching together separate tools for hosting, reverse proxies, firewalls, bot defense, and monitoring. OrbitDeck combines those layers cleanly inside a single open-source control plane at orbitdeck.theorbit.in.",
        ],
        bullets: [
          "App & Database Hosting: deploy containers and storage without wrestling raw server scripts.",
          "Bot Protection & Firewall: block bad traffic, rate-limit floods, and enforce edge rules in one view.",
          "CDN & Clean Domains: speed up static assets and keep custom domains over HTTPS without complex proxy files.",
        ],
      },
      {
        id: "guardian-gravity",
        heading: "Plan-First Firewall Gravity (0.5B AI)",
        paragraphs: [
          "Instead of bolting on a heavy cloud chatbot, Orbit Guardian adapts a compact 0.5B cybersecurity model with DevOps, networking, and Caddy/firewall awareness:",
        ],
        steps: [
          {
            title: "01. Inspect Live Infrastructure",
            detail:
              "Reads real container health, open ports, tunnel status, and traffic anomalies directly from your host.",
          },
          {
            title: "02. Build a Transparent Plan",
            detail:
              "Presents exact proposed changes, affected routes, and rollback steps so an operator approves before execution.",
          },
          {
            title: "03. Execute Safely & Verify",
            detail:
              "Applies only allowlisted actions through the backend and confirms services remain reachable afterward.",
          },
          {
            title: "04. Instant Rollback Protection",
            detail:
              "Keeps the prior known-good configuration ready if any network check fails verification.",
          },
        ],
      },
      {
        id: "open-by-default",
        heading: "Open Source First, Always",
        paragraphs: [
          "OrbitDeck, Orbit Guardian, and Orbit Finds are released openly under TheOrbit so developers and teams can inspect the code, run it on any hardware, and rely on it without artificial gates.",
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
