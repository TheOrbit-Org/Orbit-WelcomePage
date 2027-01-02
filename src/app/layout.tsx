import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CREATOR_META, SITE_META } from "@content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://theorbit.in"),
  title: {
    default: "TheOrbit — Orbit Finds & Open Software Ecosystem",
    template: "%s — TheOrbit",
  },
  description:
    "TheOrbit (theorbit.in) builds open-source software — Orbit Finds and Rushes live today, with OrbitDeck (self-hosted PaaS, firewall & bot protection) upcoming — plus custom software builds.",
  applicationName: "TheOrbit",
  keywords: [
    "TheOrbit",
    "theorbit",
    "theorbit.in",
    "THEORBIT",
    "Orbit Finds",
    "Rushes",
    "OrbitDeck",
    "open-source software",
    "bot protection",
    "custom software builds",
  ],
  authors: [{ name: CREATOR_META.name, url: CREATOR_META.siteUrl }],
  creator: CREATOR_META.name,
  publisher: "TheOrbit",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://theorbit.in",
    siteName: "TheOrbit",
    title: "TheOrbit — Open Software & Custom Builds",
    description:
      "TheOrbit (theorbit.in) builds open-source software (Orbit Finds, Rushes, and upcoming OrbitDeck) and tailored custom builds kept under human control.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "TheOrbit — Software Ecosystem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TheOrbit — Open Software & Custom Builds",
    description:
      "TheOrbit (theorbit.in) builds Orbit Finds, Rushes, upcoming OrbitDeck (PaaS, firewall & bot protection), and tailored custom builds.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://theorbit.in/#creator",
        name: CREATOR_META.name,
        alternateName: CREATOR_META.alternateName,
        jobTitle: CREATOR_META.role,
        url: CREATOR_META.siteUrl,
        mainEntityOfPage: CREATOR_META.siteUrl,
        sameAs: [
          CREATOR_META.siteUrl,
          CREATOR_META.githubUrl,
          CREATOR_META.linkedinUrl,
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://theorbit.in/#organization",
        name: SITE_META.brandName,
        alternateName: ["theorbit", "THEORBIT", "The Orbit"],
        url: "https://theorbit.in",
        email: SITE_META.email,
        logo: "https://theorbit.in/icon.svg",
        founder: { "@id": "https://theorbit.in/#creator" },
        sameAs: [SITE_META.githubOrgUrl, CREATOR_META.githubUrl, CREATOR_META.siteUrl],
        owns: [
          {
            "@type": "SoftwareApplication",
            name: "Orbit Finds",
            url: "https://orbitfinds.theorbit.in",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
          },
          {
            "@type": "SoftwareApplication",
            name: "Rushes",
            url: "https://rushes.theorbit.in",
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
          },
          {
            "@type": "SoftwareApplication",
            name: "OrbitDeck",
            url: "https://orbitdeck.theorbit.in",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Linux, Windows, macOS, Web",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://theorbit.in/#website",
        url: "https://theorbit.in",
        name: "TheOrbit",
        alternateName: ["theorbit", "theorbit.in", "THEORBIT"],
        publisher: { "@id": "https://theorbit.in/#organization" },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=rosaline@400&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Doto:wght@100..900&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--ink)] text-[var(--paper)] font-display antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[var(--signal)] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[var(--paper)]"
        >
          Skip to main content
        </a>
        <TooltipProvider delayDuration={180}>
          <SiteShell>{children}</SiteShell>
        </TooltipProvider>
      </body>
    </html>
  );
}
