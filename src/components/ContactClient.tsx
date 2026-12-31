"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageSquare } from "lucide-react";
import { AGENCY_DISCIPLINES, SITE, WEB_PACKAGES } from "@/data/site";
import { CopyPill } from "./CopyPill";
import { MagneticButton } from "./MagneticButton";

export function ContactClient() {
  const searchParams = useSearchParams();
  const presetPlan = searchParams.get("plan") ?? "";
  const presetService = searchParams.get("service") ?? "";
  const presetEstimate = searchParams.get("estimate") ?? "";
  const presetHosting = searchParams.get("hosting") === "1";

  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    const initial: string[] = [];
    if (presetPlan && presetPlan !== "none") initial.push("web-dev");
    if (presetService && AGENCY_DISCIPLINES.some((d) => d.id === presetService)) {
      if (!initial.includes(presetService)) initial.push(presetService);
    }
    if (presetHosting && !initial.includes("hosting")) initial.push("hosting");
    return initial.length ? initial : ["web-dev"];
  });

  const [webPackage, setWebPackage] = useState<string>(
    WEB_PACKAGES.some((p) => p.id === presetPlan) ? presetPlan : "animated-landing"
  );
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brief, setBrief] = useState(
    presetEstimate
      ? `Interested in a configured project (Estimator approx. ₹${Number(
          presetEstimate
        ).toLocaleString("en-IN")}${
          presetHosting ? " + ₹699/mo Managed Hosting" : ""
        }).`
      : ""
  );
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formattedMessage = [
    `New Project Inquiry — ${SITE.brand}`,
    `Name: ${name || "N/A"}`,
    `Business / Brand: ${business || "N/A"}`,
    `Email: ${email || "N/A"}`,
    `WhatsApp / Phone: ${phone || "N/A"}`,
    `Services: ${selectedServices
      .map((id) => AGENCY_DISCIPLINES.find((d) => d.id === id)?.title ?? id)
      .join(", ")}`,
    selectedServices.includes("web-dev")
      ? `Web Package: ${
          WEB_PACKAGES.find((p) => p.id === webPackage)?.name ?? webPackage
        }`
      : null,
    `Brief: ${brief || "Not provided"}`,
    `Policy Confirmation: Agreed to The CodeForgers Client Service Policies & Terms of Engagement.`,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
  };

  return (
    <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Studio Direct Channels */}
      <aside className="space-y-6 lg:col-span-4">
        <div className="border border-[#E2E4E9] bg-[#FFFFFF] p-6">
          <p className="font-mono text-xs text-[#1B4DFF]">Direct Channels</p>
          <div className="mt-5 space-y-5">
            <div className="border-b border-[#E2E4E9] pb-4">
              <div className="flex items-center gap-2 text-xs text-[#767E8C]">
                <Mail className="h-3.5 w-3.5" />
                <span>Studio Email</span>
              </div>
              <p className="mt-1 font-display text-base font-semibold text-[#0E1116]">
                {SITE.email}
              </p>
              <div className="mt-3">
                <CopyPill textToCopy={SITE.email} label="Copy Email" />
              </div>
            </div>

            <div className="border-b border-[#E2E4E9] pb-4">
              <div className="flex items-center gap-2 text-xs text-[#767E8C]">
                <MessageSquare className="h-3.5 w-3.5" />
                <span>WhatsApp Desk</span>
              </div>
              <p className="mt-1 font-display text-base font-semibold tabular-nums text-[#0E1116]">
                {SITE.phoneDisplay}
              </p>
              <a
                href={`https://wa.me/${SITE.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#1B4DFF] hover:text-[#1238C7]"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-[#767E8C]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Studio Location</span>
              </div>
              <p className="mt-1 font-display text-base font-semibold text-[#0E1116]">
                {SITE.location}
              </p>
              <p className="mt-1 text-xs text-[#4B5260]">
                Serving clients across India & worldwide. Typical quotation
                turnaround: under 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="border border-[#E2E4E9] bg-[#FFFFFF] p-6">
          <p className="font-mono text-xs text-[#767E8C]">Need numbers first?</p>
          <p className="mt-2 text-sm text-[#4B5260]">
            Calculate your exact milestone breakdown and add-ons live before
            booking.
          </p>
          <Link
            href="/pricing?tab=estimator"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4DFF] hover:text-[#1238C7]"
          >
            <span>Open Cost Estimator</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </aside>

      {/* Project Inquiry Form */}
      <div className="lg:col-span-8">
        {submitted ? (
          <div className="border border-[#1B4DFF] bg-[#FFFFFF] p-8 sm:p-10">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[#1B4DFF]">
              <CheckCircle2 className="h-4 w-4" />
              <span>Project Brief Ready</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0E1116]">
              Thank you, {name || "partner"}. Your studio brief is compiled.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5260]">
              For fastest kickoff, send your compiled brief straight to our
              WhatsApp desk or copy it for email—we reply within 24 hours with a
              formal written quotation.
            </p>

            <pre className="mt-6 overflow-x-auto border border-[#E2E4E9] bg-[#F7F7F5] p-5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[#0E1116]">
              {formattedMessage}
            </pre>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <MagneticButton
                href={`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
                  formattedMessage
                )}`}
                external
                variant="cobalt"
              >
                <span>Send Brief on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <CopyPill
                textToCopy={formattedMessage}
                label="Copy Brief"
                copiedLabel="Brief Copied"
              />
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="cursor-pointer text-xs font-medium text-[#767E8C] underline underline-offset-4 hover:text-[#0E1116]"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="border border-[#E2E4E9] bg-[#FFFFFF] p-6 sm:p-10"
          >
            <div>
              <p className="font-mono text-xs text-[#1B4DFF]">
                01 · What Are We Forging?
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {AGENCY_DISCIPLINES.map((service) => {
                  const active = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      aria-pressed={active}
                      className={`tactile-press cursor-pointer rounded-full border px-4 py-2 text-xs font-medium ${
                        active
                          ? "border-[#0E1116] bg-[#0E1116] text-white"
                          : "border-[#C9CDD6] bg-white text-[#4B5260] hover:border-[#0E1116] hover:text-[#0E1116]"
                      }`}
                    >
                      {service.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedServices.includes("web-dev") ? (
              <div className="mt-8 border-t border-[#E2E4E9] pt-6">
                <label
                  htmlFor="web-tier"
                  className="block font-mono text-xs text-[#1B4DFF]"
                >
                  02 · Preferred Web Package Tier
                </label>
                <select
                  id="web-tier"
                  value={webPackage}
                  onChange={(e) => setWebPackage(e.target.value)}
                  className="mt-3 w-full border border-[#C9CDD6] bg-[#F7F7F5] px-4 py-3 text-sm text-[#0E1116] focus:border-[#1B4DFF] focus:outline-none"
                >
                  {WEB_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} — {pkg.priceDisplay} ({pkg.billing})
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className="mt-8 border-t border-[#E2E4E9] pt-6">
              <p className="font-mono text-xs text-[#1B4DFF]">
                03 · Your Contact & Project Details
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cf-name"
                    className="block text-xs font-medium text-[#0E1116]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="cf-name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Arjun Gill"
                    className="mt-1.5 w-full border border-[#C9CDD6] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#0E1116] placeholder:text-[#767E8C] focus:border-[#1B4DFF] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-business"
                    className="block text-xs font-medium text-[#0E1116]"
                  >
                    Business / Brand Name
                  </label>
                  <input
                    id="cf-business"
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. Verve Loom Atelier"
                    className="mt-1.5 w-full border border-[#C9CDD6] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#0E1116] placeholder:text-[#767E8C] focus:border-[#1B4DFF] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-email"
                    className="block text-xs font-medium text-[#0E1116]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="cf-email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@brand.com"
                    className="mt-1.5 w-full border border-[#C9CDD6] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#0E1116] placeholder:text-[#767E8C] focus:border-[#1B4DFF] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cf-phone"
                    className="block text-xs font-medium text-[#0E1116]"
                  >
                    WhatsApp / Phone Number *
                  </label>
                  <input
                    id="cf-phone"
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full border border-[#C9CDD6] bg-[#F7F7F5] px-4 py-2.5 text-sm text-[#0E1116] placeholder:text-[#767E8C] focus:border-[#1B4DFF] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="cf-brief"
                  className="block text-xs font-medium text-[#0E1116]"
                >
                  Project Goals, Reference Links & Timeline
                </label>
                <textarea
                  id="cf-brief"
                  rows={4}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Tell us about your business, key features needed, and target launch date…"
                  className="mt-1.5 w-full border border-[#C9CDD6] bg-[#F7F7F5] px-4 py-3 text-sm text-[#0E1116] placeholder:text-[#767E8C] focus:border-[#1B4DFF] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Client Service Policy Acceptance Checkbox */}
            <div className="mt-6 border border-[#E2E4E9] bg-[#F7F7F5] p-4">
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#4B5260]">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#1B4DFF]"
                />
                <span>
                  I have read and agree to{" "}
                  <Link
                    href="/policies"
                    className="font-medium text-[#0E1116] underline underline-offset-2 hover:text-[#1B4DFF]"
                  >
                    The CodeForgers’ Client Service Policies & Terms of Engagement
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/policies?tab=privacy"
                    className="font-medium text-[#0E1116] underline underline-offset-2 hover:text-[#1B4DFF]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#767E8C]">
                50% advance locks your slot only after written quotation approval.
              </p>
              <MagneticButton
                type="submit"
                variant="primary"
                disabled={!agreed}
              >
                <span>Generate Project Brief</span>
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
