import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";

export const metadata: Metadata = {
  title: "Software you run yourself",
  description:
    "Orbit builds standalone software products — Rushes for film discovery, Orbit Finds for open-source repository search, plus Observability and Cloud in development.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Orbit — Software you run yourself",
    description:
      "Orbit builds standalone software products for film discovery, open-source repository search, observability, and local cloud deployment.",
    url: "https://theorbit.in",
  },
};

export default function HomePage() {
  const productsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Orbit Software Products",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "WebApplication",
          name: "Rushes",
          url: "https://rushes.theorbit.in",
          applicationCategory: "EntertainmentApplication",
          operatingSystem: "Web",
          license: "https://opensource.org/licenses/MIT",
          description:
            "Full-stack Next.js movie social platform powered by TMDB metadata, featuring Takes social feeds, real-time Supabase WebSocket chat, Upstash Redis caching, and custom recommendations.",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "SoftwareApplication",
          name: "Orbit Finds",
          url: "https://orbitfinds.theorbit.in",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          license: "https://www.gnu.org/licenses/agpl-3.0.html",
          description:
            "Open-source repository search engine powered by pure TypeScript hybrid intent search, honest license verification, and daily catalog discovery.",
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
