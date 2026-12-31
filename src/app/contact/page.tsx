import type { Metadata } from "next";
import React, { Suspense } from "react";
import { StaggeredHeading } from "@/components/StaggeredText";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Start a web development, mobile app, logo making, branding, or managed hosting project with The CodeForgers.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E4E9] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#1B4DFF]">Start a Project</p>
            <StaggeredHeading
              as="h1"
              aboveTheFold
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0E1116] sm:text-6xl"
            >
              Tell us what you’re building.
            </StaggeredHeading>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-4">
            Share your goals across Web Development, App Development, Logo
            Making, Branding, or Managed Hosting. We’ll respond with a clear
            scope and milestone quotation within 24 hours.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mt-10 h-96 border border-[#E2E4E9] bg-white p-8 text-sm text-[#767E8C]">
              Loading project brief…
            </div>
          }
        >
          <ContactClient />
        </Suspense>
      </div>
    </div>
  );
}
