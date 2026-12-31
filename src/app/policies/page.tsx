import type { Metadata } from "next";
import React, { Suspense } from "react";
import { StaggeredHeading } from "@/components/StaggeredText";
import { PoliciesClient } from "@/components/PoliciesClient";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Policies & Privacy",
  description:
    "The CodeForgers Client Service Policies, Terms of Engagement, milestone schedule, 1-year free security maintenance rules, and Privacy Policy.",
};

export default function PoliciesPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E4E9] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#1B4DFF]">
              Effective for All New Quotations & Projects
            </p>
            <StaggeredHeading
              as="h1"
              aboveTheFold
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0E1116] sm:text-6xl"
            >
              Client Service Policies & Privacy Standards.
            </StaggeredHeading>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-4">
            Clear deliverables, transparent payment milestones, revision limits,
            and post-launch security care—governed under the jurisdiction of{" "}
            {SITE.location}.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mt-10 h-64 border border-[#E2E4E9] bg-white p-8 text-sm text-[#767E8C]">
              Loading policy monograph…
            </div>
          }
        >
          <PoliciesClient />
        </Suspense>
      </div>
    </div>
  );
}
