import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CREATOR_META, SITE_META } from "@content/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://theorbit.in"),
  title: {
    default: "Orbit — Orbit Finds & Software Ecosystem",
    template: "%s — Orbit",
  },
  description:
    "Orbit builds standalone software products — led by Orbit Finds (open-source repository search at orbitfinds.theorbit.in), Rushes for film discovery, Observability, and Cloud — keeping humans in control.",
  applicationName: "Orbit",
  keywords: [
    "Orbit",
    "theorbit.in",
    "Orbit Finds",
    "Rushes",
    "open-source repository search",
    "self-hosted software",
    "developer tools",
    "observability",
    "Orbit Cloud",
  ],
  authors: [{ name: CREATOR_META.name, url: CREATOR_META.siteUrl }],
  creator: CREATOR_META.name,
  publisher: "Orbit",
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
    siteName: "Orbit",
    title: "Orbit — Orbit Finds & Software You Run Yourself",
    description:
      "Led by Orbit Finds (orbitfinds.theorbit.in) for plain-language open-source repository search, alongside Rushes, Observability, and Cloud.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Orbit — Software Ecosystem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbit — Software You Run Yourself",
    description:
      "Orbit builds standalone products for film discovery, open-source software search, observability, and local cloud deployment.",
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
            "@type": "WebApplication",
            name: "Rushes",
            url: "https://rushes.theorbit.in",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://theorbit.in/#website",
        url: "https://theorbit.in",
        name: "Orbit",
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
