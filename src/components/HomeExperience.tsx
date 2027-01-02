"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Wordmark from "@/components/Wordmark";
import Glyph from "@/components/Glyph";
import { PRODUCTS } from "@content/products";
import HomeJourney from "@/components/HomeJourney";
import worldCountryPolygons from "@/data/world-country-polygons.json";

const products = PRODUCTS;

type GeoVec = { ux: number; uy: number; uz: number; land: boolean; india: boolean };
type CountryPolygon = { india: boolean; bounds: [number, number, number, number]; rings: number[][][] };
const COUNTRY_POLYGONS = worldCountryPolygons as CountryPolygon[];

function pointInPolygon(lon: number, lat: number, polygon: number[][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const crosses = (yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (crosses) inside = !inside;
  }
  return inside;
}

const DEG_TO_RAD = Math.PI / 180;

// Precompute 3D unit-sphere coordinates once at module load for fast per-frame projection.
const GLOBE_DOTS: GeoVec[] = [];
for (let lat = -84; lat <= 84; lat += 2) {
  const latRad = lat * DEG_TO_RAD;
  const cosLat = Math.cos(latRad);
  const sinLat = Math.sin(latRad);
  for (let lon = -180; lon < 180; lon += 2) {
    let land = false;
    let india = false;
    for (const country of COUNTRY_POLYGONS) {
      const [minLon, minLat, maxLon, maxLat] = country.bounds;
      if (lon < minLon || lon > maxLon || lat < minLat || lat > maxLat) continue;
      const [outer, ...holes] = country.rings;
      if (!pointInPolygon(lon, lat, outer) || holes.some((hole) => pointInPolygon(lon, lat, hole))) continue;
      land = true;
      india = country.india;
      break;
    }
    // Keep all land dots at 2° resolution, and sample ocean dots every 6° to cut draw work by ~6x.
    if (!land && (Math.abs(lat) % 6 !== 0 || Math.abs(lon) % 6 !== 0)) continue;
    const lonRad = lon * DEG_TO_RAD;
    GLOBE_DOTS.push({
      ux: cosLat * Math.sin(lonRad),
      uy: sinLat,
      uz: cosLat * Math.cos(lonRad),
      india,
      land,
    });
  }
}

type VectorRing = { india: boolean; pts: Array<{ ux: number; uy: number; uz: number }> };
const OUTLINE_RINGS: VectorRing[] = [];
for (const country of COUNTRY_POLYGONS) {
  const [minLon, minLat, maxLon, maxLat] = country.bounds;
  // Skip tiny micro-islands unless India to keep outline strokes crisp and fast.
  if (!country.india && maxLon - minLon < 1.8 && maxLat - minLat < 1.8) continue;
  for (const ring of country.rings) {
    if (ring.length < 3) continue;
    const pts: Array<{ ux: number; uy: number; uz: number }> = [];
    for (let index = 0; index < ring.length; index++) {
      const start = ring[index];
      const end = ring[(index + 1) % ring.length];
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(end[0] - start[0]), Math.abs(end[1] - start[1])) / 4));
      for (let step = 0; step < steps; step++) {
        const t = step / steps;
        const lonRad = (start[0] + (end[0] - start[0]) * t) * DEG_TO_RAD;
        const latRad = (start[1] + (end[1] - start[1]) * t) * DEG_TO_RAD;
        const cosLat = Math.cos(latRad);
        pts.push({
          ux: cosLat * Math.sin(lonRad),
          uy: Math.sin(latRad),
          uz: cosLat * Math.cos(lonRad),
        });
      }
    }
    if (pts.length > 2) OUTLINE_RINGS.push({ india: country.india, pts });
  }
}

