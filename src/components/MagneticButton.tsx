"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "cobalt" | "outline";
  className?: string;
  disabled?: boolean;
  external?: boolean;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  external = false,
}: MagneticButtonProps) {
  const outerRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const label = labelRef.current;
    if (!outer || !label || disabled) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const xTo = gsap.quickTo(outer, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(outer, "y", { duration: 0.35, ease: "power3.out" });
    const lxTo = gsap.quickTo(label, "x", { duration: 0.35, ease: "power3.out" });
    const lyTo = gsap.quickTo(label, "y", { duration: 0.35, ease: "power3.out" });

    const reset = () => {
      xTo(0);
      yTo(0);
      lxTo(0);
      lyTo(0);
    };

    const onMove = (e: Event) => {
      const pe = e as PointerEvent;
      const r = outer.getBoundingClientRect();
      const dx = gsap.utils.clamp(-10, 10, (pe.clientX - (r.left + r.width / 2)) * 0.26);
      const dy = gsap.utils.clamp(-10, 10, (pe.clientY - (r.top + r.height / 2)) * 0.26);
      xTo(dx);
      yTo(dy);
      lxTo(dx * 0.25);
      lyTo(dy * 0.25);
    };

    outer.addEventListener("pointermove", onMove);
    outer.addEventListener("pointerleave", reset);
    outer.addEventListener("pointercancel", reset);
    outer.addEventListener("blur", reset);

    return () => {
      outer.removeEventListener("pointermove", onMove);
      outer.removeEventListener("pointerleave", reset);
      outer.removeEventListener("pointercancel", reset);
      outer.removeEventListener("blur", reset);
    };
  }, [disabled]);

  const variantStyles: Record<NonNullable<MagneticButtonProps["variant"]>, string> = {
    primary:
      "bg-[#0E1116] text-[#F7F7F5] border border-[#0E1116] hover:bg-[#1B4DFF] hover:border-[#1B4DFF]",
    cobalt:
      "bg-[#1B4DFF] text-white border border-[#1B4DFF] hover:bg-[#1238C7] hover:border-[#1238C7]",
    outline:
      "bg-[#FFFFFF] text-[#0E1116] border border-[#0E1116]/30 hover:border-[#0E1116] hover:bg-[#0E1116] hover:text-[#F7F7F5]",
  };

  const innerContent = (
    <span
      className={`tactile-press inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-tight ${variantStyles[variant]} ${className}`}
    >
      <span ref={labelRef} className="inline-flex items-center gap-2">
        {children}
      </span>
    </span>
  );

  if (href) {
    if (external) {
      return (
        <a
          ref={outerRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex cursor-pointer"
        >
          {innerContent}
        </a>
      );
    }
    return (
      <Link
        ref={outerRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className="group inline-flex cursor-pointer"
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      ref={outerRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="group inline-flex cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
    >
      {innerContent}
    </button>
  );
}
