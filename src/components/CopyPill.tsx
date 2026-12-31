"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyPill({
  textToCopy,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
}: {
  textToCopy: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [blurring, setBlurring] = useState(false);
  const timerRef = useRef<number | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (blurTimerRef.current) clearTimeout(blurTimerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch {
      // Clipboard fallback for non-secure contexts
      const ta = document.createElement("textarea");
      ta.value = textToCopy;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setBlurring(true);
    blurTimerRef.current = window.setTimeout(() => {
      setCopied(true);
      setBlurring(false);
    }, 80);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setBlurring(true);
      blurTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        setBlurring(false);
      }, 80);
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`tactile-press inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E2E4E9] bg-white px-4 py-2 text-xs font-medium text-[#0E1116] hover:border-[#0E1116] ${className}`}
    >
      <span
        style={{
          filter: blurring ? "blur(2px)" : "blur(0px)",
          opacity: blurring ? 0.65 : 1,
          transition: "filter 160ms ease, opacity 160ms ease",
        }}
        className="inline-flex items-center gap-1.5"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#1B4DFF]" />
            <span>{copiedLabel}</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#4B5260]" />
            <span>{label}</span>
          </>
        )}
      </span>
    </button>
  );
}
