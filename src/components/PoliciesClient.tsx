"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Printer } from "lucide-react";
import {
  POLICY_SUMMARY,
  PRIVACY_POLICY_CLAUSES,
  SERVICE_POLICY_CLAUSES,
  SITE,
} from "@/data/site";
import { SegmentedTabs, type SegmentedTabItem } from "./SegmentedTabs";
import { CopyPill } from "./CopyPill";

type PolicyTab = "service-terms" | "privacy";

const POLICY_TABS: SegmentedTabItem<PolicyTab>[] = [
  { id: "service-terms", label: "Service Policies", badge: "10" },
  { id: "privacy", label: "Privacy Policy", badge: "04" },
];

export function PoliciesClient() {
  const searchParams = useSearchParams();
  const initialTab: PolicyTab =
    searchParams.get("tab") === "privacy" ? "privacy" : "service-terms";
  const [tab, setTab] = useState<PolicyTab>(initialTab);

  const clauses =
    tab === "service-terms" ? SERVICE_POLICY_CLAUSES : PRIVACY_POLICY_CLAUSES;

  const acknowledgementText =
    "I have read and agree to The CodeForgers' Client Service Policies & Terms of Engagement.";

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedTabs
          items={POLICY_TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="Switch between Client Service Policies and Privacy Policy"
        />
        <button
          type="button"
          onClick={() => window.print()}
          className="tactile-press inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2E4E9] bg-white px-4 py-2 text-xs font-medium text-[#0E1116] hover:border-[#0E1116] print:hidden"
        >
          <Printer className="h-3.5 w-3.5 text-[#4B5260]" />
          <span>Print / Save PDF</span>
        </button>
      </div>

      {tab === "service-terms" ? (
        <div className="mt-10">
          {/* Intro Statement */}
          <div className="border-l-4 border-[#1B4DFF] bg-[#FFFFFF] p-6 sm:p-8 border-y border-r border-y-[#E2E4E9] border-r-[#E2E4E9]">
            <p className="font-mono text-xs text-[#1B4DFF]">
              THE CODEFORGERS · WEB DEVELOPMENT STUDIO · {SITE.location.toUpperCase()}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#0E1116]">
              By approving a quotation, paying the project advance, or proceeding
              with onboarding, the client agrees to the policies below. These
              terms establish clear deliverables, timelines, payment milestones,
              and post-launch support boundaries before work begins.
            </p>
          </div>

          {/* Standard Terms Summary Table */}
          <div className="mt-8 overflow-hidden border border-[#E2E4E9] bg-[#FFFFFF]">
            <div className="grid grid-cols-12 bg-[#0E1116] px-6 py-3.5 font-mono text-xs font-medium text-[#F7F7F5]">
              <div className="col-span-4">Key Policy Area</div>
              <div className="col-span-8">Standard Terms</div>
            </div>
            <div className="divide-y divide-[#E2E4E9]">
              {POLICY_SUMMARY.map((row) => (
                <div
                  key={row.area}
                  className="grid grid-cols-1 gap-2 px-6 py-4 text-sm sm:grid-cols-12 sm:gap-6"
                >
                  <div className="font-display font-semibold text-[#0E1116] sm:col-span-4">
                    {row.area}
                  </div>
                  <div className="leading-relaxed text-[#4B5260] sm:col-span-8">
                    {row.terms}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 border-l-4 border-[#1B4DFF] border-y border-r border-y-[#E2E4E9] border-r-[#E2E4E9] bg-[#FFFFFF] p-6 sm:p-8">
          <p className="font-mono text-xs text-[#1B4DFF]">
            THE CODEFORGERS · DATA & PRIVACY STANDARDS
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#0E1116]">
            We collect only the information needed to scope, deliver, and
            maintain your digital products. We never sell client contact lists,
            credentials, or creative assets.
          </p>
        </div>
      )}

      {/* Sticky Chapter Index + Detailed Clauses */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-4 lg:block print:hidden">
          <div className="sticky top-24 border border-[#E2E4E9] bg-[#FFFFFF] p-6">
            <p className="font-mono text-xs text-[#767E8C]">Document Index</p>
            <nav aria-label="Policy sections" className="mt-4 space-y-2">
              {clauses.map((clause) => (
                <a
                  key={clause.id}
                  href={`#${clause.id}`}
                  className="flex items-start gap-3 py-1.5 text-xs text-[#4B5260] transition-colors hover:text-[#1B4DFF]"
                >
                  <span className="font-mono text-[#1B4DFF]">{clause.number}</span>
                  <span>{clause.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="space-y-8 lg:col-span-8">
          {clauses.map((clause) => (
            <section
              key={clause.id}
              id={clause.id}
              className="scroll-mt-28 border border-[#E2E4E9] bg-[#FFFFFF] p-6 sm:p-8"
            >
              <div className="flex items-baseline gap-3 border-b border-[#E2E4E9] pb-4">
                <span className="font-mono text-sm font-medium text-[#1B4DFF]">
                  {clause.number}.
                </span>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#0E1116]">
                  {clause.title}
                </h2>
              </div>

              <ul className="mt-5 space-y-4">
                {clause.items.map((item) => (
                  <li key={item.lead} className="text-sm leading-relaxed text-[#4B5260]">
                    <strong className="font-semibold text-[#0E1116]">
                      {item.lead}:
                    </strong>{" "}
                    {item.body}
                    {item.subItems ? (
                      <ul className="mt-3 space-y-2 border-l-2 border-[#E2E4E9] pl-4 text-xs leading-relaxed text-[#4B5260]">
                        {item.subItems.map((sub) => (
                          <li key={sub}>{sub}</li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Client Acknowledgement & Acceptance Block (Matches Page 4 of PDF) */}
          {tab === "service-terms" ? (
            <section className="border border-[#0E1116] bg-[#FFFFFF] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#1B4DFF]">
                Client Acknowledgement & Acceptance
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#0E1116]">
                Before project kickoff, confirm digitally via email, WhatsApp, or
                our project brief form:
              </h3>
              <blockquote className="mt-4 border-l-2 border-[#0E1116] bg-[#F7F7F5] px-5 py-4 text-sm font-medium text-[#0E1116]">
                “{acknowledgementText}”
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <CopyPill
                  textToCopy={acknowledgementText}
                  label="Copy Acceptance Statement"
                  copiedLabel="Statement Copied"
                />
                <Link
                  href="/contact"
                  className="tactile-press inline-flex items-center gap-1.5 rounded-full bg-[#0E1116] px-5 py-2 text-xs font-medium text-white hover:bg-[#1B4DFF]"
                >
                  <span>Proceed to Onboarding Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
