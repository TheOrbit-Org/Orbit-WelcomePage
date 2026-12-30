export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  scrollId?: string;
}

export const CREATOR_META = {
  name: "Parupalli Sai Harshitha",
  alternateName: "Sai Harshitha",
  role: "Founder & Solo Developer",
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
  heroEyebrow: "THEORBIT — SOFTWARE YOU RUN YOURSELF",
  heroLead:
    "TheOrbit builds standalone products for film discovery, open-source software search, observability, and local cloud deployment — useful software designed to keep people in control.",
  tagline:
    "Independent software products built to be useful, understandable, and human-controlled.",
  visionEnquiryLine:
    "For custom architecture or partnership enquiries, write to admin@theorbit.in.",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Products", href: "/#products", scrollId: "products" },
  { label: "About", href: "/about" },
  { label: "Support", href: "/support" },
  { label: "What's New", href: "/updates" },
  { label: "Blog", href: "/blog" },
  { label: "Us", href: SITE_META.githubOrgUrl, external: true },
];

export const FOOTER_SITEMAP = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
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
