"use client";

import { useEffect, useRef } from "react";

export function ParallaxBackdrop() {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!layerRef.current) return;
      const y = window.scrollY;
      layerRef.current.style.transform = `translate3d(0, ${Math.min(y * -0.08, 0)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        ref={layerRef}
        className="absolute -inset-y-24 inset-x-0 will-change-transform"
      >
        <div className="absolute inset-0 bg-editorial-grid opacity-[0.45]" />
        <div className="absolute inset-0 bg-editorial-dots opacity-[0.18]" />
        <div
          className="ambient-drift absolute -top-20 -left-28 w-[560px] h-[560px] rounded-full blur-3xl opacity-75"
          style={{ background: "var(--color-glow)" }}
        />
        <div
          className="ambient-drift absolute top-[45%] -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-60"
          style={{
            background: "var(--color-glow-secondary)",
            animationDelay: "-6s",
          }}
        />
        <div
          className="ambient-drift absolute bottom-10 left-[20%] w-[540px] h-[440px] rounded-full blur-3xl opacity-55"
          style={{
            background: "var(--color-glow)",
            animationDelay: "-10s",
          }}
        />
      </div>
    </div>
  );
}
