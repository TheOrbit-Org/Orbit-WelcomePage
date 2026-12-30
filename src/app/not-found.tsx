import Link from "next/link";
import Glyph from "@/components/Glyph";

export default function NotFound() {
  return <section className="not-found-page"><div><p className="eyebrow">THAT PAGE ISN&apos;T HERE</p><h1>404<span>.</span></h1><p>The page may have moved, or the address may be wrong.</p><div className="hero-actions"><Link className="button-light" href="/">Back to TheOrbit <Glyph name="arrow-right" className="h-4 w-4"/></Link><Link className="button-outline" href="/support">Contact support</Link></div></div><div className="not-found-plate cyan-plate" aria-hidden="true"><span>404</span><i/></div></section>;
}
