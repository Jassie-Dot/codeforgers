import type { Metadata } from "next";
import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { StaggeredHeading } from "@/components/StaggeredText";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "About",
  description:
    "About The CodeForgers — independent web development, mobile app, logo making, branding, and managed hosting studio in Ludhiana, Punjab.",
};

const PRINCIPLES = [
  {
    index: "01",
    title: "Craft Over Recycled Templates",
    body: "Every brand enters the market with its own architecture, typography, and motion language—never a swapped logo on a generic theme.",
  },
  {
    index: "02",
    title: "Self-Reliant Ownership",
    body: "Every website tier ships with a custom admin panel so your team can update banners, copy, products, or orders anytime—with 100% ownership on handover.",
  },
  {
    index: "03",
    title: "Fixed Clarity, Written Terms",
    body: "Clear INR pricing, milestone sign-offs, 30 days of post-payment tweaks, and 12 months of essential security maintenance built into our studio DNA.",
  },
  {
    index: "04",
    title: "Performance as Luxury",
    body: "True modern luxury feels instantaneous. We cap DPR, respect reduced motion, optimize mobile LCP, and engineer crisp 60fps micro-interactions.",
  },
];

const STACK = [
  "Next.js & React",
  "TypeScript",
  "Tailwind CSS",
  "Three.js / WebGL",
  "GSAP & Lenis",
  "React Native / Flutter",
  "Razorpay & UPI",
  "Custom Admin Systems",
  "Vector Identity & Print",
  "Managed Cloud & SSL",
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E4E9] pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#1B4DFF]">
              About {SITE.brand} · {SITE.location}
            </p>
            <StaggeredHeading
              as="h1"
              aboveTheFold
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0E1116] sm:text-6xl"
            >
              An independent engineering & brand foundry built for ambitious
              businesses.
            </StaggeredHeading>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-4">
            We founded {SITE.brand} to bridge the gap between cheap template
            freelancers and overpriced slow agencies—delivering studio-grade
            websites, mobile apps, logos, and brand systems at honest, fixed INR
            pricing.
          </p>
        </div>

        {/* Studio Principles Grid */}
        <section className="mt-16">
          <p className="font-mono text-xs text-[#1B4DFF]">Operating Philosophy</p>
          <div className="mt-6 grid grid-cols-1 gap-px border border-[#E2E4E9] bg-[#E2E4E9] md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.index} className="bg-[#FFFFFF] p-8 sm:p-10">
                <span className="font-mono text-xs text-[#1B4DFF]">{p.index}</span>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#0E1116]">
                  {p.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5260]">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Foundry Stack & Location Ledger */}
        <section className="mt-16 grid grid-cols-1 gap-8 border-t border-[#E2E4E9] pt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#1B4DFF]">Technical Foundry</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
              Modern tools chosen for longevity.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5260]">
              From Ludhiana, Punjab to brands across India and abroad, we build
              on battle-tested frameworks that stay fast, maintainable, and
              secure long after launch day.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px border border-[#E2E4E9] bg-[#E2E4E9] sm:grid-cols-3">
              {STACK.map((tech) => (
                <div
                  key={tech}
                  className="bg-[#FFFFFF] px-5 py-4 font-mono text-xs text-[#0E1116]"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 flex flex-wrap items-center justify-between gap-6 border border-[#E2E4E9] bg-[#FFFFFF] p-8 sm:p-12">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#0E1116] sm:text-3xl">
              Want to see how your project scopes out?
            </h2>
            <p className="mt-2 text-sm text-[#4B5260]">
              Explore fixed pricing, test our interactive Cost Estimator, or
              send your brief directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <MagneticButton href="/pricing?tab=estimator" variant="outline">
              <span>Cost Estimator</span>
            </MagneticButton>
            <MagneticButton href="/contact" variant="primary">
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}