function drawDottedGlobe(canvas: HTMLCanvasElement, rotationDegrees: number, tiltDegrees = 0) {
  const bounds = canvas.getBoundingClientRect();
  const width = bounds.width;
  if (width < 1) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  const pixelSize = Math.round(width * ratio);
  if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
    canvas.width = pixelSize;
    canvas.height = pixelSize;
  }
  const context = canvas.getContext("2d");
  if (!context) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, width);

  const center = width / 2;
  const radius = width * 0.46;

  // Sphere base gradient (rendered inside the sphere radius only — zero outer ring halo)
  const gradient = context.createRadialGradient(
    center - radius * 0.34,
    center - radius * 0.38,
    radius * 0.02,
    center,
    center,
    radius
  );
  gradient.addColorStop(0, "#3b3b3b");
  gradient.addColorStop(0.58, "#222222");
  gradient.addColorStop(1, "#0d0d0d");
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.fillStyle = gradient;
  context.fill();

  context.save();
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.clip();

  const turn = (rotationDegrees - 32) * DEG_TO_RAD;
  const tilt = tiltDegrees * DEG_TO_RAD;
  const cosTurn = Math.cos(turn);
  const sinTurn = Math.sin(turn);
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);

  // Batch dot arcs into 4 opacity/color buckets to eliminate thousands of draw flushes per frame.
  const oceanDots: number[] = [];
  const landDimDots: number[] = [];
  const landBrightDots: number[] = [];
  const indiaDots: number[] = [];

  for (let i = 0; i < GLOBE_DOTS.length; i++) {
    const d = GLOBE_DOTS[i];
    const rx = d.ux * cosTurn + d.uz * sinTurn;
    const rz = -d.ux * sinTurn + d.uz * cosTurn;
    const depth = d.uy * sinTilt + rz * cosTilt;
    if (depth <= 0.02) continue;

    const ry = d.uy * cosTilt - rz * sinTilt;
    const x = center + radius * rx;
    const y = center - radius * ry;

    if (d.india) {
      indiaDots.push(x, y, depth > 0.55 ? 1.6 : 1.35);
    } else if (d.land) {
      if (depth > 0.45) {
        landBrightDots.push(x, y, depth > 0.78 ? 1.35 : 1.2);
      } else {
        landDimDots.push(x, y, 1.05);
      }
    } else {
      oceanDots.push(x, y, 0.65);
    }
  }

  const drawBucket = (coords: number[], color: string) => {
    if (coords.length === 0) return;
    context.beginPath();
    context.fillStyle = color;
    for (let i = 0; i < coords.length; i += 3) {
      const x = coords[i];
      const y = coords[i + 1];
      const r = coords[i + 2];
      context.moveTo(x + r, y);
      context.arc(x, y, r, 0, Math.PI * 2);
    }
    context.fill();
  };

  drawBucket(oceanDots, "rgba(237, 239, 234, 0.11)");
  drawBucket(landDimDots, "rgba(237, 239, 234, 0.55)");
  drawBucket(landBrightDots, "rgba(237, 239, 234, 0.9)");
  drawBucket(indiaDots, "#F04438");

  // Batch country outlines into just 2 stroke calls (world + India highlight)
  const strokeRings = (isIndia: boolean, color: string, lineWidth: number) => {
    context.beginPath();
    for (let r = 0; r < OUTLINE_RINGS.length; r++) {
      const ring = OUTLINE_RINGS[r];
      if (ring.india !== isIndia) continue;
      let drawing = false;
      const pts = ring.pts;
      for (let p = 0; p <= pts.length; p++) {
        const v = pts[p % pts.length];
        const rx = v.ux * cosTurn + v.uz * sinTurn;
        const rz = -v.ux * sinTurn + v.uz * cosTurn;
        const depth = v.uy * sinTilt + rz * cosTilt;
        if (depth > 0.035) {
          const ry = v.uy * cosTilt - rz * sinTilt;
          const x = center + radius * rx;
          const y = center - radius * ry;
          if (!drawing) context.moveTo(x, y);
          else context.lineTo(x, y);
          drawing = true;
        } else {
          drawing = false;
        }
      }
    }
    context.strokeStyle = color;
    context.lineWidth = lineWidth;
    context.lineJoin = "round";
    context.lineCap = "round";
    context.stroke();
  };

  strokeRings(false, "rgba(237,239,234,.62)", 0.85);
  strokeRings(true, "#FF453A", 1.75);

  context.restore();
  context.beginPath();
  context.arc(center, center, radius, 0, Math.PI * 2);
  context.strokeStyle = "rgba(237,239,234,.18)";
  context.lineWidth = 1;
  context.stroke();
}

function Plate({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return <div className={`cyan-plate ${className}`} aria-label="Cyanotype technical illustration">{children}</div>;
}

function Intro() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem("orbit-intro-seen")) return;
    const show = window.setTimeout(() => setVisible(true), 0);
    const done = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("orbit-intro-seen", "1");
    }, 1500);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(done);
    };
  }, []);
  if (!visible) return null;
  return <div className="intro-screen" aria-label="TheOrbit introduction"><button onClick={() => { setVisible(false); sessionStorage.setItem("orbit-intro-seen", "1"); }}>Skip intro</button><Wordmark className="intro-wordmark" /></div>;
}

