"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const WebGLHeroCanvas = dynamic(() => import("./WebGLHeroCanvas"), {
  ssr: false,
});

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function WebGLHeroStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const pointerRef = useRef({ x: 0.62, y: 0.42 });
  const [inView, setInView] = useState(true);
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onMq);

    const el = heroRef.current;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (el) io.observe(el);

    return () => {
      mq.removeEventListener("change", onMq);
      io.disconnect();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current.x = (e.clientX - rect.left) / Math.max(rect.width, 1);
        pointerRef.current.y = 1 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      }}
      className={`relative min-h-[100svh] overflow-hidden bg-[#F7F7F5] ${className}`}
    >
      {/* Instant SSR-safe mineral atmospheric backdrop (protects LCP before WebGL mounts) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_32%,rgba(27,77,255,0.09)_0%,rgba(232,236,244,0.55)_42%,rgba(247,247,245,1)_78%)]"
      />

      {/* Interactive light-mode WebGL shader layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <CanvasErrorBoundary>
          <WebGLHeroCanvas
            heroRef={heroRef}
            pointerRef={pointerRef}
            inView={inView}
            reduced={reduced}
          />
        </CanvasErrorBoundary>
      </div>

      {/* Subtle top-to-bottom light contrast scrim preserving crisp graphite ink legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#F7F7F5]/65 via-transparent to-[#F7F7F5]/90"
      />

      <div className="relative z-10">{children}</div>
    </section>
  );
}
