import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";

export const metadata: Metadata = {
  title: {
    absolute: "TheOrbit — Orbit Finds, Rushes, Upcoming OrbitDeck & Custom Builds",
  },
  description:
    "TheOrbit (theorbit.in) builds open-source software led by Orbit Finds and Rushes, with OrbitDeck (self-hosted PaaS, firewall & bot protection) upcoming — plus custom builds shaped around what you need.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "TheOrbit — Open Software & Custom Builds",
    description:
      "Orbit Finds and Rushes live today, OrbitDeck upcoming, plus custom software builds from TheOrbit.",
    url: "https://theorbit.in",
  },
};

export default function HomePage() {
  const productsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TheOrbit Products",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "SoftwareApplication",
          name: "Orbit Finds",
          url: "https://orbitfinds.theorbit.in",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          license: "https://www.gnu.org/licenses/agpl-3.0.html",
          description:
            "Open-source repository search engine powered by pure TypeScript hybrid intent search and honest license verification.",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "SoftwareApplication",
          name: "Rushes",
          url: "https://rushes.theorbit.in",
          applicationCategory: "WebApplication",
          operatingSystem: "Web",
          license: "https://opensource.org/licenses/MIT",
          description:
            "Film discovery and social network for cinephiles with instant search, watchlists, community Takes, and Watch Parties.",
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "SoftwareApplication",
          name: "OrbitDeck",
          url: "https://orbitdeck.theorbit.in",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web, Linux, Windows, macOS",
          license: "https://opensource.org/licenses/Apache-2.0",
          description:
            "Upcoming open-source PaaS and edge security control plane with app deployment, databases, firewall, bot protection, CDN caching, and Cloudflare Tunnel routing.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />
      <HomeExperience />
    </>
  );
}
