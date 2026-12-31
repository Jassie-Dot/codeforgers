import type { Metadata } from "next";
import React from "react";
import { StaggeredHeading } from "@/components/StaggeredText";
import { WorkGalleryClient } from "@/components/WorkGalleryClient";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected web development, mobile app, logo making, and brand identity case studies crafted by The CodeForgers.",
};

export default function WorkPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E4E9] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#1B4DFF]">Selected Engagements</p>
            <StaggeredHeading
              as="h1"
              aboveTheFold
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0E1116] sm:text-6xl"
            >
              Built for measurable conversion and tactile polish.
            </StaggeredHeading>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-4">
            Representative showcase engagements across animated e-commerce,
            cross-platform mobile apps, logo craft, and architectural web
            systems.
          </p>
        </div>

        <WorkGalleryClient />
      </div>
    </div>
  );
}
