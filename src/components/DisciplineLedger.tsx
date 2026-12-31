"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AGENCY_DISCIPLINES, CASE_STUDIES } from "@/data/site";

export function DisciplineLedger() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [mounted, setMounted] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setFinePointer(mq.matches && !reduced.matches);

    const onScroll = () => setHoveredIdx(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const previewImages = [
    CASE_STUDIES[0].image,
    CASE_STUDIES[1].image,
    CASE_STUDIES[2].image,
    CASE_STUDIES[2].image,
    CASE_STUDIES[3].image,
  ];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || !previewRef.current) return;
    const x = Math.min(window.innerWidth - 290, e.clientX + 26);
    const y = Math.min(window.innerHeight - 200, Math.max(24, e.clientY - 90));
    previewRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHoveredIdx(null)}
      className="border-t border-[#E2E4E9] bg-[#F7F7F5]"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-[#1B4DFF]">Five Core Disciplines</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0E1116] sm:text-5xl">
              One studio for brand, code, app & uptime.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-5">
            No fragmented freelancers. We forge your logo and visual identity,
            engineer your web or mobile product, and run managed hosting under
            one accountable roof in Ludhiana.
          </p>
        </div>

        <div className="mt-14 border-t border-[#E2E4E9]">
          {AGENCY_DISCIPLINES.map((item, idx) => (
            <Link
              key={item.id}
              href={`/services#${item.slug}`}
              onPointerEnter={() => setHoveredIdx(idx)}
              className="hover-hairline-shift group grid grid-cols-1 gap-4 border-b border-[#E2E4E9] py-7 transition-colors hover:bg-white sm:px-4 md:grid-cols-12 md:items-center"
            >
              <span className="font-mono text-xs text-[#767E8C] md:col-span-1">
                {item.index}
              </span>
              <div className="md:col-span-4">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0E1116] transition-colors group-hover:text-[#1B4DFF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#767E8C]">{item.tagline}</p>
              </div>
              <p className="text-sm leading-relaxed text-[#4B5260] md:col-span-4">
                {item.description}
              </p>
              <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-5">
                <span className="font-mono text-xs tabular-nums text-[#0E1116]">
                  {item.pricingNote}
                </span>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E4E9] bg-white text-[#0E1116] transition-colors group-hover:border-[#1B4DFF] group-hover:bg-[#1B4DFF] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Cursor-tracked floating preview portal mounted to document.body */}
      {mounted && finePointer
        ? createPortal(
            <div
              ref={previewRef}
              aria-hidden="true"
              style={{
                opacity: hoveredIdx !== null ? 1 : 0,
                transition: "opacity 180ms cubic-bezier(0.23, 1, 0.32, 1)",
              }}
              className="pointer-events-none fixed top-0 left-0 z-50 h-44 w-64 overflow-hidden border border-[#C9CDD6] bg-white shadow-xl"
            >
              {hoveredIdx !== null ? (
                <Image
                  src={previewImages[hoveredIdx] ?? previewImages[0]}
                  alt=""
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              ) : null}
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
