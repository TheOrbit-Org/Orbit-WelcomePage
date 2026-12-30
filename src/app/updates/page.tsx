import type { Metadata } from "next";
import { GHOST_CHANGELOG_ENTRIES } from "@content/pages";
import { SITE_META } from "@content/site";

export const metadata: Metadata = {
  title: "What's New",
  description: "TheOrbit product releases, features, improvements, and fixes — coming soon.",
  alternates: { canonical: "/updates" },
};

export default function UpdatesPage() {
  const notifyHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent("[TheOrbit Updates] Notify me of new releases")}`;
  return <div className="updates-page">
    <section className="subpage-hero updates-hero"><div className="subpage-copy"><p className="eyebrow">WHAT&apos;S NEW · COMING SOON</p><h1>Work in<br/><em>progress.</em></h1><p>When TheOrbit products change, this is where we&apos;ll explain what changed and why.</p><a className="button-light" href={notifyHref}>Notify me <span aria-hidden="true">↗</span></a></div><div className="updates-art cyan-plate"><div className="exposure-paper"><span>RELEASE</span><i/><span>FEATURE</span><i/><span>IMPROVEMENT</span><i/><span>FIX</span></div><p className="plate-caption">A preview of the update categories</p></div></section>
    <section className="subpage-content updates-content"><div className="updates-heading"><p className="eyebrow">FORMAT PREVIEW</p><h2>Clear notes.<br/><em>No made-up timelines.</em></h2><p>Confirmed product launches and changelog updates appear here as they ship.</p></div><div className="changelog-list">{GHOST_CHANGELOG_ENTRIES.map((entry, i) => <article className="changelog-row" key={entry.tag}><span className="changelog-number">0{i+1}</span><span className="changelog-tag">{entry.tag}</span><div><h3>{entry.product}</h3><p>{entry.summary}</p></div><span className="changelog-product">{entry.product}</span></article>)}</div></section>
  </div>;
}
