import type { Metadata } from "next";
import SupportClient from "@/components/SupportClient";
import Glyph from "@/components/Glyph";

export const metadata: Metadata = {
  title: "Support",
  description: "Reach TheOrbit for general enquiries, technical support, product questions, and feedback at admin@theorbit.in.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return <div className="support-page">
    <section className="subpage-hero support-hero">
      <div className="subpage-copy"><p className="eyebrow">A HUMAN IS HERE</p><h1>Talk to<br/><em>TheOrbit.</em></h1><p>Tell us what you need. A real person reads every note sent to our support inbox.</p><a className="button-light" href="mailto:admin@theorbit.in">admin@theorbit.in <Glyph name="arrow-up-right" className="h-4 w-4"/></a></div>
      <div className="support-art cyan-plate"><svg viewBox="0 0 500 360" role="img" aria-label="Letter illustration for TheOrbit support"><path d="M70 98h360v178H70zM70 104l180 133 180-133" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M70 276l130-111M430 276L300 165" fill="none" stroke="currentColor" strokeWidth="1" opacity=".5"/><text x="88" y="82" className="blueprint-label">OPEN CHANNEL / THEORBIT</text><text x="88" y="310" className="blueprint-label">MESSAGE → HUMAN REVIEW</text></svg></div>
    </section>
    <section className="subpage-content support-content"><div className="subpage-section-title"><p className="eyebrow">CHOOSE A ROUTE</p><h2>What can we help with?</h2></div><SupportClient/></section>
  </div>;
}
