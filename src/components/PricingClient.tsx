"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Check, Minus, Plus, Server, ShieldCheck } from "lucide-react";
import {
  AGENCY_DISCIPLINES,
  POLICY_SUMMARY,
  SITE,
  WEB_PACKAGES,
} from "@/data/site";
import { SegmentedTabs, type SegmentedTabItem } from "./SegmentedTabs";
import { CopyPill } from "./CopyPill";
import { MagneticButton } from "./MagneticButton";

type PricingTab = "packages" | "estimator";

const TABS: SegmentedTabItem<PricingTab>[] = [
  { id: "packages", label: "Fixed Packages" },
  { id: "estimator", label: "Cost Estimator", badge: "LIVE" },
];

const ADDON_OPTIONS = [
  {
    id: "logo-making",
    title: "Logo Making",
    subtitle: "3 original concepts, optical grids & full vector kit",
    estimate: 3999,
    tag: "Custom scope · Est.",
  },
  {
    id: "branding",
    title: "Branding & Visual Identity",
    subtitle: "Typography, palette, stationery, packaging & guidelines PDF",
    estimate: 8999,
    tag: "Custom scope · Est.",
  },
  {
    id: "app-dev",
    title: "App Development (iOS & Android)",
    subtitle: "Cross-platform mobile app, backend API & store submission",
    estimate: 29999,
    tag: "Custom scope · Est.",
  },
] as const;

