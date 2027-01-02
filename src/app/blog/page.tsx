import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@content/blog";
import { BLOG_THEMES } from "@content/pages";
import { SITE_META } from "@content/site";
import Glyph from "@/components/Glyph";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering stories, technical discoveries, and product launches from TheOrbit — featuring Orbit Finds.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const featured = BLOG_POSTS[0];

  return (
    <div className="blog-page">
      <section className="subpage-hero blog-hero">
        <div className="subpage-copy">
          <p className="eyebrow">THEORBIT JOURNAL</p>
          <h1>
            Stories from
            <br />
            the <em>work.</em>
          </h1>
          <p>
            Technical discoveries, experiments, and product engineering from the
            people building TheOrbit.
          </p>
          <div className="hero-actions">
            <Link className="button-light" href={`/blog/${featured.slug}`}>
              Read: Introducing Orbit Finds{" "}
              <Glyph name="arrow-right" className="h-4 w-4" />
            </Link>
            <a
              href={SITE_META.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-outline"
            >
              TheOrbit on GitHub{" "}
              <Glyph name="arrow-up-right" className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div className="blog-art cyan-plate">
          <span className="journal-glyph">
            O<span>.</span>
          </span>
          <p className="plate-caption">
            A journal for things we learned while building
          </p>
        </div>
      </section>

      <section className="subpage-content blog-content">
        {/* Published Articles */}
        <div className="blog-lead">
          <p className="eyebrow">PUBLISHED ENTRIES</p>
          <h2>
            Latest from{" "}
            <br />
            <em>TheOrbit.</em>
          </h2>
        </div>

        <div className="blog-posts-list">
          {BLOG_POSTS.map((post, idx) => (
            <article key={post.slug} className="blog-post-card">
              <div className="blog-post-meta">
                <span>0{idx + 1}</span>
                <span>{post.category}</span>
                <span>{post.publishedLabel}</span>
                <span>{post.readingTime}</span>
              </div>

              <h3 className="blog-post-title">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="blog-post-excerpt">{post.excerpt}</p>

              <div className="blog-post-metrics">
                {post.highlights.map((metric) => (
                  <div key={metric.label} className="blog-metric-cell">
                    <small>{metric.label}</small>
                    <strong>{metric.value}</strong>
                  </div>
                ))}
              </div>

              <div className="blog-post-actions">
                <Link className="button-dark" href={`/blog/${post.slug}`}>
                  Read full article{" "}
                  <Glyph name="arrow-right" className="h-4 w-4" />
                </Link>
                {post.liveUrl && (
                  <a
                    href={post.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action"
                  >
                    {post.liveUrl.replace("https://", "")}{" "}
                    <Glyph name="arrow-up-right" className="h-4 w-4" />
                  </a>
                )}
                {post.repoUrl && (
                  <a
                    href={post.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-action"
                  >
                    GitHub Repository{" "}
                    <Glyph name="arrow-up-right" className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Ongoing Editorial Themes */}
        <div className="blog-lead mt-20">
          <p className="eyebrow">ONGOING THEMES</p>
          <h2>
            Ideas worth
            <br />
            <em>writing down.</em>
          </h2>
        </div>

        <div className="theme-list">
          {BLOG_THEMES.map((theme) => (
            <article key={theme.index} className="theme-row">
              <span>{theme.index}</span>
              <div>
                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </div>
              <span className="theme-mark" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
