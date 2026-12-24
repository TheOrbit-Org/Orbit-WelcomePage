export interface ProductHowItWorksStep {
  step: string;
  label: string;
  detail: string;
}

export interface ProductEntry {
  slug: string;
  name: string;
  status: "Live" | "In development";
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
    slug: "orbit-finds",
    name: "Orbit Finds",
    status: "Live",
    oneLiner:
      "An open-source repository search engine built around plain-language intent, honest licensing, and zero heavy ML overhead.",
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
    slug: "observability",
    name: "Observability",
    status: "In development",
    oneLiner: "See application errors alongside the signals that explain them.",
    description: "Understand application errors with host context, then review a possible fix.",
    honestNote: "In development. Sample interface content is illustrative.",
    howItWorks: [
      { step: "01", label: "Connect", detail: "Add application and host signals." },
      { step: "02", label: "Inspect", detail: "Review errors alongside related telemetry." },
      { step: "03", label: "Decide", detail: "Review suggested fixes before taking action." },
    ],
    capabilities: ["Application errors", "Host telemetry", "Human-reviewed suggestions"],
    url: null,
  },
  {
    slug: "cloud",
    name: "Cloud",
    status: "In development",
    oneLiner: "Build and deploy web software on infrastructure you control.",
    description: "A local-first development and deployment workflow designed to run on infrastructure you choose.",
    honestNote: "In development. Sample deployment is illustrative only.",
    howItWorks: [
      { step: "01", label: "Build", detail: "Start with your application and a blank file." },
      { step: "02", label: "Run", detail: "Develop locally with a clear view of the environment." },
      { step: "03", label: "Ship", detail: "Deploy to infrastructure you choose to operate." },
    ],
    capabilities: ["Local development", "Container workflows", "Choose where to deploy"],
    url: null,
  },
];