function ProductVisual({ slug }: { slug: string }) {
  const [sampleTypo, setSampleTypo] = useState(false);
  const [deployed, setDeployed] = useState(false);
  const [rushesLogoFailed, setRushesLogoFailed] = useState(false);
  if (slug === "rushes") return <div className="rushes-ticket-art" aria-label="Rushes logo on the ticket card">{rushesLogoFailed ? <strong className="rushes-logo-fallback">RUSHES</strong> : <img className="rushes-logo" src="https://rushes.theorbit.in/logo.png" alt="Rushes" onError={() => setRushesLogoFailed(true)} />}<span>THE SHOW IS YOURS</span></div>;
  if (slug === "orbit-finds") {
    return (
      <Plate className="product-plate">
        <div className="finds-visual">
          <div className="finds-query-bar">
            <span className="finds-query-label">INTENT</span>
            <code>{sampleTypo ? "alteneate for gta 6" : "alternative for google photos"}</code>
          </div>
          <div className="finds-pipeline">
            <span>{sampleTypo ? "NORMALIZED → alternative for gta 6" : "BM25 + 483KB SLM (0.15ms)"}</span>
            <span>RRF · 98.5% HIT@5 · AGPL-3.0</span>
          </div>
          <button
            type="button"
            className="sample-button finds-sample-btn"
            onClick={() => setSampleTypo(!sampleTypo)}
          >
            {sampleTypo ? "Reset sample query" : "Test typo recovery sample"}
          </button>
        </div>
      </Plate>
    );
  }
  if (slug === "observability") {
    return (
      <Plate className="product-plate">
        <div className="inspect-stack">
          <span>CRASH + FIREWALL SIGNALS</span>
          <b>↓</b>
          <span>ORBIT GUARDIAN (0.5B AI)</span>
          <b>↓</b>
          <span>PLAN-FIRST REVIEW</span>
          <b>↓</b>
          <span>VERIFIED ACTION &amp; ROLLBACK</span>
        </div>
      </Plate>
    );
  }
  return (
    <Plate className="product-plate">
      <div className="cloud-visual">
        <div className={`server-rack ${deployed ? "deployed" : ""}`}><i/><i/><i/></div>
        <div className="tunnel-line"><span>Git / Docker</span><b>→</b><span>Edge WAF + CDN</span><b>→</b><span>Live HTTPS</span></div>
        <small>{deployed ? "BOT_SHIELD_ON → CDN_ACTIVE → LIVE" : "CONTROL PLANE · SAMPLE PROBE"}</small>
        <button className="sample-button deploy-button" onClick={() => setDeployed(!deployed)}>{deployed ? "Reset probe" : "Simulate edge deploy"}</button>
      </div>
    </Plate>
  );
}

