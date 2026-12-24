import type { MetadataRoute } from "next";
import { LEGAL_DOCUMENTS } from "@content/legal";
import { BLOG_POSTS } from "@content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://theorbit.in";
  const lastModified = new Date("2026-12-24T00:00:00Z");

  const staticRoutes = ["/", "/about", "/support", "/updates", "/blog", "/docs"];
  const blogRoutes = BLOG_POSTS.map((post) => `/blog/${post.slug}`);
  const legalRoutes = LEGAL_DOCUMENTS.map((doc) => `/legal/${doc.slug}`);

  return [...staticRoutes, ...blogRoutes, ...legalRoutes].map((route) => ({
    url: `${base}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/blog") ? 0.85 : 0.7,
  }));
}
