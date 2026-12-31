"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

export interface SegmentedTabItem<T extends string = string> {
  id: T;
  label: string;
  badge?: string;
}

export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: SegmentedTabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipPath, setClipPath] = useState("inset(4px 100% 4px 4px round 999px)");
  const [ready, setReady] = useState(false);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === value)
  );

  const updateClip = useCallback(() => {
    const list = listRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!list || !activeTab) return;
    const top = activeTab.offsetTop;
    const left = activeTab.offsetLeft;
    const right = list.clientWidth - (left + activeTab.offsetWidth);
    const bottom = list.clientHeight - (top + activeTab.offsetHeight);
    setClipPath(
      `inset(${Math.max(0, top)}px ${Math.max(0, right)}px ${Math.max(
        0,
        bottom
      )}px ${Math.max(0, left)}px round 999px)`
    );
    setReady(true);
  }, [activeIndex]);

  useEffect(() => {
    updateClip();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateClip);
    observer.observe(list);
    return () => observer.disconnect();
  }, [updateClip]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = items[(activeIndex + 1) % items.length];
      onChange(next.id);
      tabRefs.current[(activeIndex + 1) % items.length]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIndex = (activeIndex - 1 + items.length) % items.length;
      onChange(items[prevIndex].id);
      tabRefs.current[prevIndex]?.focus();
    }
  };

  return (
    <div className="max-w-full overflow-x-auto">
      <div
        ref={listRef}
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className="relative inline-flex flex-nowrap items-center rounded-full border border-[#E2E4E9] bg-[#EFEFED] p-1"
      >
        {/* Base inactive strip */}
        {items.map((item, idx) => {
          const isActive = item.id === value;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(item.id)}
              className="relative z-10 inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-[#4B5260] transition-colors duration-150 hover:text-[#0E1116] sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="font-mono text-[10px] opacity-75 sm:text-[11px]">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}

        {/* Clipped active duplicate strip — measures all 4 sides, zero overlap */}
        <div
          aria-hidden="true"
          style={{
            clipPath,
            transition: ready
              ? "clip-path 240ms cubic-bezier(0.23, 1, 0.32, 1)"
              : "none",
          }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-nowrap items-center bg-[#0E1116] p-1 motion-reduce:transition-none"
        >
          {items.map((item) => (
            <span
              key={item.id}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium text-[#F7F7F5] sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="font-mono text-[10px] text-[#93B4FF] sm:text-[11px]">
                  {item.badge}
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
