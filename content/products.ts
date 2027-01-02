export interface ProductHowItWorksStep {
  step: string;
  label: string;
  detail: string;
}

export interface ProductEntry {
  slug: string;
  name: string;
  status: "Live" | "Upcoming";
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
      "An open-source repository search engine for discovering tools, self-hosted apps, and local AI runtimes using plain everyday language.",
    description:
      "Orbit Finds helps developers and builders find reliable open-source repositories, public APIs, and self-hosted alternatives by describing what they want to solve — with clear license checks and fast results.",
    honestNote:
      "Live now and open source under GNU AGPL-3.0. Built in pure TypeScript on Node.js with zero heavy GPU overhead.",
    howItWorks: [
      {
        step: "01",
        label: "Understand Intent",
        detail:
          "Normalizes typos and turns plain-language questions into clean search signals for open-source alternatives.",
      },
      {
        step: "02",
        label: "Fast Hybrid Scoring",
        detail:
          "Combines field-weighted BM25 search with a compact ~483 KB discovery model (~0.15 ms inference).",
      },
      {
        step: "03",
        label: "Clear Verification",
        detail:
          "Ranks results with Reciprocal Rank Fusion and highlights verified open-source licenses clearly.",
      },
    ],
    capabilities: [
      "Pure TypeScript hybrid search engine (204-query eval: 83.8% hit@1, 98.5% hit@5, 0.906 MRR)",
      "Clear license labels distinguishing OSI-approved open source and community projects",
      "Daily repository sync and curated collections across self-hosted tools and developer utilities",
      "Built-in Collections, Ideas, and Architecture Diagram workspace",
    ],
    url: "https://orbitfinds.theorbit.in",
    repoUrl: "https://github.com/TheOrbit-Org/Orbitfinds",
  },
  {
    slug: "rushes",
    name: "Rushes",
    status: "Live",
    oneLiner:
      "A film discovery and social network for cinephiles — with instant TMDB search, watchlists, community Takes, and real-time watch parties.",
    description:
      "Rushes lets movie fans search films, watch global trailers, organize watchlists, share reviews (Takes), and sync live watch parties in real time.",
    honestNote:
      "Live now and open source under the MIT License. Uses TMDB discovery metadata without hosting or streaming copyrighted video.",
    howItWorks: [
      {
        step: "01",
        label: "Discover & Cache",
        detail:
          "Next.js BFF API routes keep external keys private while caching hot TMDB endpoints in Upstash Redis.",
      },
      {
        step: "02",
        label: "Social Takes & Watchlists",
        detail:
          "Save favorites and post reviews backed by MongoDB and hybrid local guest state.",
      },
      {
        step: "03",
        label: "Real-Time Watch Parties",
        detail:
          "WebSockets handle live party sync, notifications, and chat independently of core API routes.",
      },
    ],
    capabilities: [
      "Instant film lookup, autoplaying trailers, and tailored movie recommendations",
      "Social Takes feed, follow graphs, watchlists, and OTT referral routing",
      "Live Watch Party synchronization over WebSockets",
      "Decoupled admin moderation console and automated MongoDB snapshots",
    ],
    url: "https://rushes.theorbit.in",
    repoUrl: "https://github.com/core-ctrl/Rushes",
  },
  {
    slug: "cloud",
    name: "OrbitDeck",
    status: "Upcoming",
    oneLiner:
      "Upcoming open-source PaaS and edge security platform for deploying apps, databases, Edge Firewall, Bot Protection, CDN caching, and lightweight 0.5B AI diagnostics on your own hardware.",
    description:
      "OrbitDeck brings app deployment, managed databases, custom domains, Cloudflare Tunnels, Edge Firewall & Bot Protection, separated CDN caching, and lightweight 0.5B Guardian AI operations into one open-source control plane.",
    honestNote:
      "Upcoming release — built in the open so you can run workloads, bot defense, and AI ops on your own laptop, VPS, or server.",
    howItWorks: [
      {
        step: "01",
        label: "Deploy Apps & Databases",
        detail:
          "Launch workloads from GitHub or project archives with live logs, isolated containers, and encrypted database credentials.",
      },
      {
        step: "02",
        label: "Edge Firewall, Bot Protection & CDN",
        detail:
          "Stop floods and abusive bots with L7 rules, challenges, rate limits, and clean CDN caching and redirects.",
      },
      {
        step: "03",
        label: "Plan-First Guardian AI & Rollback",
        detail:
          "A compact 0.5B model inspects host context and proposes step-by-step plans you approve before any change runs.",
      },
    ],
    capabilities: [
      "Self-hosted PaaS control plane for containers, Git deploys, databases, and mobile companion access",
      "Edge Firewall & Bot Protection: OWASP L7 inspection, IP/CIDR/country rules, and Attack Mode challenges",
      "Separate CDN view with static caching, redirects (301/302), cache purge, and traffic breakdown",
      "Lightweight 0.5B AI diagnostics with Plan-First approvals, RBAC enforcement, and instant rollback",
    ],
    url: "https://orbitdeck.theorbit.in",
    repoUrl: "https://github.com/TheOrbit-Org/OrbitCloud",
  },
];
