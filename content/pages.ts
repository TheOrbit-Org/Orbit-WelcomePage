export const BLOG_THEMES = [
  {
    index: "01",
    title: "Software you can run",
    description:
      "Notes on building ultra-lightweight tools that stay fast on standard servers without heavy ML runtimes.",
  },
  {
    index: "02",
    title: "Human control by design",
    description:
      "How transparent licensing, honest flags, and clear architecture shape the products we make.",
  },
  {
    index: "03",
    title: "Building in the open",
    description:
      "Engineering write-ups, benchmarks, and progress from a small team making independent software.",
  },
] as const;

export const GHOST_CHANGELOG_ENTRIES = [
  {
    tag: "LAUNCH",
    product: "Orbit Finds",
    summary:
      "Orbit Finds is live at orbitfinds.theorbit.in — an AGPL-3.0 open-source repository search engine powered by pure TypeScript hybrid intent search.",
  },
  {
    tag: "FORMAT PREVIEW",
    product: "TheOrbit",
    summary:
      "Future product updates, feature releases, improvements, and fixes will continue to appear here as they ship.",
  },
] as const;