function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function PricingClient() {
  const searchParams = useSearchParams();
  const initialTab: PricingTab =
    searchParams.get("tab") === "estimator" ? "estimator" : "packages";
  const initialAddon = searchParams.get("addon");

  const [tab, setTab] = useState<PricingTab>(initialTab);
  const [selectedWebId, setSelectedWebId] = useState<string>("animated-landing");
  const [selectedAddons, setSelectedAddons] = useState<string[]>(() => {
    if (
      initialAddon &&
      ADDON_OPTIONS.some((a) => a.id === initialAddon)
    ) {
      return [initialAddon];
    }
    return [];
  });
  const [includeHosting, setIncludeHosting] = useState<boolean>(
    initialAddon === "hosting"
  );
  const [extraPages, setExtraPages] = useState<number>(0);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const webPkg = WEB_PACKAGES.find((p) => p.id === selectedWebId) ?? null;
    const webTotal = webPkg ? webPkg.price : 0;
    const addonsTotal = selectedAddons.reduce((sum, id) => {
      const found = ADDON_OPTIONS.find((a) => a.id === id);
      return sum + (found?.estimate ?? 0);
    }, 0);
    const pagesTotal = extraPages * 1200;
    const oneTimeTotal = webTotal + addonsTotal + pagesTotal;

    const isLargeMilestone =
      selectedWebId === "ecommerce-normal" ||
      selectedWebId === "animated-ecommerce" ||
      selectedAddons.includes("app-dev") ||
      oneTimeTotal >= 17999;

    const milestones = isLargeMilestone
      ? [
          { label: "40% Advance to Start", amount: Math.round(oneTimeTotal * 0.4) },
          { label: "30% Design / Midpoint", amount: Math.round(oneTimeTotal * 0.3) },
          {
            label: "30% Pre-Launch Handover",
            amount:
              oneTimeTotal -
              Math.round(oneTimeTotal * 0.4) -
              Math.round(oneTimeTotal * 0.3),
          },
        ]
      : [
          { label: "50% Non-Refundable Advance", amount: Math.round(oneTimeTotal * 0.5) },
          {
            label: "50% Upon Staging Approval",
            amount: oneTimeTotal - Math.round(oneTimeTotal * 0.5),
          },
        ];

    const summaryLines = [
      `The CodeForgers — Project Estimate`,
      webPkg ? `• Web Package: ${webPkg.name} (${webPkg.priceDisplay})` : `• Web Package: None`,
      ...selectedAddons.map((id) => {
        const found = ADDON_OPTIONS.find((a) => a.id === id);
        return found ? `• Add-on: ${found.title} (Est. ${formatINR(found.estimate)})` : "";
      }),
      extraPages > 0
        ? `• Extra Pages: ${extraPages} (${formatINR(pagesTotal)})`
        : null,
      includeHosting
        ? `• Managed Hosting: ₹${SITE.managedHostingMonthly}/month (1st year)`
        : null,
      `Estimated One-Time Total: ${formatINR(oneTimeTotal)}`,
      `Milestone Split: ${milestones.map((m) => `${m.label}: ${formatINR(m.amount)}`).join(" | ")}`,
    ].filter(Boolean);

    return {
      webPkg,
      oneTimeTotal,
      milestones,
      summaryText: summaryLines.join("\n"),
    };
  }, [selectedWebId, selectedAddons, extraPages, includeHosting]);

  const customDisciplines = AGENCY_DISCIPLINES.filter(
    (d) => d.id === "logo-making" || d.id === "branding" || d.id === "app-dev"
  );

  const openEstimatorWith = (addonId?: string, hosting?: boolean) => {
    if (addonId && !selectedAddons.includes(addonId)) {
      setSelectedAddons((prev) => [...prev, addonId]);
    }
    if (hosting) setIncludeHosting(true);
    setTab("estimator");
  };

  return (
    <div className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SegmentedTabs
          items={TABS}
          value={tab}
          onChange={setTab}
          ariaLabel="Switch between Fixed Packages and Cost Estimator"
        />
        <p className="font-mono text-xs text-[#767E8C]">
          All web packages include a Free Custom Admin Panel & 1-Year Security Maintenance
        </p>
      </div>

      {tab === "packages" ? (
        <div className="mt-10 space-y-12">
          {/* Exact 4 Web Development Packages — Architectural Ledger */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-xs text-[#1B4DFF]">
                01 / Web Development Packages (Fixed One-Time INR)
              </p>
              <span className="font-mono text-xs text-[#767E8C]">
                Transparent scope · Zero hidden fees
              </span>
            </div>

            <div className="grid grid-cols-1 gap-px border border-[#E2E4E9] bg-[#E2E4E9] md:grid-cols-2 xl:grid-cols-4">
              {WEB_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between bg-[#FFFFFF] p-7 ${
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

                    <h2 className="mt-4 font-display text-xl font-semibold tracking-tight text-[#0E1116]">
                      {pkg.name}
                    </h2>
                    <div className="mt-4 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-semibold tracking-tight tabular-nums text-[#0E1116]">
                        {pkg.priceDisplay}
                      </span>
                      <span className="text-xs text-[#767E8C]">{pkg.billing}</span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#4B5260]">
                      {pkg.summary}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[#1B4DFF]">
                      {pkg.milestoneLabel}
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

                  <div className="mt-8 space-y-2 pt-2">
                    <Link
                      href={`/contact?plan=${pkg.id}`}
                      className={`tactile-press flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium ${
                        pkg.flagship
                          ? "bg-[#1B4DFF] text-white hover:bg-[#1238C7]"
                          : "bg-[#0E1116] text-white hover:bg-[#1B4DFF]"
                      }`}
                    >
                      <span>Get Started</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedWebId(pkg.id);
                        setTab("estimator");
                      }}
                      className="tactile-press flex w-full cursor-pointer items-center justify-center rounded-full border border-[#E2E4E9] bg-[#F7F7F5] px-4 py-2 text-[11px] font-medium text-[#4B5260] hover:border-[#0E1116] hover:text-[#0E1116]"
                    >
                      Customize in Estimator
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Managed Hosting Banner */}
          <div className="flex flex-col justify-between gap-6 border border-[#E2E4E9] bg-[#FFFFFF] p-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#E2E4E9] bg-[#F7F7F5] text-[#1B4DFF]">
                <Server className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] text-[#1B4DFF]">
                  02 / Optional Managed Hosting Add-On
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold tabular-nums text-[#0E1116]">
                  Managed Hosting: ₹699 / month for 1st year
                </h3>
                <p className="mt-1 text-sm text-[#4B5260]">
                  Includes server hosting, SSL certificate, uptime monitoring,
                  monthly backups & routine content updates within monthly
                  allowance.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openEstimatorWith(undefined, true)}
              className="tactile-press inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#0E1116] bg-white px-5 py-2.5 text-xs font-medium text-[#0E1116] hover:bg-[#0E1116] hover:text-white"
            >
              <span>Open Cost Estimator</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Option A: Logo Making, Branding & App Development Custom-Scope Tracks */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="font-mono text-xs text-[#1B4DFF]">
                03 / Brand, Logo & App Tracks (Custom Scope · Starting Estimates)
              </p>
              <span className="font-mono text-xs text-[#767E8C]">
                Standalone or bundled with any web tier
              </span>
            </div>

            <div className="grid grid-cols-1 gap-px border border-[#E2E4E9] bg-[#E2E4E9] md:grid-cols-3">
              {customDisciplines.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between bg-[#FFFFFF] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#767E8C]">
                      <span>{item.timeline}</span>
                      <span className="text-[#1B4DFF]">Custom Quote</span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#0E1116]">
                      {item.title}
                    </h3>
                    <p className="mt-2 font-mono text-sm font-medium tabular-nums text-[#0E1116]">
                      {item.pricingNote}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#4B5260]">
                      {item.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#E2E4E9] pt-4">
                      {item.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2 text-xs text-[#4B5260]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4DFF]" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openEstimatorWith(item.id)}
                      className="tactile-press flex-1 cursor-pointer rounded-full bg-[#0E1116] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1B4DFF]"
                    >
                      Add to Estimator
                    </button>
                    <Link
                      href={`/contact?service=${item.id}`}
                      className="tactile-press inline-flex items-center justify-center rounded-full border border-[#C9CDD6] px-4 py-2.5 text-xs font-medium text-[#0E1116] hover:border-[#0E1116]"
                    >
                      Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Interactive Cost Estimator */
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {/* Step 1: Web Base */}
            <div className="border border-[#E2E4E9] bg-[#FFFFFF] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#1B4DFF]">
                Step 01 · Base Web Development Package
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedWebId("none")}
                  className={`tactile-press cursor-pointer border p-4 text-left ${
                    selectedWebId === "none"
                      ? "border-[#1B4DFF] bg-[#1B4DFF]/[0.04]"
                      : "border-[#E2E4E9] bg-white hover:border-[#0E1116]"
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-[#0E1116]">
                    No Website (Brand / App Only)
                  </p>
                  <p className="mt-1 font-mono text-xs tabular-nums text-[#767E8C]">
                    ₹0
                  </p>
                </button>
                {WEB_PACKAGES.map((pkg) => {
                  const active = selectedWebId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedWebId(pkg.id)}
                      className={`tactile-press cursor-pointer border p-4 text-left ${
                        active
                          ? "border-[#1B4DFF] bg-[#1B4DFF]/[0.04]"
                          : "border-[#E2E4E9] bg-white hover:border-[#0E1116]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display text-sm font-semibold text-[#0E1116]">
                          {pkg.name}
                        </p>
                        {pkg.flagship ? (
                          <span className="font-mono text-[10px] text-[#1B4DFF]">
                            FLAGSHIP
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 font-mono text-xs font-medium tabular-nums text-[#4B5260]">
                        {pkg.priceDisplay} · {pkg.timeline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Agency Disciplines & Hosting */}
            <div className="border border-[#E2E4E9] bg-[#FFFFFF] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#1B4DFF]">
                Step 02 · Logo, Branding, App & Managed Hosting
              </p>
              <div className="mt-5 space-y-3">
                {ADDON_OPTIONS.map((addon) => {
                  const active = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={active}
                      className={`tactile-press flex w-full cursor-pointer items-center justify-between gap-4 border p-4 text-left ${
                        active
                          ? "border-[#1B4DFF] bg-[#1B4DFF]/[0.04]"
                          : "border-[#E2E4E9] bg-white hover:border-[#0E1116]"
                      }`}
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#0E1116]">
                          {addon.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#4B5260]">
                          {addon.subtitle}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-mono text-sm font-medium tabular-nums text-[#0E1116]">
                          +{formatINR(addon.estimate)}
                        </p>
                        <p className="font-mono text-[10px] text-[#767E8C]">
                          {addon.tag}
                        </p>
                      </div>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setIncludeHosting((v) => !v)}
                  aria-pressed={includeHosting}
                  className={`tactile-press flex w-full cursor-pointer items-center justify-between gap-4 border p-4 text-left ${
                    includeHosting
                      ? "border-[#1B4DFF] bg-[#1B4DFF]/[0.04]"
                      : "border-[#E2E4E9] bg-white hover:border-[#0E1116]"
                  }`}
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-[#0E1116]">
                      Managed Hosting (1st Year Plan)
                    </p>
                    <p className="mt-0.5 text-xs text-[#4B5260]">
                      Server hosting, SSL, uptime monitoring, monthly backups &
                      content updates
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-mono text-sm font-medium tabular-nums text-[#0E1116]">
                      ₹699/mo
                    </p>
                    <p className="font-mono text-[10px] text-[#767E8C]">
                      Optional monthly
                    </p>
                  </div>
                </button>
              </div>

              {/* Extra pages stepper */}
              <div className="mt-6 flex items-center justify-between border-t border-[#E2E4E9] pt-5">
                <div>
                  <p className="font-display text-sm font-semibold text-[#0E1116]">
                    Additional Custom Pages
                  </p>
                  <p className="text-xs text-[#4B5260]">
                    ₹1,200 per extra bespoke page beyond base package scope
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease extra pages"
                    onClick={() => setExtraPages((p) => Math.max(0, p - 1))}
                    className="tactile-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C9CDD6] bg-white text-[#0E1116]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center font-mono text-sm font-semibold tabular-nums">
                    {extraPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase extra pages"
                    onClick={() => setExtraPages((p) => Math.min(10, p + 1))}
                    className="tactile-press inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C9CDD6] bg-white text-[#0E1116]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Live Estimate Receipt */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 border border-[#0E1116] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#E2E4E9] pb-4">
                <p className="font-mono text-xs text-[#1B4DFF]">
                  Live Project Estimate
                </p>
                <CopyPill
                  textToCopy={calculation.summaryText}
                  label="Copy Breakdown"
                  copiedLabel="Estimate Copied"
                />
              </div>

              <div className="mt-6">
                <p className="text-xs text-[#767E8C]">Estimated One-Time Investment</p>
                <p className="mt-1 font-display text-5xl font-semibold tracking-tight tabular-nums text-[#0E1116]">
                  {formatINR(calculation.oneTimeTotal)}
                </p>
                {includeHosting ? (
                  <p className="mt-2 font-mono text-xs text-[#1B4DFF]">
                    + ₹{SITE.managedHostingMonthly}/month Managed Hosting (1st year)
                  </p>
                ) : null}
              </div>

              {/* Automatic Policy Milestone Split */}
              <div className="mt-6 border-y border-[#E2E4E9] py-5">
                <p className="font-mono text-[11px] text-[#767E8C]">
                  Milestone Schedule (Per Studio Policy)
                </p>
                <div className="mt-3 space-y-2.5">
                  {calculation.milestones.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-[#4B5260]">{m.label}</span>
                      <span className="font-mono font-semibold tabular-nums text-[#0E1116]">
                        {formatINR(m.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-xs text-[#4B5260]">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1B4DFF]" />
                  <span>Up to 2 revision rounds + 30 days free minor tweaks</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1B4DFF]" />
                  <span>1-year free essential security maintenance included</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1B4DFF]" />
                  <span>100% ownership & credentials upon full clearance</span>
                </li>
              </ul>

              <div className="mt-7 space-y-3">
                <MagneticButton
                  href={`/contact?plan=${selectedWebId}&estimate=${calculation.oneTimeTotal}${
                    includeHosting ? "&hosting=1" : ""
                  }`}
                  variant="cobalt"
                  className="w-full"
                >
                  <span>Lock Slot & Send Brief</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <a
                  href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                    calculation.summaryText
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press flex w-full items-center justify-center gap-2 rounded-full border border-[#C9CDD6] bg-[#F7F7F5] px-5 py-3 text-xs font-medium text-[#0E1116] hover:border-[#0E1116]"
                >
                  <span>Send Directly on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[#767E8C]">
                Final quotation confirms exact scope for custom Logo, Branding,
                or App Development modules.{" "}
                <Link
                  href="/policies"
                  className="underline underline-offset-2 hover:text-[#0E1116]"
                >
                  Read Service Policies
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Policy Guarantee Ledger */}
      <div className="mt-16 border border-[#E2E4E9] bg-[#FFFFFF] p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E4E9] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs text-[#1B4DFF]">Standard Engagement Terms</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#0E1116]">
              Every package is backed by our written service policy.
            </h3>
          </div>
          <Link
            href="/policies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
          >
            <span>Read Full 10-Clause Policy</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {POLICY_SUMMARY.map((item) => (
            <div key={item.area}>
              <p className="font-display text-sm font-semibold text-[#0E1116]">
                {item.area}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5260]">
                {item.terms}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
