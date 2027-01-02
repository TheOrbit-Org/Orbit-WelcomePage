"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import BrokenGlyph from "@/components/BrokenGlyph";
import Glyph from "@/components/Glyph";
import { SITE_META } from "@content/site";

const DitherField = dynamic(() => import("@/components/DitherField"), {
  ssr: false,
});

export default function HeroNoise() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();

  // Subtle variable-font width breath on scroll (135 -> 105)
  const displayWdth = useTransform(scrollY, [0, 500], [135, 105]);
  const [wdthValue, setWdthValue] = React.useState(135);

  React.useEffect(() => {
    if (prefersReduced) return;
    return displayWdth.on("change", (latest) => {
      setWdthValue(Math.round(latest));
    });
  }, [displayWdth, prefersReduced]);

  return (
    <section
      data-surface="dark"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-[var(--line-16)] bg-[var(--ink)] pt-24 text-[var(--paper)]"
    >
      {/* Interactive halftone/dither character field */}
      <DitherField />

      {/* Hairline perimeter frame */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-col justify-between border-x border-[var(--line-08)]">
          {/* Chapter top telemetry strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line-08)] px-4 py-3 sm:px-8">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="h-2 w-2 bg-[var(--signal)]" aria-hidden="true" />
              <span className="text-[var(--paper)]">00 — NOISE</span>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-40)]">
              {SITE_META.domain} / Broken Glyph Specimen
            </p>
          </div>

          {/* Center Display Specimen */}
          <div className="px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                id="hero-heading"
                className="font-display text-[13.5vw] leading-[0.86] font-extrabold uppercase tracking-[-0.04em] text-[var(--paper)] sm:text-[10.5vw] lg:text-[116px]"
                style={{
                  fontVariationSettings: `"wdth" ${wdthValue}, "wght" 800`,
                }}
              >
                <span className="block">CONNECT</span>
                <span className="block">
                  NOIS
                  <BrokenGlyph resolvedChar="E" />
                </span>
                <span className="block">
                  TO{" "}
                  <span
                    className="font-editorial italic font-normal lowercase tracking-[-0.02em]"
                    style={{ fontVariationSettings: "normal" }}
                  >
                    cause.
                  </span>
                </span>
              </h1>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <p className="max-w-xl text-base leading-relaxed text-[var(--fg-64)] sm:text-lg lg:col-span-7">
                Observability, human-gated mail, local cloud deployment, and
                live web software — built as one coherent system where{" "}
                <span className="text-[var(--paper)]">
                  you keep your tools, your machine, and human control.
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
                <Link
                  href="/#products"
                  onClick={(e) => {
                    const el = document.getElementById("products");
                    if (el) {
                      e.preventDefault();
                      el.scrollIntoView({ behavior: "smooth", block: "start" });
                    }
                  }}
                  className="notch-sm inline-flex items-center gap-2.5 bg-[var(--paper)] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition-colors hover:bg-[var(--signal)] hover:text-[var(--paper)]"
                >
                  <span>Explore Products</span>
                  <Glyph name="arrow-down" className="h-3.5 w-3.5" />
                </Link>

                <a
                  href="#signal"
                  className="notch-sm inline-flex items-center gap-2.5 border border-[var(--line-16)] bg-[var(--ink)] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--paper)] transition-colors hover:border-[var(--paper)]"
                >
                  <span>Trace the Glitch</span>
                  <Glyph name="arrow-right" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Tabular Index Cells */}
          <div className="grid grid-cols-1 border-t border-[var(--line-08)] sm:grid-cols-3">
            <div className="border-b border-[var(--line-08)] px-4 py-4 sm:border-b-0 sm:border-r sm:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
                Principle
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--paper)]">
                {SITE_META.principle}
              </p>
            </div>

            <div className="border-b border-[var(--line-08)] px-4 py-4 sm:border-b-0 sm:border-r sm:px-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
                Ecosystem
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--paper)]">
                Orbit Finds (Live) · Rushes (Live) · OrbitDeck (Upcoming) · Bot Protection
              </p>
            </div>

            <div className="flex items-center justify-between px-4 py-4 sm:px-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-40)]">
                  Sequence
                </p>
                <p className="mt-1 font-mono text-xs text-[var(--paper)]">
                  00 Noise → 04 Proof
                </p>
              </div>
              <Glyph
                name="corrupt"
                className="h-4 w-4 text-[var(--signal)]"
                title="Unresolved signal marker"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
