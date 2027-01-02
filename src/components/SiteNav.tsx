"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Wordmark from "@/components/Wordmark";
import Glyph from "@/components/Glyph";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { NAV_ITEMS, SITE_META } from "@content/site";
import { cn } from "@/lib/utils";

export default function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Smoothly scroll to #products or #services after cross-page navigation
  useEffect(() => {
    const hash = window.location.hash;
    if (pathname === "/" && (hash === "#products" || hash === "#services")) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }
  }, [pathname]);

  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    scrollId?: string
  ) {
    setMobileOpen(false);
    if (!scrollId) return;

    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(scrollId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `/#${scrollId}`);
      }
    } else {
      e.preventDefault();
      router.push(`/#${scrollId}`);
    }
  }

  return (
    <header className="orbit-header pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
        {/* TheOrbit wordmark */}
        <Link
          href="/"
          aria-label="TheOrbit Home"
          className={cn("pointer-events-auto notch-sm inline-flex items-center border border-[var(--line-16)] bg-[var(--ink)] px-3.5 transition-all hover:border-[var(--paper)] sm:px-5", scrolled ? "py-1" : "py-1.5")}
        >
          <Wordmark className="text-[23px] sm:text-[32px] text-[var(--paper)]" />
        </Link>

        {/* Center/Right: Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className={cn("pointer-events-auto notch-sm hidden items-center border border-[var(--line-16)] bg-[var(--ink)] p-1 transition-transform md:flex", scrolled && "scale-[.94]")}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              !item.external &&
              !item.scrollId &&
              (pathname === item.href || pathname.startsWith(`${item.href}/`));

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-64)] transition-colors hover:text-[var(--paper)]"
                >
                  <span>{item.label}</span>
                  <Glyph name="arrow-up-right" className="h-3 w-3" />
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.scrollId)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors",
                  isActive
                    ? "bg-[var(--paper)] text-[var(--ink)] font-semibold"
                    : "text-[var(--fg-64)] hover:text-[var(--paper)]"
                )}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 bg-[var(--signal)]"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Mobile Drawer Trigger (Radix Dialog) */}
        <div className="pointer-events-auto md:hidden">
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="notch-sm inline-flex h-11 w-11 items-center justify-center border border-[var(--line-16)] bg-[var(--ink)] text-[var(--paper)] transition-colors hover:border-[var(--signal)]"
              >
                <Glyph name="menu" />
              </button>
            </DialogTrigger>
            <DialogContent className="site-nav-dialog max-w-sm border-[var(--line-16)] bg-[var(--ink)] p-6">
              <DialogTitle className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-40)]">
                Navigation
              </DialogTitle>
              <DialogDescription className="sr-only">
                Site navigation links for {SITE_META.brandName}
              </DialogDescription>

              <div className="mt-5 flex flex-col border-t border-[var(--line-16)]">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    !item.external &&
                    !item.scrollId &&
                    (pathname === item.href ||
                      pathname.startsWith(`${item.href}/`));

                  if (item.external) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between border-b border-[var(--line-08)] py-4 font-mono text-xs uppercase tracking-[0.16em] text-[var(--paper)] hover:text-[var(--signal)]"
                      >
                        <span>{item.label} (GitHub)</span>
                        <Glyph name="arrow-up-right" className="h-3.5 w-3.5" />
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.scrollId)}
                      className={cn(
                        "flex items-center justify-between border-b border-[var(--line-08)] py-4 font-mono text-xs uppercase tracking-[0.16em]",
                        isActive
                          ? "text-[var(--signal)] font-semibold"
                          : "text-[var(--paper)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <Glyph name="arrow-right" className="h-3.5 w-3.5" />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="inline-flex w-full items-center justify-between border border-[var(--line-16)] px-4 py-3 font-mono text-xs text-[var(--paper)] hover:border-[var(--signal)]"
                >
                  <span>{SITE_META.email}</span>
                  <Glyph name="mail" className="h-3.5 w-3.5" />
                </a>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
