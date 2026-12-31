import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { AGENCY_DISCIPLINES, SITE } from "@/data/site";
import { StaggeredHeading } from "@/components/StaggeredText";
import { MagneticButton } from "@/components/MagneticButton";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, mobile app engineering, logo making, full brand identity, and managed hosting by The CodeForgers.",
};

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Quotation & Slot Lock",
    body: "We define exact pages, features, and integrations in writing. A 50% advance (or 40% on larger e-commerce/app builds) locks your production slot.",
  },
  {
    step: "02",
    title: "Art Direction & Identity",
    body: "Custom typography, color tokens, and layout prototypes tailored to your market—zero reused templates—with milestone sign-off.",
  },
  {
    step: "03",
    title: "Engineering & Choreography",
    body: "Clean production Next.js, mobile, or e-commerce code with custom admin panel, payment integrations, and 60fps scroll/micro-interactions.",
  },
  {
    step: "04",
    title: "Staging & 2 Revision Rounds",
    body: "Review everything on a live staging link across desktop and mobile. Up to 2 structured rounds of minor refinements before sign-off.",
  },
  {
    step: "05",
    title: "Launch, Ownership & 1-Year Care",
    body: "Upon 100% clearance, live credentials and full ownership transfer to you—backed by 30 days of free minor tweaks and 12 months of security maintenance.",
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-[#E2E4E9] pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs text-[#1B4DFF]">Agency Capabilities</p>
            <StaggeredHeading
              as="h1"
              aboveTheFold
              className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#0E1116] sm:text-6xl"
            >
              Five integrated disciplines under one roof.
            </StaggeredHeading>
          </div>
          <p className="text-sm leading-relaxed text-[#4B5260] lg:col-span-4">
            Whether you are launching your first storefront or scaling a brand
            across web, mobile, and print, {SITE.brand} handles strategy,
            design, engineering, and managed infrastructure end to end.
          </p>
        </div>

        {/* Disciplines Architectural Chapters */}
        <div className="divide-y divide-[#E2E4E9]">
          {AGENCY_DISCIPLINES.map((service) => (
            <section
              key={service.id}
              id={service.slug}
              className="grid scroll-mt-28 grid-cols-1 gap-8 py-14 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 font-mono text-xs text-[#767E8C]">
                  <span className="text-[#1B4DFF]">{service.index}</span>
                  <span>/</span>
                  <span>{service.timeline}</span>
                </div>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
                  {service.title}
                </h2>
                <p className="mt-2 font-mono text-xs font-medium text-[#0E1116]">
                  {service.pricingNote}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={
                      service.id === "web-dev"
                        ? "/pricing"
                        : `/pricing?tab=estimator&addon=${service.id}`
                    }
                    className="tactile-press inline-flex items-center gap-1.5 rounded-full bg-[#0E1116] px-5 py-2.5 text-xs font-medium text-[#F7F7F5] hover:bg-[#1B4DFF]"
                  >
                    <span>
                      {service.id === "web-dev"
                        ? "View Fixed Tiers"
                        : "Add to Estimator"}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="tactile-press inline-flex items-center gap-1.5 rounded-full border border-[#C9CDD6] bg-white px-5 py-2.5 text-xs font-medium text-[#0E1116] hover:border-[#0E1116]"
                  >
                    <span>Inquire</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-[#4B5260]">
                  {service.description}
                </p>
                <div className="mt-8 grid grid-cols-1 gap-px border border-[#E2E4E9] bg-[#E2E4E9] sm:grid-cols-2">
                  {service.deliverables.map((del) => (
                    <div
                      key={del}
                      className="flex items-start gap-3 bg-[#FFFFFF] p-5"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4DFF]" />
                      <span className="text-sm leading-relaxed text-[#0E1116]">
                        {del}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Five-Stage Studio Process */}
        <section className="mt-12 border-t border-[#E2E4E9] pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[#1B4DFF]">How We Work</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
                Structured milestones from brief to handover.
              </h2>
            </div>
            <Link
              href="/policies"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
            >
              <span>Review Engagement Terms</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px border border-[#E2E4E9] bg-[#E2E4E9] md:grid-cols-5">
            {PROCESS_STAGES.map((stage) => (
              <div key={stage.step} className="bg-[#FFFFFF] p-6">
                <span className="font-mono text-xs text-[#1B4DFF]">{stage.step}</span>
                <h3 className="mt-3 font-display text-base font-semibold text-[#0E1116]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4B5260]">
                  {stage.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border border-[#E2E4E9] bg-[#FFFFFF] p-8">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#0E1116]">
                Need a combined Web + Logo + Branding package?
              </h3>
              <p className="mt-1 text-sm text-[#4B5260]">
                Combine fixed web tiers with custom logo, branding, app, and
                hosting add-ons inside our live estimator.
              </p>
            </div>
            <MagneticButton href="/pricing?tab=estimator" variant="cobalt">
              <span>Launch Cost Estimator</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}
