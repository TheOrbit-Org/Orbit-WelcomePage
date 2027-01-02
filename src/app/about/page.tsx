import type { Metadata } from "next";
import Link from "next/link";
import Glyph from "@/components/Glyph";
import { CREATOR_META, SITE_META } from "@content/site";

export const metadata: Metadata = {
  title: "About TheOrbit",
  description:
    `Why TheOrbit (theorbit.in) exists: open-source software and tailored custom builds led by founder ${CREATOR_META.name} (${CREATOR_META.siteLabel}).`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About TheOrbit",
    description: `Open software and tailored builds founded by ${CREATOR_META.name} (${CREATOR_META.siteLabel}).`,
    url: "https://theorbit.in/about",
  },
};

const principles = [
  {
    number: "01",
    title: "Make it useful",
    detail: "Start with a real problem people want solved. Keep every platform focused, clean, and reliable.",
  },
  {
    number: "02",
    title: "Keep it understandable",
    detail: "Show how things work clearly so teams can inspect traffic, logs, and infrastructure without guesswork.",
  },
  {
    number: "03",
    title: "Leave people in control",
    detail: "Choose where your software runs and keep humans in charge of important operations and approvals.",
  },
  {
    number: "04",
    title: "We build what you need",
    detail: "Alongside our open-source software, we provide custom development services — web and SaaS apps, APIs, and self-hosted setups scoped around clear milestones.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-story-page">
      <section className="subpage-hero about-story-hero">
        <div className="subpage-copy">
          <p className="eyebrow">ABOUT THEORBIT · WHY IT EXISTS</p>
          <h1>Practical software for <em className="font-script">real work.</em></h1>
          <p>
            Through our open-source organization{" "}
            <a
              href={SITE_META.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="about-inline-link"
            >
              TheOrbit-Org<span aria-hidden="true"> ↗</span>
            </a>
            , we build open-source platforms and custom software shaped around real work — without unnecessary complexity or lock-in.
          </p>
        </div>
        <div className="about-story-art cyan-plate" aria-label="Useful software, made with care">
          <div className="about-art-index"><span>THEORBIT / ABOUT</span><span>01—04</span></div>
          <p className="about-art-statement">BUILD<br /><em>WHAT</em><br />WORKS.</p>
          <div className="about-art-footer"><i /><span>OPEN PLATFORMS · CUSTOM SERVICES</span></div>
        </div>
      </section>

      <section className="about-reasons">
        <div className="about-reasons-heading">
          <p className="eyebrow">THE REASON BEHIND THE WORK</p>
          <h2>Software should remove friction, not add more.</h2>
          <p>
            Alongside our open-source products (Orbit Finds, Rushes, and upcoming OrbitDeck), we also provide custom engineering services — we build what you need, from web apps and backends to self-hosted cloud setups with firewall and bot protection.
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

      <section id="org" className="about-org-section" aria-labelledby="about-org-title">
        <div className="about-org-card cyan-plate">
          <div className="about-org-copy">
            <p className="eyebrow">US / OPEN-SOURCE ORGANIZATION</p>
            <h2 id="about-org-title">TheOrbit-Org on GitHub</h2>
            <p>
              Our public engineering home where Orbit Finds, upcoming OrbitDeck, and companion tools are developed in the open — ready to inspect, self-host, and run on your own machines.
            </p>
          </div>
          <div className="about-org-meta">
            <div className="about-org-repos">
              <span><strong>OrbitFinds</strong> · Live Search Engine (AGPL-3.0)</span>
              <span><strong>OrbitDeck</strong> · Upcoming PaaS, Firewall &amp; Bot Protection</span>
              <span><strong>Rushes</strong> · Live Film Discovery (MIT)</span>
            </div>
            <a
              href={SITE_META.githubOrgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-light"
            >
              <span>Visit github.com/TheOrbit-Org</span>
              <Glyph name="arrow-up-right" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="founder" className="about-note">
        <p className="eyebrow">{CREATOR_META.role.toUpperCase()}</p>
        <p>
          Founded by{" "}
          <a
            href={CREATOR_META.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="about-founder-name"
          >
            {CREATOR_META.name}
          </a>
          . We prefer building software that stays fast, inspectable, and genuinely useful rather than adding bloat just to look bigger.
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
            href={SITE_META.githubOrgUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>github.com/TheOrbit-Org</span>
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
          <Link href="/#services">
            <span>Services: We build what you need</span>
            <Glyph name="arrow-right" className="h-4 w-4" />
          </Link>
          <a href={`mailto:${SITE_META.email}?subject=Project%20Estimate%20Inquiry`}>
            <span>Request an estimate ({SITE_META.email})</span>
            <Glyph name="arrow-up-right" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
