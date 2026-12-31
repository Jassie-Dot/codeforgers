"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, X } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "@/data/site";
import { SegmentedTabs, type SegmentedTabItem } from "./SegmentedTabs";
import { useScrollControl } from "./SmoothScrollProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type WorkFilter = "All" | "Web Dev" | "App Dev" | "Branding & Logo";

const FILTER_TABS: SegmentedTabItem<WorkFilter>[] = [
  { id: "All", label: "All Work", badge: `0${CASE_STUDIES.length}` },
  { id: "Web Dev", label: "Web Dev" },
  { id: "App Dev", label: "App Dev" },
  { id: "Branding & Logo", label: "Branding & Logo" },
];

export function WorkGalleryClient() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [mounted, setMounted] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const { stopScroll, startScroll } = useScrollControl();

  const filtered =
    filter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((s) => s.category === filter);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (activeStudy) {
      stopScroll();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setActiveStudy(null);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        startScroll();
      };
    } else {
      startScroll();
    }
  }, [activeStudy, stopScroll, startScroll]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cards = gsap.utils.toArray<HTMLElement>(".work-card");
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: reduced ? 0 : 18 },
        {
          opacity: 1,
          y: 0,
          duration: reduced ? 0.15 : 0.45,
          stagger: reduced ? 0 : { amount: 0.24, from: "start" },
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    },
    { scope: gridRef, dependencies: [filter] }
  );

  return (
    <>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <SegmentedTabs
          items={FILTER_TABS}
          value={filter}
          onChange={setFilter}
          ariaLabel="Filter case studies by discipline"
        />
        <p className="font-mono text-xs text-[#767E8C]">
          Showing {filtered.length} flagship{" "}
          {filtered.length === 1 ? "engagement" : "engagements"}
        </p>
      </div>

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2"
      >
        {filtered.map((study) => (
          <article
            key={study.id}
            className="work-card group flex flex-col border border-[#E2E4E9] bg-[#FFFFFF]"
          >
            <button
              type="button"
              onClick={() => setActiveStudy(study)}
              className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#E2E4E9] bg-[#EFEFED] text-left"
            >
              <Image
                src={study.image}
                alt={`${study.client} — ${study.title}`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
              />
            </button>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-[#767E8C]">
                  <span>
                    {study.index} · {study.category}
                  </span>
                  <span>
                    {study.location} · {study.year}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#0E1116]">
                  {study.client}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#4B5260]">
                  {study.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5260]">
                  {study.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E2E4E9] pt-5">
                <div className="grid grid-cols-3 gap-4">
                  {study.metrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-display text-lg font-semibold tabular-nums text-[#0E1116]">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-[#767E8C]">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveStudy(study)}
                    className="tactile-press inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
                  >
                    <span>Inspect Case Dossier</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <Link
                    href={`/contact?service=${
                      study.category === "App Dev"
                        ? "app-dev"
                        : study.category === "Branding & Logo"
                          ? "branding"
                          : "web-dev"
                    }`}
                    className="text-xs font-medium text-[#767E8C] underline underline-offset-4 hover:text-[#0E1116]"
                  >
                    Request similar build
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Case Study Inspection Modal via createPortal (never trapped by transforms; locks Lenis) */}
      {mounted && activeStudy
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeStudy.client} case study`}
              onClick={() => setActiveStudy(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1116]/45 p-4 backdrop-blur-xs sm:p-8"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#E2E4E9] bg-[#FFFFFF]"
              >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E4E9] bg-[#FFFFFF]/95 px-6 py-4 backdrop-blur-xs">
                  <div className="font-mono text-xs text-[#767E8C]">
                    {activeStudy.index} · {activeStudy.category} · {activeStudy.year}
                  </div>
                  <button
                    type="button"
                    aria-label="Close case study"
                    onClick={() => setActiveStudy(null)}
                    className="tactile-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E2E4E9] bg-[#F7F7F5] text-[#0E1116]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="relative aspect-[16/9] w-full border-b border-[#E2E4E9] bg-[#EFEFED]">
                  <Image
                    src={activeStudy.image}
                    alt={activeStudy.title}
                    fill
                    sizes="(min-width: 768px) 768px, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
                    {activeStudy.client}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#1B4DFF]">
                    {activeStudy.title}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 border-y border-[#E2E4E9] py-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-xs text-[#767E8C]">Challenge</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
                        {activeStudy.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[#767E8C]">Outcome</p>
                      <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
                        {activeStudy.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeStudy.deliverables.map((d) => (
                      <span
                        key={d}
                        className="border border-[#E2E4E9] bg-[#F7F7F5] px-3 py-1 font-mono text-xs text-[#0E1116]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E4E9] pt-6">
                    <span className="text-xs text-[#767E8C]">
                      Want this level of craft for your business?
                    </span>
                    <Link
                      href="/pricing?tab=estimator"
                      onClick={() => setActiveStudy(null)}
                      className="tactile-press inline-flex items-center gap-2 rounded-full bg-[#0E1116] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#1B4DFF]"
                    >
                      <span>Estimate Similar Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
