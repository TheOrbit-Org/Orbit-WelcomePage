import type { Metadata } from "next";
import Link from "next/link";
import { SITE_META } from "@content/site";
import Glyph from "@/components/Glyph";

export const metadata: Metadata = {
  title: "Documentation",
  description: "Reserved documentation route for the TheOrbit ecosystem — coming soon.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  return <section className="subpage-hero docs-hero"><div className="subpage-copy"><p className="eyebrow">THEORBIT FIELD GUIDE · RESERVED</p><h1>Guides for<br/><em>the work.</em></h1><p>Product guides and technical references will live here as they become available.</p><div className="hero-actions"><Link className="button-light" href="/#products">View products <Glyph name="arrow-right" className="h-4 w-4"/></Link><a className="button-outline" href={SITE_META.githubOrgUrl} target="_blank" rel="noopener noreferrer">TheOrbit on GitHub <Glyph name="arrow-up-right" className="h-4 w-4"/></a></div></div><div className="docs-art cyan-plate"><div className="docs-sheet"><span>THEORBIT / FIELD NOTES</span><i/><i/><i/><i/><b>IN PROGRESS</b></div><p className="plate-caption">Documentation route reserved for future guides</p></div></section>;
}
