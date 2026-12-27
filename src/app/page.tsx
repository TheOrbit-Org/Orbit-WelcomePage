import type { Metadata } from "next";
import HomeExperience from "@/components/HomeExperience";

export const metadata: Metadata = {
  title: {
    absolute: "Orbit — Orbit Finds & Open Software You Run Yourself",
  },
  description:
    "Orbit is led by Orbit Finds (orbitfinds.theorbit.in), our live open-source repository search engine — alongside Rushes for film discovery, plus Observability and Cloud.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Orbit — Orbit Finds & Open Software You Run Yourself",
    description:
      "Main project currently live: Orbit Finds (orbitfinds.theorbit.in) for plain-language open-source repository search, plus Rushes, Observability, and Cloud.",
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
          "@type": "SoftwareApplication",
          name: "Orbit Finds",
          url: "https://orbitfinds.theorbit.in",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Web",
          license: "https://www.gnu.org/licenses/agpl-3.0.html",
          description:
            "Orbit's main live project: an open-source repository search engine powered by pure TypeScript hybrid intent search, honest license verification, and daily catalog discovery.",
        },
      },
      {
        "@type": "ListItem",
        position: 2,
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
