import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { WebGLHeroStage } from "@/components/WebGLHeroStage";
import { StaggeredHeading } from "@/components/StaggeredText";
import { MagneticButton } from "@/components/MagneticButton";
import { DisciplineLedger } from "@/components/DisciplineLedger";
import { ScrollLinkedShowcase } from "@/components/ScrollLinkedShowcase";
import { POLICY_SUMMARY, SITE, WEB_PACKAGES } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Bleed Light-Mode WebGL Hero */}
      <WebGLHeroStage className="flex flex-col justify-between pt-28 pb-10 sm:pt-36">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-9">
              <div className="inline-flex items-center gap-2.5 border border-[#C9CDD6] bg-white/80 px-3.5 py-1.5 text-xs font-medium text-[#0E1116] backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#1B4DFF]" />
                <span>The CodeForgers · {SITE.location}</span>
              </div>

              <StaggeredHeading
                as="h1"
                aboveTheFold
                className="mt-7 font-display text-[clamp(2.75rem,6.8vw,5.75rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-[#0E1116]"
              >
                Digital flagships forged with architectural precision.
              </StaggeredHeading>
            </div>

            <div className="lg:col-span-3 lg:pb-2">
              <p className="text-sm leading-relaxed text-[#4B5260]">
                Full-service web development, mobile apps, logo making, brand
                identity, and managed hosting—engineered to convert and built
                for 100% client ownership.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticButton href="/pricing?tab=estimator" variant="primary">
                  <span>Open Cost Estimator</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton href="/work" variant="outline">
                  <span>Selected Work</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Architectural Hero Index Strip */}
          <div className="mt-16 grid grid-cols-2 gap-px border border-[#E2E4E9] bg-[#E2E4E9] sm:mt-20 lg:grid-cols-4">
            <div className="bg-[#FFFFFF]/88 p-5 backdrop-blur-xs">
              <p className="font-mono text-[11px] text-[#767E8C]">Web Packages</p>
              <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-[#0E1116]">
                ₹5,999 – ₹24,999
              </p>
            </div>
            <div className="bg-[#FFFFFF]/88 p-5 backdrop-blur-xs">
              <p className="font-mono text-[11px] text-[#767E8C]">Full-Service Scope</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#0E1116]">
                Web · Apps · Brand · Logo
              </p>
            </div>
            <div className="bg-[#FFFFFF]/88 p-5 backdrop-blur-xs">
              <p className="font-mono text-[11px] text-[#767E8C]">Post-Launch Safety</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#0E1116]">
                1-Year Free Security Care
              </p>
            </div>
            <div className="bg-[#FFFFFF]/88 p-5 backdrop-blur-xs">
              <p className="font-mono text-[11px] text-[#767E8C]">Managed Hosting</p>
              <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-[#0E1116]">
                ₹699/mo <span className="text-xs font-normal text-[#767E8C]">1st yr</span>
              </p>
            </div>
          </div>
        </div>
      </WebGLHeroStage>

      {/* 2. Five Agency Disciplines — Swiss Hairline Ledger with Cursor Portal */}
      <DisciplineLedger />

      {/* 3. Pinned Scroll-Linked Flagship Showcase */}
      <ScrollLinkedShowcase />

      {/* 4. Architectural Pricing Ledger Preview (No Generic SaaS Boxes) */}
      <section className="border-t border-[#E2E4E9] bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-xs text-[#1B4DFF]">Transparent Fixed Pricing</p>
              <StaggeredHeading
                as="h2"
                aboveTheFold={false}
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0E1116] sm:text-5xl"
              >
                Clear investment. Zero hidden retainers.
              </StaggeredHeading>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton href="/pricing" variant="outline">
                <span>Full Pricing Matrix</span>
              </MagneticButton>
              <MagneticButton href="/pricing?tab=estimator" variant="cobalt">
                <span>Build Custom Estimate</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px border border-[#E2E4E9] bg-[#E2E4E9] md:grid-cols-2 xl:grid-cols-4">
            {WEB_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between bg-[#FFFFFF] p-7 ${
                  pkg.flagship ? "ring-1 ring-inset ring-[#1B4DFF]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#767E8C]">
                      {pkg.timeline}
                    </span>
                    {pkg.flagship ? (
                      <span className="bg-[#1B4DFF] px-2.5 py-0.5 font-mono text-[10px] font-medium text-white">
                        FLAGSHIP
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#0E1116]">
                    {pkg.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-[#0E1116]">
                      {pkg.priceDisplay}
                    </span>
                    <span className="text-xs text-[#767E8C]">{pkg.billing}</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#4B5260]">
                    {pkg.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E2E4E9] pt-5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4B5260]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4DFF]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Link
                    href={`/contact?plan=${pkg.id}`}
                    className={`tactile-press flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium ${
                      pkg.flagship
                        ? "bg-[#1B4DFF] text-white hover:bg-[#1238C7]"
                        : "border border-[#0E1116] bg-white text-[#0E1116] hover:bg-[#0E1116] hover:text-white"
                    }`}
                  >
                    <span>Select {pkg.name.split(" ")[0]} Tier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Managed Hosting + Agency Tracks Bar */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-[#E2E4E9] bg-[#FFFFFF] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-semibold text-[#0E1116]">
                Managed Hosting: ₹699 / month for 1st year
              </p>
              <p className="mt-1 text-xs text-[#4B5260]">
                Includes server hosting, SSL certificate, uptime monitoring,
                monthly backups & routine updates. Need Logo Making, Branding, or
                an App? Configure them in the Cost Estimator.
              </p>
            </div>
            <Link
              href="/pricing?tab=estimator"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
            >
              <span>Open Cost Estimator</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Client Service Policies Trust Ledger */}
      <section className="border-t border-[#E2E4E9] bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#1B4DFF]">
                <ShieldCheck className="h-4 w-4" />
                <span>Written Engagement Standards</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
                No vague promises. Every milestone in writing.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5260]">
                Before a single pixel or line of code begins, every client knows
                exact revision rounds, payment splits, 30-day tweak coverage,
                and 1-year free security maintenance.
              </p>
              <Link
                href="/policies"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
              >
                <span>Read full Client Service Policies & Privacy</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="divide-y divide-[#E2E4E9] border-y border-[#E2E4E9] lg:col-span-8">
              {POLICY_SUMMARY.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-display text-sm font-semibold text-[#0E1116] sm:col-span-4">
                    {row.area}
                  </p>
                  <p className="text-sm leading-relaxed text-[#4B5260] sm:col-span-8">
                    {row.terms}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Closing Architectural CTA Band */}
      <section className="border-t border-[#E2E4E9] bg-[#F7F7F5]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid grid-cols-1 gap-8 border border-[#E2E4E9] bg-[#FFFFFF] p-8 sm:p-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs text-[#1B4DFF]">Ready When You Are</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0E1116] sm:text-5xl">
                Let’s forge something your market remembers.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4B5260]">
                Tell us whether you need a landing page, an animated e-commerce
                storefront, a mobile app, or a full brand identity. We respond
                with a transparent milestone quote within 24 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <MagneticButton href="/contact" variant="primary">
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/pricing?tab=estimator" variant="outline">
                <span>Estimate Cost</span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
