"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Wordmark from "@/components/Wordmark";
import Glyph from "@/components/Glyph";

export default function HomeJourney() {
  const journeyRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: journeyRef, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.22 });
  const desktopX = useTransform(progress, [0, .16, .36, .58, .78, 1], ["0vw", "16vw", "15vw", "5vw", "-12vw", "0vw"]);
  const mobileX = useTransform(progress, [0, .16, .36, .58, .78, 1], ["0vw", "22vw", "32vw", "20vw", "-5vw", "0vw"]);
  const desktopY = useTransform(progress, [0, .16, .36, .58, .78, 1], ["0vh", "-5vh", "18vh", "31vh", "23vh", "0vh"]);
  const mobileY = useTransform(progress, [0, .16, .36, .58, .78, 1], ["0vh", "-1vh", "10vh", "29vh", "25vh", "0vh"]);
  const desktopLeft = useTransform(progress, [0, 1], ["55%", "3%"]);
  const desktopTop = useTransform(progress, [0, 1], ["10%", "4.5%"]);
  const desktopWidth = useTransform(progress, [0, 1], ["42%", "94%"]);
  const desktopHeight = useTransform(progress, [0, 1], ["78%", "91%"]);
  const mobileLeft = useTransform(progress, [0, 1], ["10%", "3%"]);
  const mobileTop = useTransform(progress, [0, 1], ["62%", "4.5%"]);
  const mobileWidth = useTransform(progress, [0, 1], ["80%", "94%"]);
  const mobileHeight = useTransform(progress, [0, 1], ["32%", "91%"]);
  const desktopRotate = useTransform(progress, [0, .16, .36, .58, .78, 1], [0, -7, 8, -5, 3, 0]);
  const mobileRotate = useTransform(progress, [0, .16, .36, .58, .78, 1], [0, -3, 7, -5, 2, 0]);
  const heroOpacity = useTransform(progress, [0, .18, .34], [1, 1, 0]);
  const routeLength = useTransform(progress, [.04, .72], [0, 1]);
  const routeOpacity = useTransform(progress, [0, .06, .74, .9, 1], [0, 1, 1, 0, 0]);
  const mapLength = useTransform(progress, [.42, .88], [0, 1]);
  const detailOpacity = useTransform(progress, [.56, .78], [0, 1]);
  const titleOpacity = useTransform(progress, [.22, .52], [0, 1]);
  const emblemOpacity = useTransform(progress, [0, .28, .48], [1, .8, 0]);

  const boardStyle = reduced
    ? { x: 0, y: 0, rotate: 0, left: "3%", top: "4.5%", width: "94%", height: "91%" }
    : { x: mobile ? mobileX : desktopX, y: mobile ? mobileY : desktopY, rotate: mobile ? mobileRotate : desktopRotate, left: mobile ? mobileLeft : desktopLeft, top: mobile ? mobileTop : desktopTop, width: mobile ? mobileWidth : desktopWidth, height: mobile ? mobileHeight : desktopHeight };
  const reducedHero = reduced ? { opacity: 1 } : { opacity: heroOpacity };
  const route = mobile
    ? "M500 750 C 760 670 900 720 800 850 C 700 950 390 900 500 500"
    : "M760 500 C 900 340 920 530 820 650 C 730 760 650 840 500 830 C 360 820 400 670 500 500";
  const goToProduct = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    event.preventDefault();
    window.location.hash = `products/${slug}`;
    document.getElementById("products")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };
  const goToWhatIsOrbit = (event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    if (window.location.hash !== "#what-is-orbit") {
      window.history.replaceState(null, "", "#what-is-orbit");
    }
    if (reduced) {
      boardRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
      return;
    }
    const section = journeyRef.current;
    if (!section) return;
    const endScrollY =
      section.offsetTop + Math.max(0, section.offsetHeight - window.innerHeight);
    window.scrollTo({ top: endScrollY, behavior: "smooth" });
  };
  useEffect(() => {
    if (window.location.hash !== "#what-is-orbit") return;
    const timer = window.setTimeout(() => {
      if (reduced) {
        boardRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
      const section = journeyRef.current;
      if (!section) return;
      const endScrollY =
        section.offsetTop + Math.max(0, section.offsetHeight - window.innerHeight);
      window.scrollTo({ top: endScrollY, behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [reduced]);
  return <section ref={journeyRef} id="what-is-orbit" className={`journey-scroll ${reduced ? "journey-reduced" : ""}`} aria-label="TheOrbit introduction and roadmap">
    <svg className="hero-filter-definitions" aria-hidden="true" focusable="false">
      <filter id="orbit-white-smoke" x="-18%" y="-24%" width="136%" height="148%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".011 .038" numOctaves="2" seed="17" result="smokeField" />
        <feDisplacementMap in="SourceGraphic" in2="smokeField" scale="4" xChannelSelector="R" yChannelSelector="G" result="softLetter" />
        <feGaussianBlur in="softLetter" stdDeviation=".55" result="smokeEdge" />
        <feColorMatrix in="smokeField" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .333 .333 .333 0 0" result="whiteCloud" />
        <feGaussianBlur in="whiteCloud" stdDeviation="1.8" result="softCloud" />
        <feComponentTransfer in="softCloud" result="cloudTexture"><feFuncA type="table" tableValues="0 .12 .32 .62 .78" /></feComponentTransfer>
        <feComposite in="cloudTexture" in2="SourceAlpha" operator="in" result="cloudInsideLetters" />
        <feMerge>
          <feMergeNode in="smokeEdge" />
          <feMergeNode in="cloudInsideLetters" />
        </feMerge>
      </filter>
    </svg>
    <div className="journey-pin">
      <motion.div className="journey-hero-copy" style={reducedHero}>
        <p className="eyebrow">SOFTWARE YOU RUN YOURSELF</p>
        <Wordmark className="hero-wordmark" />
        <h1>Connect <span className="noise-word">noise</span><br/>to <em className="font-script cause-accent">cause.</em></h1>
        <p className="hero-description">TheOrbit builds standalone software products — led by <strong className="hero-lead-product">Orbit Finds</strong> for plain-language open-source repository search, alongside Rushes for film discovery, observability, and local cloud deployment with people in control.</p>
        <div className="hero-actions"><a className="button-light" href="#products">Explore products ↓</a><a className="button-outline" href="#what-is-orbit" onClick={goToWhatIsOrbit}>What is TheOrbit?</a></div>
        <div className="hero-live-links">
          <a className="live-link live-link-flagship" href="https://orbitfinds.theorbit.in" target="_blank" rel="noopener noreferrer"><span className="status-dot live"/>Main project live: orbitfinds.theorbit.in <span aria-hidden="true">↗</span></a>
          <a className="live-link" href="https://rushes.theorbit.in" target="_blank" rel="noopener noreferrer"><span className="status-dot live"/>Live: rushes.theorbit.in <span aria-hidden="true">↗</span></a>
        </div>
      </motion.div>

      <motion.div ref={boardRef} className="journey-board cyan-plate" style={boardStyle}>
        <div className="journey-destination-grid" aria-hidden="true" />
        <motion.div className="journey-emblem" style={{ opacity: reduced ? 0 : emblemOpacity }} aria-hidden="true">
          <svg viewBox="0 0 400 240"><path d="M36 120H140V48H262V192H364"/><rect x="28" y="112" width="16" height="16"/><rect x="132" y="40" width="16" height="16"/><rect x="254" y="184" width="16" height="16"/><rect x="356" y="112" width="16" height="16"/><rect className="signal-node" x="132" y="112" width="16" height="16"/></svg>
          <p>INDEPENDENT PRODUCTS / SHARED PRINCIPLE</p>
        </motion.div>
        <motion.div className="journey-title" style={{ opacity: reduced ? 1 : titleOpacity }}>
          <p className="eyebrow">THEORBIT / THE SYSTEM</p>
          <h2>What is TheOrbit?</h2>
          <p>Different tools. One direction: software you can run, understand, and keep under human control.</p>
        </motion.div>
        <svg className="journey-map-paths" viewBox="0 0 1000 600" aria-hidden="true">
          <motion.path d="M94 470V505H127V525 M301 260V290H253V330 M584 470V505H632V525 M779 260V290H827V330 M920 470V505H887V525" style={reduced ? { pathLength: 1 } : { pathLength: mapLength }} />
          <motion.g className="journey-map-endpoints" style={reduced ? undefined : { opacity: detailOpacity }}><rect x="122" y="520" width="10" height="10"/><rect x="248" y="325" width="10" height="10"/><rect x="627" y="520" width="10" height="10"/><rect x="822" y="325" width="10" height="10"/><rect x="882" y="520" width="10" height="10"/></motion.g>
        </svg>
        <motion.div className="journey-nodes" style={reduced ? undefined : { opacity: detailOpacity }}>
          <div className="journey-node node-rushes"><a href="https://rushes.theorbit.in" target="_blank" rel="noopener noreferrer"><i/><span>Rushes <span aria-hidden="true">↗</span></span><small>LIVE · RUSHES.THEORBIT.IN</small><span className="journey-node-detail">Movies, trailers &amp; watchlists</span></a></div>
          <div className="journey-node node-observability"><a href="#products/observability" onClick={(event) => goToProduct(event, "observability")}><i/><span>Observability</span><small>IN DEVELOPMENT</small><span className="journey-node-detail">App errors &amp; host insight</span></a></div>
          <div className="journey-node node-finds node-finds-flagship"><a href="https://orbitfinds.theorbit.in" target="_blank" rel="noopener noreferrer"><i/><span>Orbit Finds <span aria-hidden="true">↗</span></span><small>MAIN LIVE · ORBITFINDS.THEORBIT.IN</small><span className="journey-node-detail">Intent-based open-source search</span></a></div>
          <div className="journey-node node-cloud"><a href="#products/cloud" onClick={(event) => goToProduct(event, "cloud")}><i/><span>Cloud</span><small>IN DEVELOPMENT</small><span className="journey-node-detail">Turn any device into your cloud</span></a></div>
          <div className="journey-next"><a href="mailto:admin@theorbit.in?subject=New%20idea%20for%20TheOrbit"><i/><span>Next <span aria-hidden="true">↗</span></span><small>SHARE NEW IDEAS</small><span className="journey-node-detail">admin@theorbit.in</span></a></div>
        </motion.div>
        <motion.div className="journey-principles" style={reduced ? undefined : { opacity: detailOpacity }}><span>RUN WHERE YOU CHOOSE</span><i/><span>STAY INSPECTABLE</span><i/><span>KEEP PEOPLE IN CONTROL</span></motion.div>
        <motion.p className="journey-caption" style={{ opacity: reduced ? 1 : detailOpacity }}>A roadmap of today&apos;s products and the principles they share. Future work remains open.</motion.p>
      </motion.div>

      <motion.svg className="journey-route" viewBox="0 0 1000 1000" preserveAspectRatio="none" style={{ opacity: reduced ? 0 : routeOpacity }} aria-hidden="true">
        <path d={route} className="journey-route-guide" />
        <motion.path d={route} className="journey-route-live" style={reduced ? { pathLength: 0 } : { pathLength: routeLength }} />
      </motion.svg>

      <div className="journey-progress" aria-hidden="true"><motion.span style={reduced ? { scaleX: 1 } : { scaleX: progress, transformOrigin: "left" }}/></div>
      <div className="journey-scroll-hint" aria-hidden="true">SCROLL TO FOLLOW <Glyph name="arrow-down" className="h-3.5 w-3.5"/></div>
    </div>
  </section>;
}
