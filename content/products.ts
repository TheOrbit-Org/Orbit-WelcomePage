export interface ProductHowItWorksStep {
  step: string;
  label: string;
  detail: string;
}

export interface ProductEntry {
  slug: string;
  name: string;
  status: "Live" | "In development";
  flagship?: boolean;
  oneLiner: string;
  description: string;
  honestNote: string;
  howItWorks: ProductHowItWorksStep[];
  capabilities: string[];
  url: string | null;
  repoUrl?: string;
}

export const PRODUCTS: ProductEntry[] = [
  {
    slug: "orbit-finds",
    name: "Orbit Finds",
    status: "Live",
    flagship: true,
    oneLiner:
      "Our main live project — an open-source repository search engine built around plain-language intent, honest licensing, and zero heavy ML overhead.",
    description:
      "An ultra-lightweight, open-source software discovery platform for finding verified open-source tools, local AI runtimes, self-hosted apps, public APIs, and genuinely free developer services—searchable by plain-language intent instead of popularity alone.",
    honestNote:
      "Open source under GNU AGPL-3.0. Built 100% in pure TypeScript (Node.js) to stay serverless-friendly with zero Python, PyTorch, ONNX, or GPU runtime overhead.",
    howItWorks: [
      {
        step: "01",
        label: "Normalize & Parse",
        detail:
          "Fix typos and slang, then parse plain-language intent (alternatives, free, self-hosted, and domain categories).",
      },
      {
        step: "02",
        label: "BM25 + Micro-Model",
        detail:
          "Score with field-weighted BM25 and orbit-discovery-slm-v1 (~483 KB JSON weights, ~0.15 ms avg inference).",
      },
      {
        step: "03",
        label: "Fuse & Verify",
        detail:
          "Rank via Reciprocal Rank Fusion (RRF) and surface OSI license verification or 'Verify before download' flags.",
      },
    ],
    capabilities: [
      "Pure TypeScript hybrid search engine (204-query eval: hit@1 83.8%, hit@5 98.5%, MRR 0.906)",
      "Transparent verification distinguishing OSI-approved open source, open core, and free services",
      "Automated daily repository ingestion & GitHub Trending sync at 03:00 UTC (475+ cataloged tools)",
      "User workspace with Collections, Ideas, Submissions, and React Flow Architecture Diagram Studio",
    ],
    url: "https://orbitfinds.theorbit.in",
    repoUrl: "https://github.com/TheOrbit-Org/Orbitfinds",
  },
  {
    slug: "rushes",
    name: "Rushes",
    status: "Live",
    oneLiner:
      "A full-stack movie social platform for cinematic discovery, Takes, watchlists, and real-time watch parties.",
    description:
      "Rushes is a full-stack Next.js movie social platform powered by TMDB metadata, combining film & series discovery, autoplaying HD trailers, social feeds (\"Takes\"), real-time chat, watchlists, and a custom recommendation engine.",
    honestNote:
      "Open source under MIT License. Rushes is a discovery tool powered by TMDB metadata — no video content is hosted or streamed.",
    howItWorks: [
      {
        step: "01",
        label: "Discover & Preview",
        detail:
          "Browse trending films & series cached via Upstash Redis and watch HD trailers in a floating modal.",
      },
      {
        step: "02",
        label: "Share Takes & Chat",
        detail:
          "Post reviews (\"Takes\"), follow cinephiles, and sync live chats or watch parties over Supabase WebSockets.",
      },
      {
        step: "03",
        label: "Tailored & Routed",
        detail:
          "Get recommendations from a custom decision engine and jump straight to official OTT streaming platforms.",
      },
    ],
    capabilities: [
      "Social Feeds (\"Takes\"): post reviews, follow users, like posts, and report abuse",
      "Real-time peer-to-peer chat, live notifications, and watch party sync via Supabase WebSockets",
      "Custom recommendation decision engine driven by watch history and onboarding preferences",
      "Upstash Redis caching in front of a secure Next.js TMDB BFF proxy + global YouTube trailer modal",
      "JWT & NextAuth authentication with 2-step OTP verification, plus a decoupled moderation console",
    ],
    url: "https://rushes.theorbit.in",
    repoUrl: "https://github.com/core-ctrl/Rushes",
  },
  {
    slug: "observability",
    name: "Observability",
    status: "In development",
    oneLiner:
      "Web interface unifying application telemetry, host infrastructure, Guardian root-cause assistance, and Orbit SDKs.",
    description:
      "Orbit Observability is a Next.js web interface for the Orbit observability project — connecting to the Java core API for account, project, telemetry, and infrastructure routes, proxying Guardian assistance, and streaming realtime events via Socket.IO.",
    honestNote:
      "In development — Frontend web interface published first. Some account/billing/quota features are not yet backed by API data, and the browser IDE is paused while workspace and terminal services are unfinished.",
    howItWorks: [
      {
        step: "01",
        label: "BFF & Auth",
        detail:
          "Proxies API requests through Next.js with HttpOnly session & CSRF cookies, supporting local mode or Orbit Central Auth SSO.",
      },
      {
        step: "02",
        label: "Stream & Inspect",
        detail:
          "Connects to the Java core API, Orbit SDK telemetry clients, Recharts views, and Socket.IO realtime streams.",
      },
      {
        step: "03",
        label: "Guardian Proxy",
        detail:
          "Java core proxies Guardian requests so teams can examine error context alongside infrastructure signals.",
      },
    ],
    capabilities: [
      "Next.js 15 & React 18 frontend with Zustand state, Recharts metric views, and Socket.IO realtime client",
      "Same-origin BFF proxy with HttpOnly session & CSRF cookies plus Orbit Central Auth OIDC integration",
      "Connects to the Java core API for project, telemetry, and infrastructure routes + Orbit SDK clients",
      "Guardian root-cause assistance proxied via core API (browser IDE currently paused while terminal services finish)",
    ],
    url: null,
    repoUrl: "https://github.com/TheOrbit-Org/THE-ORBIT-Observability-",
  },
  {
    slug: "cloud",
    name: "Cloud",
    status: "In development",
    oneLiner:
      "Turn any device—from a personal laptop or phone to a dedicated production server—into your own self-hostable PaaS.",
    description:
      "Orbit Cloud is a self-hostable Platform-as-a-Service (PaaS) built to scale from personal devices (Windows, macOS, Linux, Android, iOS) to bare-metal servers, VPS, and homelab racks without manual reverse-proxy setup or router port forwarding.",
    honestNote:
      "In development (Apache-2.0) — Frontend Control Plane published first; the backend orchestration engine, local runtime daemon, and cross-platform installers are under active development.",
    howItWorks: [
      {
        step: "01",
        label: "Deploy Workload",
        detail:
          "Deploy containerized workloads from public GitHub repos or browser-packaged local folders / .zip archives (fflate).",
      },
      {
        step: "02",
        label: "Verify & Stream",
        detail:
          "Track container lifecycle (BUILDING → STARTING → RUNNING), health checks, plain-text SSE logs, and encrypted env vars.",
      },
      {
        step: "03",
        label: "Attach Tunnel",
        detail:
          "Expose services on custom domains via Cloudflare Tunnel (DNS → Tunnel → HTTPS probe) while keeping the control plane private.",
      },
    ],
    capabilities: [
      "Next.js 16 + React 19 Frontend Control Plane with HttpOnly SameSite=Strict session cookies, CSRF validation, and strict CSP",
      "Cloudflare & Tunnel Management: write-only API token verification, tunnel creation, and plain-text cloudflared logs",
      "Workload Deploy & Live Inspection from GitHub or fflate .zip packaging with SSE logs and write-only encrypted env vars",
      "Custom Domain Attach with end-to-end DNS, tunnel, and HTTPS probe timeline (PENDING → DNS_OK → TUNNEL_CONNECTED → LIVE)",
    ],
    url: null,
    repoUrl: "https://github.com/TheOrbit-Org/OrbitCloud",
  },
];
