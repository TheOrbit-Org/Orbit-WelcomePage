import type { Metadata } from "next";
import Glyph from "@/components/Glyph";
import { CREATOR_META, SITE_META } from "@content/site";

export const metadata: Metadata = {
  title: "About TheOrbit",
  description:
    `Why TheOrbit (theorbit.in) exists: an independent software ecosystem solo-built by ${CREATOR_META.name} (${CREATOR_META.siteLabel}) to make useful software that keeps people in control.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About TheOrbit",
    description: `Solo-built independent software by ${CREATOR_META.name} (${CREATOR_META.siteLabel}).`,
    url: "https://theorbit.in/about",
  },
};

const principles = [
  {
    number: "01",
    title: "Make it useful",
    detail: "Start with a real job someone needs to get done. Keep each product focused on that job.",
  },
  {
    number: "02",
    title: "Keep it understandable",
    detail: "Make the important parts visible, so people can see what the software is doing and why.",
  },
  {
    number: "03",
    title: "Leave people in control",
    detail: "People choose where software runs and stay part of the decisions that matter.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-story-page">
      <section className="subpage-hero about-story-hero">
        <div className="subpage-copy">
          <p className="eyebrow">ABOUT THEORBIT · WHY IT EXISTS</p>
          <h1>Solo-built software for <em className="font-script">real work.</em></h1>
          <p>
            TheOrbit is built independently by a solo developer who wants to make focused software that helps people in the middle of real work — without unnecessary bloat.
          </p>
        </div>
        <div className="about-story-art cyan-plate" aria-label="Useful software, made with care">
          <div className="about-art-index"><span>THEORBIT / ABOUT</span><span>01—03</span></div>
          <p className="about-art-statement">BUILD<br/><em>WHAT</em><br/>HELPS.</p>
          <div className="about-art-footer"><i/><span>INDEPENDENT PRODUCTS · SOLO DEVELOPED</span></div>
        </div>
      </section>

      <section className="about-reasons">
        <div className="about-reasons-heading">
          <p className="eyebrow">THE REASON BEHIND THE WORK</p>
          <h2>Useful software should make the work easier.</h2>
          <p>
            Each TheOrbit product is built for a distinct job. Every one stands on its own; they share one way of treating the people using them.
          </p>
        </div>
        <div className="about-principles">
          {principles.map((principle) => (
            <article className="about-principle" key={principle.number}>
              <span>{principle.number}</span>
              <div><h3>{principle.title}</h3><p>{principle.detail}</p></div>
              <Glyph name="arrow-up-right" className="h-4 w-4" />
            </article>
          ))}
        </div>
      </section>

      <section id="founder" className="about-note">
        <p className="eyebrow">{CREATOR_META.role.toUpperCase()}</p>
        <p>
          Founded and solo-built by{" "}
          <a
            href={CREATOR_META.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="about-founder-name"
          >
            {CREATOR_META.name}
          </a>
          . I’d rather ship something clear and genuinely helpful than add
          features just to make it look bigger.
        </p>
        <div className="about-creator-links">
          <a
            href={CREATOR_META.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{CREATOR_META.siteLabel}</span>
            <Glyph name="arrow-up-right" className="h-4 w-4" />
          </a>
          <a
            href={CREATOR_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>github.com/{CREATOR_META.githubHandle}</span>
            <Glyph name="arrow-up-right" className="h-4 w-4" />
          </a>
          <a href={`mailto:${SITE_META.email}`}>
            <span>Say hello ({SITE_META.email})</span>
            <Glyph name="arrow-up-right" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
