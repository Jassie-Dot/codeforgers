import type { Metadata } from "next";
import React, { Suspense } from "react";
import { StaggeredHeading } from "@/components/StaggeredText";
import { PricingClient } from "@/components/PricingClient";

export const metadata: Metadata = {
  title: "Pricing & Cost Estimator",
  description:
    "Transparent fixed web development packages (₹5,999 – ₹24,999), ₹699/mo managed hosting, and live project cost estimator for Logo Making, Branding, and App Development.",
};

export default function PricingPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E4E9] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#1B4DFF]">
              Transparent Fixed Investment
            </p>
            <StaggeredHeading
              as="h1"
              aboveTheFold
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0E1116] sm:text-6xl"
            >
              Web packages & interactive agency estimator.
            </StaggeredHeading>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-4">
            Fixed one-time INR pricing for Web Development, optional ₹699/mo
            managed hosting, and custom-scope tracks for Logo Making, Branding,
            and App Development.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mt-10 h-96 border border-[#E2E4E9] bg-white p-8 text-sm text-[#767E8C]">
              Loading pricing matrix…
            </div>
          }
        >
          <PricingClient />
        </Suspense>
      </div>
    </div>
  );
}
