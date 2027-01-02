export const BLOG_THEMES = [
  {
    index: "01",
    title: "Software you can run",
    description:
      "Notes on building fast, practical open-source tools that run cleanly on everyday hardware.",
  },
  {
    index: "02",
    title: "Human control by design",
    description:
      "How clear permissions, honest logs, and approval-first tooling keep people in charge.",
  },
  {
    index: "03",
    title: "Built for real work",
    description:
      "Architecture notes, product updates, and stories as we grow Rushes, Orbit Finds, and OrbitDeck.",
  },
] as const;

export const GHOST_CHANGELOG_ENTRIES = [
  {
    tag: "LIVE",
    product: "Orbit Finds",
    summary:
      "Orbit Finds is live at orbitfinds.theorbit.in — an AGPL-3.0 open-source repository search engine powered by pure TypeScript hybrid intent search.",
  },
  {
    tag: "LIVE",
    product: "Rushes",
    summary:
      "Rushes is live at rushes.theorbit.in — an open-source film discovery platform with watchlists, Takes social feeds, and real-time Watch Parties.",
  },
  {
    tag: "UPCOMING",
    product: "OrbitDeck",
    summary:
      "Preparing OrbitDeck (orbitdeck.theorbit.in): open-source self-hosted PaaS with Edge Firewall, Bot Protection, separated CDN routing, and 0.5B Guardian AI ops.",
  },
] as const;
