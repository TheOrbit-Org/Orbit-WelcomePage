export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  scrollId?: string;
}

export const CREATOR_META = {
  name: "Parupalli Sai Harshitha",
  alternateName: "Sai Harshitha",
  role: "Founder",
  siteUrl: "https://parupallisaiharshitha.in",
  siteLabel: "parupallisaiharshitha.in",
  githubUrl: "https://github.com/core-ctrl",
  githubHandle: "core-ctrl",
  linkedinUrl: "https://www.linkedin.com/in/parupalli-saiharshitha-51087b325",
} as const;

export const SITE_META = {
  brandName: "TheOrbit",
  domain: "theorbit.in",
  email: "admin@theorbit.in",
  githubOrgUrl: "https://github.com/TheOrbit-Org",
  principle: "Your tools, your machine, a human in control.",
  heroEyebrow: "THEORBIT — OPEN SOFTWARE & CUSTOM BUILDS",
  heroLead:
    "TheOrbit builds open-source software — led by Orbit Finds and Rushes today, with OrbitDeck (self-hosted PaaS, Firewall & Bot Protection, CDN, and lightweight AI ops) upcoming — alongside tailored builds shaped around what you need.",
  tagline:
    "Open-source platforms and tailored software builds kept simple and under your control.",
  visionEnquiryLine:
    "Planning a custom web app, platform, or self-hosted setup? Share what you need at admin@theorbit.in.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "/#products", scrollId: "products" },
  { label: "Services", href: "/#services", scrollId: "services" },
  { label: "About", href: "/about" },
  { label: "What's New", href: "/updates" },
  { label: "Blog", href: "/blog" },
  { label: "Support", href: "/support" },
];

export const FOOTER_SITEMAP = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
  { label: "What's New", href: "/updates" },
  { label: "Blog", href: "/blog" },
] as const;

export const FOOTER_LEGAL = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Security", href: "/legal/security" },
] as const;