function ProductDeck() {
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => setExpanded(location.hash.startsWith("#products/") ? location.hash.split("/")[1] : null);
    sync(); window.addEventListener("hashchange", sync); return () => window.removeEventListener("hashchange", sync);
  }, []);
  const open = (slug: string) => { setExpanded(slug); history.replaceState(null, "", "#products/" + slug); };
  const close = () => { setExpanded(null); history.replaceState(null, "", "#products"); };
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && expanded) close(); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [expanded]);
  const selected = products.find((p) => p.slug === expanded);
  const PRODUCT_META_LINE: Record<string, string> = {
    "orbit-finds": "PURE TS HYBRID SEARCH · 98.5% HIT@5 · AGPL-3.0",
    cloud: "UPCOMING PAAS · FIREWALL & BOT PROTECTION · CDN · 0.5B AI",
  };
  return <>
    <div className="product-deck">{products.map((product, index) => {
      const isFlagship = product.flagship === true;
      const isTicket = product.slug === "rushes";
      return <article className={`product-card product-${product.slug} ${isFlagship ? "product-flagship" : isTicket ? "product-ticket" : "product-compact-row"}`} key={product.slug} tabIndex={0} aria-label={`${product.name} product card. Open details.`} onClick={(event) => { if ((event.target as HTMLElement).closest("button, a")) return; open(product.slug); }} onKeyDown={(event) => { if (event.target !== event.currentTarget) return; if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(product.slug); } }}>
        {isFlagship ? (
          <>
            <div className="product-card-copy">
              <div className="status-line">
                <span className="status-dot live" />
                <span className="flagship-badge">MAIN PROJECT · CURRENTLY LIVE</span>
              </div>
              <h3>{product.name}</h3>
              <p>{product.oneLiner}</p>
              {PRODUCT_META_LINE[product.slug] && <p className="flagship-specs">{PRODUCT_META_LINE[product.slug]}</p>}
              <div className="product-card-actions flagship-actions">
                {product.url && (
                  <a className="button-light flagship-primary-cta" href={product.url} target="_blank" rel="noopener noreferrer">
                    Open {product.url.replace("https://", "")} <Glyph name="arrow-up-right" className="h-4 w-4" />
                  </a>
                )}
                <button className="text-action" onClick={() => open(product.slug)}>Explore details<Glyph name="arrow-right" className="h-4 w-4" /></button>
                {product.repoUrl && (
                  <a className="text-action" href={product.repoUrl} target="_blank" rel="noopener noreferrer">GitHub<Glyph name="arrow-up-right" className="h-4 w-4" /></a>
                )}
              </div>
            </div>
            <ProductVisual slug={product.slug} />
          </>
        ) : isTicket ? (
          <>
            <div className="product-card-copy"><div className="status-line"><span className="status-dot live"/>{product.status}</div><h3>{product.name}</h3><p>{product.oneLiner}</p><div className="product-card-actions"><button className="text-action" onClick={() => open(product.slug)}>Explore {product.name}<Glyph name="arrow-right" className="h-4 w-4"/></button>{product.url && <a className="text-action" href={product.url} target="_blank" rel="noopener noreferrer">{product.url.replace("https://", "")}<Glyph name="arrow-up-right" className="h-4 w-4"/></a>}</div></div>
            <ProductVisual slug={product.slug}/>
          </>
        ) : (
          <>
            <div className="compact-row-head">
              <div className="status-line"><span className="compact-index">0{index + 1}</span><span className={product.status === "Live" ? "status-dot live" : "status-dot"}/>{product.status}</div>
              <h3>{product.name}</h3>
            </div>
            <div className="compact-row-body">
              <p>{product.oneLiner}</p>
              {PRODUCT_META_LINE[product.slug] && <span className="compact-meta-line">{PRODUCT_META_LINE[product.slug]}</span>}
            </div>
            <div className="product-card-actions compact-row-actions">
              <button className="text-action" onClick={() => open(product.slug)}>Explore<Glyph name="arrow-right" className="h-4 w-4"/></button>
              {product.url ? (
                <a className="text-action" href={product.url} target="_blank" rel="noopener noreferrer">{product.url.replace("https://", "")}<Glyph name="arrow-up-right" className="h-4 w-4"/></a>
              ) : product.repoUrl ? (
                <a className="text-action" href={product.repoUrl} target="_blank" rel="noopener noreferrer">GitHub<Glyph name="arrow-up-right" className="h-4 w-4"/></a>
              ) : null}
            </div>
          </>
        )}
      </article>;
    })}</div>
    <a className="ghost-slot" href="mailto:admin@theorbit.in?subject=New%20idea%20for%20TheOrbit" aria-label="Share a new idea with TheOrbit"><span>Next</span><span>Have a new idea for TheOrbit? Share it at admin@theorbit.in</span><span aria-hidden="true">↗</span></a>
    {selected && <div className="product-overlay" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}><section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title"><button className="close-button" onClick={close} aria-label="Close product details">×</button><p className="eyebrow">{selected.status}</p><h2 id="product-dialog-title">{selected.name}</h2><p className="dialog-lead">{selected.description}</p><ProductVisual slug={selected.slug}/>{selected.honestNote && <p className="honest-note">{selected.honestNote}</p>}{selected.howItWorks.length > 0 && <><h3>How it works</h3><ol className="steps">{selected.howItWorks.map((step) => <li key={step.step}><b>{step.label}</b><span>{step.detail}</span></li>)}</ol></>}{selected.capabilities.length > 0 && <ul className="capability-list">{selected.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>}<div className="hero-actions mt-6">{selected.url ? <a className="button-dark" href={selected.url} target="_blank" rel="noopener noreferrer">Open {selected.name} <Glyph name="arrow-up-right" className="h-4 w-4"/></a> : <span className="coming-soon">Coming soon</span>}{selected.repoUrl && <a className="button-dark" href={selected.repoUrl} target="_blank" rel="noopener noreferrer">GitHub Source <Glyph name="arrow-up-right" className="h-4 w-4"/></a>}</div></section></div>}
  </>;
}

