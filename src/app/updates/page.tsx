import type { Metadata } from "next";
import { GHOST_CHANGELOG_ENTRIES } from "@content/pages";
import { SITE_META } from "@content/site";

export const metadata: Metadata = {
  title: "What's New — Release Notes",
  description: "TheOrbit product releases, features, improvements, and release notes.",
  alternates: { canonical: "/updates" },
};

export default function UpdatesPage() {
  const notifyHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent("[TheOrbit Updates] Notify me of new releases")}`;
  return <div className="updates-page">
    <section className="subpage-hero updates-hero"><div className="subpage-copy"><p className="eyebrow">WHAT&apos;S NEW · RELEASE NOTES</p><h1>Product<br/><em>notes.</em></h1><p>Short release notes when TheOrbit products ship — what changed across Orbit Finds, Rushes, and upcoming OrbitDeck.</p><a className="button-light" href={notifyHref}>Notify me <span aria-hidden="true">↗</span></a></div><div className="updates-art cyan-plate"><div className="exposure-paper"><span>RELEASE</span><i/><span>FEATURE</span><i/><span>IMPROVEMENT</span><i/><span>FIX</span></div><p className="plate-caption">Release note categories</p></div></section>
    <section className="subpage-content updates-content"><div className="updates-heading"><p className="eyebrow">CHANGELOG</p><h2>Clear notes.<br/><em>Shipped updates.</em></h2><p>Confirmed product launches and platform updates appear here as they ship.</p></div><div className="changelog-list">{GHOST_CHANGELOG_ENTRIES.map((entry, i) => <article className="changelog-row" key={`${entry.tag}-${entry.product}`}><span className="changelog-number">0{i+1}</span><span className="changelog-tag">{entry.tag}</span><div><h3>{entry.product}</h3><p>{entry.summary}</p></div><span className="changelog-product">{entry.product}</span></article>)}</div></section>
  </div>;
}
