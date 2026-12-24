import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost } from "@content/blog";
import { CREATOR_META, SITE_META } from "@content/site";
import Glyph from "@/components/Glyph";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) {
    return { title: "Not Found" };
  }
  return {
    title: post.title,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url: `https://theorbit.in/blog/${post.slug}`,
      publishedTime: "2026-12-24T00:00:00Z",
      authors: [CREATOR_META.name],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        datePublished: "2026-12-24T00:00:00Z",
        dateModified: "2026-12-24T00:00:00Z",
        author: {
          "@type": "Person",
          name: CREATOR_META.name,
          url: CREATOR_META.siteUrl,
          sameAs: [CREATOR_META.githubUrl],
        },
        publisher: {
          "@type": "Organization",
          name: "Orbit",
          logo: { "@type": "ImageObject", url: "https://theorbit.in/icon.svg" },
        },
        mainEntityOfPage: `https://theorbit.in/blog/${post.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://theorbit.in" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://theorbit.in/blog" },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `https://theorbit.in/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="blog-article-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {/* Dark Masthead */}
      <header className="blog-article-hero">
        <div className="mx-auto max-w-[1120px]">
          <Link href="/blog" className="blog-back-link">
            ← Back to Orbit Journal
          </Link>

          <div className="blog-article-meta">
            <span>{post.category}</span>
            <span>{post.publishedLabel}</span>
            <span>{post.readingTime}</span>
            <span>
              By{" "}
              <a
                href={CREATOR_META.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--paper)]"
              >
                {CREATOR_META.name}
              </a>
            </span>
            {post.license && <span>{post.license}</span>}
          </div>

          <h1 className="blog-article-title">{post.title}</h1>
          <p className="blog-article-lead">{post.metaDescription}</p>

          <div className="hero-actions mt-6">
            {post.liveUrl && (
              <a
                href={post.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-light"
              >
                Open Live App{" "}
                <Glyph name="arrow-up-right" className="h-4 w-4" />
              </a>
            )}
            {post.repoUrl && (
              <a
                href={post.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                GitHub Source{" "}
                <Glyph name="arrow-up-right" className="h-4 w-4" />
              </a>
            )}
          </div>

          {/* Key Engine Specs Grid */}
          <div className="blog-article-specs">
            {post.highlights.map((item) => (
              <div key={item.label} className="blog-spec-item">
                <small>{item.label}</small>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Warm Paper Article Body */}
      <div className="blog-article-body">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="blog-toc">
              <p className="eyebrow">IN THIS ARTICLE</p>
              <ul>
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </li>
                ))}
                <li>
                  <a href="#system-stack">System Architecture &amp; Stack</a>
                </li>
                <li>
                  <a href="#security-hardening">Security Architecture</a>
                </li>
                <li>
                  <a href="#documentation">Documentation &amp; Links</a>
                </li>
              </ul>

              <div className="blog-toc-footer">
                <p className="eyebrow">PROJECT LINKS</p>
                {post.liveUrl && (
                  <a
                    href={post.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    orbitfinds.theorbit.in ↗
                  </a>
                )}
                {post.repoUrl && (
                  <a
                    href={post.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    TheOrbit-Org/Orbitfinds ↗
                  </a>
                )}
                <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
              </div>
            </div>
          </aside>

          {/* Main Prose */}
          <div className="blog-prose lg:col-span-8">
            {post.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="blog-prose-section scroll-mt-24"
              >
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {section.bullets && (
                  <ul className="blog-prose-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.steps && (
                  <ol className="blog-pipeline-steps">
                    {section.steps.map((step) => (
                      <li key={step.title}>
                        <strong>{step.title}</strong>
                        <span>{step.detail}</span>
                      </li>
                    ))}
                  </ol>
                )}

                {section.callout && (
                  <blockquote className="blog-callout">
                    {section.callout}
                  </blockquote>
                )}
              </section>
            ))}

            {/* System Architecture & Tech Stack Table */}
            <section
              id="system-stack"
              className="blog-prose-section scroll-mt-24"
            >
              <h2>System Architecture &amp; Tech Stack</h2>
              <p>
                Orbit Finds pairs a Next.js 16 frontend with a Fastify 5 +
                MongoDB backend, running search and ranking natively in
                TypeScript without Python or GPU servers.
              </p>

              <div className="blog-stack-table">
                {post.stack.map((row) => (
                  <div key={row.layer} className="blog-stack-row">
                    <span>{row.layer}</span>
                    <p>{row.technology}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Security Architecture */}
            <section
              id="security-hardening"
              className="blog-prose-section scroll-mt-24"
            >
              <h2>Security Architecture</h2>
              <ul className="blog-prose-list">
                {post.securityPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>

            {/* Documentation & Links */}
            <section
              id="documentation"
              className="blog-prose-section scroll-mt-24"
            >
              <h2>Documentation &amp; Source</h2>
              <p>
                Find good software faster — and know what you&apos;re
                downloading before you run it. Explore the full documentation
                and self-hosting guides on GitHub:
              </p>
              <div className="blog-doc-grid">
                {post.docs.map((doc) => (
                  <a
                    key={doc.label}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="blog-doc-link"
                  >
                    <span>{doc.label}</span>
                    <Glyph name="arrow-up-right" className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