function EnvironmentSymbol({ kind }: { kind: "vps" | "server" | "home" }) {
  if (kind === "home") return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 14 16 4l13 10v14H3z"/><rect x="9" y="17" width="14" height="8"/><path d="M12 20h2m3 0h3"/></svg>;
  if (kind === "vps") return <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="4" width="22" height="7"/><rect x="5" y="13" width="22" height="7"/><rect x="5" y="22" width="22" height="7"/><path d="M9 7h2m-2 9h2m-2 9h2M16 7h7m-7 9h7m-7 9h7"/></svg>;
  return <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="5" width="24" height="22"/><path d="M9 10h14v4H9zm0 8h14v4H9zM6.5 12h.5m-.5 8h.5"/></svg>;
}

function WhereItRuns() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const userSpin = useRef(0);
  const userTilt = useRef(0);
  const pointerDrag = useRef<{ id: number; x: number; y: number } | null>(null);
  const reduced = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const environmentRotation = useTransform(scrollYProgress, [0, 1], [-28, 332]);
  const environmentCounterRotation = useTransform(scrollYProgress, [0, 1], [28, -332]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    let frame = 0;
    let lastPaint = 0;
    let rotation = 0;
    let isVisible = false;
    const paintCurrent = () => {
      rotation = (reduced ? 0 : (performance.now() / 60000 * 360) % 360) + userSpin.current;
      drawDottedGlobe(canvas, rotation, userTilt.current);
    };
    const paint = () => {
      if (reduced) {
        paintCurrent();
        return;
      }
      const tick = (time: number) => {
        if (!isVisible) { frame = 0; return; }
        if (time - lastPaint >= 33) {
          rotation = (time / 60000 * 360) % 360 + userSpin.current;
          drawDottedGlobe(canvas, rotation, userTilt.current);
          lastPaint = time;
        }
        frame = window.requestAnimationFrame(tick);
      };
      if (!frame && isVisible) frame = window.requestAnimationFrame(tick);
    };
    paintCurrent();
    const visibility = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) paint();
      else if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: 0.01 });
    const resize = new ResizeObserver(paintCurrent);
    visibility.observe(section);
    resize.observe(canvas);
    return () => {
      visibility.disconnect();
      resize.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);
  const handleGlobePointerDown = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if ((event.pointerType === "mouse" && event.button !== 0) || pointerDrag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointerDrag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  };
  const handleGlobePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = pointerDrag.current;
    if (!drag || drag.id !== event.pointerId) return;
    userSpin.current += (event.clientX - drag.x) * 0.42;
    userTilt.current = Math.max(-55, Math.min(55, userTilt.current + (event.clientY - drag.y) * 0.24));
    drag.x = event.clientX;
    drag.y = event.clientY;
    const canvas = canvasRef.current;
    if (canvas) {
      const automaticTurn = reduced ? 0 : (performance.now() / 60000 * 360) % 360;
      drawDottedGlobe(canvas, automaticTurn + userSpin.current, userTilt.current);
    }
  };
  const handleGlobePointerUp = (event: React.PointerEvent<HTMLCanvasElement>) => {
    if (pointerDrag.current?.id === event.pointerId) pointerDrag.current = null;
  };
  const vpsOpacity = useTransform(scrollYProgress, [0.04, 0.2], [0, 1]);
  const vpsY = useTransform(scrollYProgress, [0.04, 0.2], [22, 0]);
  const serverOpacity = useTransform(scrollYProgress, [0.16, 0.34], [0, 1]);
  const serverY = useTransform(scrollYProgress, [0.16, 0.34], [22, 0]);
  const homeOpacity = useTransform(scrollYProgress, [0.28, 0.46], [0, 1]);
  const homeY = useTransform(scrollYProgress, [0.28, 0.46], [22, 0]);
  return <section ref={sectionRef} className="content-section map-section" aria-labelledby="where-it-runs-title">
    <div className="section-heading"><p className="eyebrow">YOUR ENVIRONMENTS</p><h2 id="where-it-runs-title">Where it runs</h2><p>OrbitDeck runs smoothly from personal laptops and phones (Windows, macOS, Linux, Android, iOS) to bare-metal servers, VPS, and home labs.</p></div>
    <div className="world-plate globe-stage">
      <canvas ref={canvasRef} className="globe-canvas" role="img" aria-label="Interactive three-dimensional dotted globe. Drag with a mouse or touch to spin and tilt the Earth." onPointerDown={handleGlobePointerDown} onPointerMove={handleGlobePointerMove} onPointerUp={handleGlobePointerUp} onPointerCancel={handleGlobePointerUp} />
      <motion.div className="globe-environments" aria-label="Example operating environments" style={{ rotate: reduced ? 0 : environmentRotation }}>
        <motion.div className="globe-environment globe-vps" style={{ opacity: reduced ? 1 : vpsOpacity, y: reduced ? 0 : vpsY, rotate: reduced ? 0 : environmentCounterRotation }}><EnvironmentSymbol kind="vps"/><span>VPS</span></motion.div>
        <motion.div className="globe-environment globe-server" style={{ opacity: reduced ? 1 : serverOpacity, y: reduced ? 0 : serverY, rotate: reduced ? 0 : environmentCounterRotation }}><EnvironmentSymbol kind="server"/><span>SERVER</span></motion.div>
        <motion.div className="globe-environment globe-home" style={{ opacity: reduced ? 1 : homeOpacity, y: reduced ? 0 : homeY, rotate: reduced ? 0 : environmentCounterRotation }}><EnvironmentSymbol kind="home"/><span>HOME SERVER</span></motion.div>
      </motion.div>
    </div>
  </section>;
}

