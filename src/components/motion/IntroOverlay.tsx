"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Briefcase, FileSpreadsheet, User } from "lucide-react";

export function IntroOverlay() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  const dismiss = () => {
    setFading(true);
    window.setTimeout(() => setVisible(false), 1000);
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 3800);
    const hideTimer = window.setTimeout(() => setVisible(false), 4850);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Animasi pembuka portofolio"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg)] px-6 transition-all duration-1000 ease-out ${
        fading ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Subtle grid behind intro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-[0.4]"
      />

      <div className="relative z-10 max-w-lg w-full space-y-6 text-center">
        {/* 3 Sequential Circular Icons (inspired by reference opening) */}
        <div className="flex items-center justify-center gap-4">
          <span
            style={{ animationDelay: "200ms" }}
            className="intro-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
          >
            <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
          </span>
          <span
            style={{ animationDelay: "480ms" }}
            className="intro-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--color-primary)] bg-[var(--color-surface)] text-[var(--color-primary)]"
          >
            <User className="w-5 h-5" aria-hidden="true" />
          </span>
          <span
            style={{ animationDelay: "760ms" }}
            className="intro-icon-pop inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent)]"
          >
            <Briefcase className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>

        {/* Staggered Two-Line Opening Title */}
        <div className="space-y-1.5">
          <p
            style={{ animationDelay: "1050ms" }}
            className="intro-text-up font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
          >
            Selamat Datang di
          </p>
          <h2
            style={{ animationDelay: "1350ms" }}
            className="intro-text-up font-display font-bold text-4xl sm:text-5xl uppercase tracking-wide text-[var(--color-primary)]"
          >
            Portofolio Kevin
          </h2>
        </div>

        {/* Animated Accent Line + Subtitle */}
        <div className="h-px w-full bg-[var(--color-border)] relative overflow-hidden">
          <div
            style={{ animationDelay: "1600ms" }}
            className="intro-line-anim absolute inset-y-0 left-0 w-full bg-[var(--color-primary)]"
          />
        </div>

        <p
          style={{ animationDelay: "1900ms" }}
          className="intro-text-up text-xs uppercase tracking-[0.22em] text-[var(--color-text-muted)]"
        >
          Administrasi · Pengelolaan Data · Operasional
        </p>
      </div>

      <button
        type="button"
        onClick={dismiss}
        className="relative z-10 mt-10 inline-flex items-center gap-2 min-h-[44px] px-5 border border-[var(--color-border)] bg-[var(--color-surface)] text-xs uppercase tracking-widest text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:border-[var(--color-primary)] transition-colors cursor-pointer"
      >
        <span>Lewati Intro</span>
        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
