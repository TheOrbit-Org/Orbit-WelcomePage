import React from "react";
import Link from "next/link";
import Wordmark from "@/components/Wordmark";
import Glyph from "@/components/Glyph";
import { CREATOR_META, FOOTER_LEGAL, FOOTER_SITEMAP, SITE_META } from "@content/site";

export default function SiteFooter() {
  return (
    <footer
      data-surface="dark"
      className="border-t border-[var(--line-16)] bg-[var(--ink)] text-[var(--paper)]"
    >
      {/* Top hairline tabular row */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 border-x border-[var(--line-08)] md:grid-cols-12">
          {/* Col 1: Orbit wordmark + principle */}
          <div className="border-b border-[var(--line-08)] p-6 sm:p-8 md:col-span-5 md:border-b-0 md:border-r">
            <Wordmark className="footer-wordmark" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--fg-64)]">
              {SITE_META.principle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${SITE_META.email}`}
                className="inline-flex items-center gap-2 border border-[var(--line-16)] px-3.5 py-2 font-mono text-xs text-[var(--paper)] transition-colors hover:border-[var(--signal)]"
              >
                <Glyph name="mail" className="h-3.5 w-3.5" />
                <span>{SITE_META.email}</span>
              </a>
              <a
                href={SITE_META.githubOrgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--line-16)] px-3.5 py-2 font-mono text-xs text-[var(--fg-64)] transition-colors hover:border-[var(--paper)] hover:text-[var(--paper)]"
              >
                <span>GitHub</span>
                <Glyph name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Sitemap */}
          <div className="border-b border-[var(--line-08)] p-6 sm:p-8 md:col-span-3 md:border-b-0 md:border-r">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
              Sitemap
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SITEMAP.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 font-mono text-xs text-[var(--fg-64)] transition-colors hover:text-[var(--paper)]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE_META.githubOrgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-64)] transition-colors hover:text-[var(--paper)]"
                >
                  <span>Us (TheOrbit-Org)</span>
                  <Glyph name="arrow-up-right" className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal */}
          <div className="p-6 sm:p-8 md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
              Legal &amp; Site Policies
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {FOOTER_LEGAL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-xs text-[var(--fg-64)] transition-colors hover:text-[var(--paper)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[11px] leading-relaxed text-[var(--fg-40)]">
              Security disclosures and legal enquiries:{" "}
              <a
                href={`mailto:${SITE_META.email}`}
                className="text-[var(--fg-64)] underline underline-offset-4 hover:text-[var(--paper)]"
              >
                {SITE_META.email}
              </a>
            </p>
          </div>
        </div>

        {/* Typographic Closing Statement */}
        <div className="border-x border-t border-[var(--line-08)] px-4 py-10 sm:px-8 sm:py-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <p
              className="font-display text-[11vw] leading-[0.86] font-extrabold uppercase tracking-[-0.04em] text-[var(--paper)] sm:text-[7.5vw] lg:text-[84px]"
              style={{ fontVariationSettings: '"wdth" 120' }}
            >
              NO BLACK{" "}
              <span className="font-editorial italic font-normal lowercase tracking-normal text-[var(--fg-64)]">
                boxes.
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-[var(--fg-40)]">
              <span>{SITE_META.domain}</span>
              <span aria-hidden="true">/</span>
              <span>© {new Date().getFullYear()}</span>
              <span aria-hidden="true">/</span>
              <span>
                Founded by{" "}
                <a
                  href={CREATOR_META.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--paper)] underline underline-offset-4 hover:text-[var(--signal)]"
                >
                  {CREATOR_META.name}
                </a>{" "}
                (
                <a
                  href={CREATOR_META.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--fg-64)] underline underline-offset-4 hover:text-[var(--paper)]"
                >
                  {CREATOR_META.siteLabel}
                </a>{" "}
                ·{" "}
                <a
                  href={CREATOR_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--fg-64)] underline underline-offset-4 hover:text-[var(--paper)]"
                >
                  @{CREATOR_META.githubHandle}
                </a>
                )
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