function ServicesSection() {
  return (
    <section className="content-section services-section" id="services" aria-labelledby="services-title">
      <div className="section-heading">
        <p className="eyebrow">CUSTOM BUILDS &amp; SERVICES</p>
        <h2 id="services-title">We build what you need</h2>
        <p>Beyond our open-source platforms, we partner with founders and teams to design, build, and launch dependable software tailored to your exact workflow.</p>
      </div>

      <div className="services-grid">
        <article className="service-card">
          <span className="service-index">01</span>
          <h3>Custom Web &amp; SaaS Apps</h3>
          <p>Clean dashboards, customer portals, internal tools, and full web products built around how your business actually works.</p>
          <span className="service-tags">NEXT.JS · REACT · AUTH · DATA STORAGE</span>
        </article>

        <article className="service-card">
          <span className="service-index">02</span>
          <h3>APIs, Backends &amp; Workflows</h3>
          <p>Reliable backend services, third-party integrations, real-time jobs, and lightweight automation built for day-one stability.</p>
          <span className="service-tags">NODE.JS · DATABASES · QUEUES · INTEGRATIONS</span>
        </article>

        <article className="service-card">
          <span className="service-index">03</span>
          <h3>Self-Hosted Cloud &amp; Security Setups</h3>
          <p>Private server setups, reverse proxies, edge caching CDN, firewall rules, and bot protection that you fully control.</p>
          <span className="service-tags">ORBITDECK · FIREWALL · BOT PROTECTION · CDN</span>
        </article>
      </div>

      <div className="services-estimate-bar">
        <div className="services-estimate-copy">
          <strong>Clear milestones matched to your project scope</strong>
          <p>Every custom build is scoped around your real requirements, timeline, and budget — with transparent milestone estimates agreed upfront before work starts.</p>
        </div>
        <div className="services-estimate-actions">
          <a
            className="button-light"
            href="mailto:admin@theorbit.in?subject=Project%20Estimate%20Inquiry"
          >
            Request an Estimate <Glyph name="arrow-right" className="h-4 w-4" />
          </a>
          <Link className="text-action" href="/support">
            Support &amp; direct inquiry <Glyph name="arrow-up-right" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomeExperience() {
  return <>
    <Intro />
    <HomeJourney />
    <section className="content-section paper-section products-section" id="products"><div className="section-heading"><p className="eyebrow">THREE PRODUCTS · LED BY ORBIT FINDS</p><h2>Our products</h2><p>Orbit Finds and Rushes are live today, with OrbitDeck upcoming as our open-source PaaS, edge security, and lightweight AI control plane.</p></div><ProductDeck/></section>
    <ServicesSection />
    <WhereItRuns />
    <section className="cta-band"><p>Build with context.<br/><span>Keep control.</span></p><a href="mailto:admin@theorbit.in" className="button-dark">Talk to TheOrbit <Glyph name="arrow-right" className="h-4 w-4"/></a></section>
  </>;
}
