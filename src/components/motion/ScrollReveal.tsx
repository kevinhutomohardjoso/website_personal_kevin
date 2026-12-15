"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealDirection = "up" | "left" | "right" | "scale";

export function ScrollReveal({
  children,
  className = "",
  direction = "up",
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    let rafId = 0;
    const checkPosition = () => {
      rafId = 0;
      if (!ref.current) return false;
      const rect = ref.current.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.98) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "60px 0px 60px 0px" }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          if (checkPosition()) {
            observer.disconnect();
            window.removeEventListener("scroll", onScrollOrResize);
            window.removeEventListener("resize", onScrollOrResize);
          }
        });
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    const idleCheckTimer = window.setTimeout(onScrollOrResize, 5000);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.clearTimeout(idleCheckTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [visible]);

  const dirClass = `reveal-${direction}`;

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-section ${dirClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
