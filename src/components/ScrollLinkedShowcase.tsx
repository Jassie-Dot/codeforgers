"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES } from "@/data/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollLinkedShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const total = CASE_STUDIES.length;
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ".showcase-stage",
              start: "top top",
              end: `+=${(total - 1) * 95}%`,
              pin: true,
              anticipatePin: 1,
              scrub: 0.55,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(
                  total - 1,
                  Math.round(self.progress * (total - 1))
                );
                setActiveIndex(idx);
              },
            },
          });

          tl.to(".showcase-progress-fill", { scaleX: 1, ease: "none" }, 0);
          tl.to(".showcase-active-img", { scale: 1.07, ease: "none" }, 0);
        }
      );
    },
    { scope: sectionRef }
  );

  const current = CASE_STUDIES[activeIndex] ?? CASE_STUDIES[0];

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#E2E4E9] bg-[#FFFFFF]"
    >
      {/* Desktop pinned scroll-scrubbed stage */}
      <div className="showcase-stage hidden lg:flex lg:min-h-screen lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-7xl px-8 py-16">
          <div className="flex items-end justify-between border-b border-[#E2E4E9] pb-6">
            <div>
              <p className="font-mono text-xs text-[#1B4DFF]">
                Selected Flagship Engagements
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#0E1116]">
                Engineered for speed. Dressed for permanence.
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-36 overflow-hidden bg-[#E2E4E9] h-[2px]">
                <div className="showcase-progress-fill h-full w-full origin-left scale-x-0 bg-[#1B4DFF]" />
              </div>
              <span className="font-mono text-xs tabular-nums text-[#4B5260]">
                {current.index} / 0{CASE_STUDIES.length}
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-12 items-center gap-10">
            <div className="col-span-5 flex flex-col justify-between">
              <div className="space-y-3">
                {CASE_STUDIES.map((study, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={study.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full cursor-pointer border-l-2 py-3 pl-5 text-left transition-colors duration-200 ${
                        isActive
                          ? "border-[#1B4DFF] text-[#0E1116]"
                          : "border-[#E2E4E9] text-[#767E8C] hover:border-[#0E1116] hover:text-[#4B5260]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span>{study.index} · {study.category}</span>
                        <span>{study.year}</span>
                      </div>
                      <p className="mt-1 font-display text-xl font-semibold tracking-tight">
                        {study.client}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-[#E2E4E9] pt-6">
                <p className="text-sm leading-relaxed text-[#4B5260]">
                  {current.summary}
                </p>
                <div className="mt-5 grid grid-cols-3 gap-4 border-y border-[#E2E4E9] py-4">
                  {current.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display text-xl font-semibold tabular-nums text-[#0E1116]">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#767E8C]">{m.label}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href="/work"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
                >
                  <span>Explore all case studies</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E2E4E9] bg-[#EFEFED]">
                <Image
                  key={current.id}
                  src={current.image}
                  alt={`${current.client} — ${current.title}`}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="showcase-active-img object-cover transition-opacity duration-300"
                  priority={activeIndex === 0}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#767E8C]">
                <span>{current.title}</span>
                <span className="font-mono">{current.deliverables.join(" · ")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & tablet stacked editorial layout (prevents dvh pin jumps) */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:hidden">
        <p className="font-mono text-xs text-[#1B4DFF]">Selected Work</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
          Engineered for speed. Dressed for permanence.
        </h2>
        <div className="mt-8 space-y-10">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="border-t border-[#E2E4E9] pt-6"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#E2E4E9] bg-[#EFEFED]">
                <Image
                  src={study.image}
                  alt={`${study.client} — ${study.title}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between font-mono text-xs text-[#767E8C]">
                <span>{study.index} · {study.category}</span>
                <span>{study.year}</span>
              </div>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0E1116]">
                {study.client}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5260]">
                {study.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
