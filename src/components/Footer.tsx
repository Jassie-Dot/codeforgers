import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E4E9] bg-[#FFFFFF] text-[#0E1116]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-8 w-10" />
              <div>
                <p className="font-display text-lg font-bold tracking-tight">
                  {SITE.brand}
                </p>
                <p className="text-xs text-[#767E8C]">{SITE.location}</p>
              </div>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#4B5260]">
              Independent web engineering, mobile app, logo making, branding, and
              managed hosting studio. Fixed-scope clarity, bespoke craft, and
              100% ownership handover on completion.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#4B5260]">
              <a
                href={SITE.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C9CDD6] underline-offset-4 transition-colors hover:text-[#1B4DFF] hover:decoration-[#1B4DFF]"
              >
                {SITE.websiteDisplay}
              </a>
              <span className="text-[#C9CDD6]">/</span>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[#C9CDD6] underline-offset-4 transition-colors hover:text-[#1B4DFF] hover:decoration-[#1B4DFF]"
              >
                <span>WhatsApp Studio</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-xs text-[#767E8C]">Studio</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href="/" className="text-[#4B5260] hover:text-[#0E1116]">
                    Home
                  </Link>
                </li>
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#4B5260] hover:text-[#0E1116]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs text-[#767E8C]">Capabilities</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5260]">
                <li>
                  <Link href="/services#web-development" className="hover:text-[#0E1116]">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="/services#app-development" className="hover:text-[#0E1116]">
                    App Development
                  </Link>
                </li>
                <li>
                  <Link href="/services#logo-making" className="hover:text-[#0E1116]">
                    Logo Making
                  </Link>
                </li>
                <li>
                  <Link href="/services#branding" className="hover:text-[#0E1116]">
                    Brand Identity
                  </Link>
                </li>
                <li>
                  <Link href="/services#managed-hosting" className="hover:text-[#0E1116]">
                    Managed Hosting
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs text-[#767E8C]">Legal & Terms</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5260]">
                <li>
                  <Link href="/policies" className="hover:text-[#0E1116]">
                    Client Service Policies
                  </Link>
                </li>
                <li>
                  <Link href="/policies?tab=privacy" className="hover:text-[#0E1116]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/pricing?tab=estimator" className="hover:text-[#0E1116]">
                    Project Cost Estimator
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0E1116]">
                    Start a Project
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E2E4E9] pt-6 text-xs text-[#767E8C] sm:flex-row sm:items-center">
          <p>© 2026 {SITE.brand}. All rights reserved.</p>
          <p>
            Jurisdiction: Ludhiana, Punjab, India · 1-Year Free Essential Security Maintenance
          </p>
        </div>
      </div>
    </footer>
  );
}
