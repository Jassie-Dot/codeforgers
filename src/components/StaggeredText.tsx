"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export function StaggeredHeading({
  as: Tag = "h1",
  children,
  className = "",
  aboveTheFold = true,
  delay = 0,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  children: React.ReactNode;
  className?: string;
  aboveTheFold?: boolean;
  delay?: number;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          standard: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const reduced = Boolean(context.conditions?.reduce);
          let cancelled = false;

          const runSplit = contextSafe?.(() => {
            if (cancelled || !wrapRef.current) return;
            const target = wrapRef.current.querySelector("[data-split-target]");
            if (!target) return;

            SplitText.create(target, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              autoSplit: true,
              aria: "auto",
              onSplit(self) {
                self.masks?.forEach((mask) =>
                  mask.classList.add("split-line-mask")
                );

                return gsap.from(self.lines, {
                  yPercent: reduced ? 0 : 108,
                  opacity: 0,
                  duration: reduced ? 0.16 : 0.72,
                  delay: reduced ? 0 : delay,
                  stagger: reduced ? 0 : 0.075,
                  ease: "power3.out",
                  clearProps: "transform",
                  ...(aboveTheFold
                    ? {}
                    : {
                        scrollTrigger: {
                          trigger: wrapRef.current,
                          start: "top 86%",
                          once: true,
                        },
                      }),
                });
              },
            });
          });

          if (typeof document !== "undefined" && document.fonts?.ready) {
            document.fonts.ready.then(() => runSplit?.());
          } else {
            runSplit?.();
          }

          return () => {
            cancelled = true;
          };
        }
      );
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef}>
      <Tag data-split-target="" className={className}>
        {children}
      </Tag>
    </div>
  );
}
