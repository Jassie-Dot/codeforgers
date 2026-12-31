"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { BrandMark } from "./BrandMark";
import { MagneticButton } from "./MagneticButton";
import { useScrollControl } from "./SmoothScrollProvider";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { stopScroll, startScroll } = useScrollControl();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) stopScroll();
    else startScroll();
    return () => startScroll();
  }, [mobileOpen, stopScroll, startScroll]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 ${
          scrolled
            ? "border-b border-[#E2E4E9] bg-[#F7F7F5]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        {/* Zero-JS CSS Scroll-Driven top progress hairline */}
        <div
          aria-hidden="true"
          className="reading-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#1B4DFF]"
        />

        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 focus-visible:outline-2"
          >
            <BrandMark className="h-7 w-9 transition-transform duration-200 group-hover:scale-[1.04]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-bold tracking-tight text-[#0E1116]">
                {SITE.brand}
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-wide text-[#767E8C]">
                Web · Apps · Brand Foundry
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                    active
                      ? "bg-[#0E1116] text-[#F7F7F5]"
                      : "text-[#4B5260] hover:bg-[#EFEFED] hover:text-[#0E1116]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <MagneticButton href="/contact" variant="primary" className="px-5 py-2.5 text-xs">
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E4E9] bg-white text-[#0E1116] md:hidden"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {/* Portal-mounted mobile navigation drawer so ancestor transforms never trap position: fixed */}
      {mounted && mobileOpen
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              className="fixed inset-0 z-50 flex flex-col bg-[#F7F7F5] px-6 py-5"
            >
              <div className="flex items-center justify-between border-b border-[#E2E4E9] pb-4">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-3"
                >
                  <BrandMark className="h-7 w-9" />
                  <span className="font-display text-base font-bold text-[#0E1116]">
                    {SITE.brand}
                  </span>
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E2E4E9] bg-white text-[#0E1116]"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-1 flex-col divide-y divide-[#E2E4E9]">
                {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((link, idx) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-5"
                    >
                      <span
                        className={`font-display text-2xl font-semibold tracking-tight ${
                          active ? "text-[#1B4DFF]" : "text-[#0E1116]"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-[#767E8C]">
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-[#E2E4E9] pt-5">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="tactile-press flex w-full items-center justify-center gap-2 rounded-full bg-[#0E1116] px-6 py-3.5 text-sm font-medium text-[#F7F7F5]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-center text-xs text-[#767E8C]">
                  {SITE.location} · {SITE.email}
                </p>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
