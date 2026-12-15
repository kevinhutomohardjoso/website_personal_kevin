"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, Mail, User } from "lucide-react";
import { heroHighlights, profileData } from "@/content/portfolio";

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const [kilauActive, setKilauActive] = useState(false);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const portraitDesktopRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const y = Math.min(window.scrollY, 700);
      if (backdropRef.current) {
        backdropRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0)`;
      }
      if (portraitDesktopRef.current) {
        portraitDesktopRef.current.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const relY = e.clientY - rect.top;
        setKilauActive(relY <= rect.height * 0.55);
      }}
      onMouseLeave={() => setKilauActive(false)}
      className={`relative overflow-hidden border-b border-[var(--color-border)] ${
        kilauActive ? "hero-portfolio-active" : ""
      }`}
    >
      {/* Full-bleed Edge-to-Edge PORTFOLIO Backdrop with clean kilau sweep */}
      <div
        aria-hidden="true"
        className="select-none absolute inset-x-0 top-[2%] sm:top-[3%] lg:top-[3%] z-0 w-full overflow-hidden flex justify-center will-change-transform"
      >
        <div
          ref={backdropRef}
          className="portfolio-word font-display font-bold uppercase text-center whitespace-nowrap leading-[0.82] tracking-[-0.02em] text-[20.5vw] lg:text-[17.5vw] cursor-default"
        >
          PORTFOLIO
        </div>
      </div>

      {/* Foreground Content Layer */}
      <div className="relative z-10 pointer-events-none mx-auto max-w-[var(--content-max)] px-5 sm:px-8 pt-2 sm:pt-4 pb-10 sm:pb-14">
        {/* Mobile & Tablet Layout (< lg) */}
        <div className="lg:hidden space-y-5 pointer-events-auto">
          {/* Large Centered Portrait overlapping in front of PORTFOLIO */}
          <div className="flex justify-center">
            <div className="relative w-72 h-80 sm:w-96 sm:h-[420px] flex items-end justify-center">
              {profileData.portraitCutout && !imgError ? (
                <img
                  src={profileData.portraitCutout}
                  alt={`Foto profil ${profileData.name}`}
                  onError={() => setImgError(true)}
                  className="portrait-fade-edge w-full h-full object-contain object-bottom"
                />
              ) : (
                <div className="w-full h-full border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col items-center justify-center gap-2 text-[var(--color-text-muted)]">
                  <User className="w-12 h-12" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-widest">
                    {profileData.shortName}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <h1
                id="hero-heading-mobile"
                className="font-display font-bold text-4xl sm:text-5xl uppercase leading-[0.98] tracking-wide text-[var(--color-text)]"
              >
                Kevin Hutomo{" "}
                <span className="text-[var(--color-primary)]">Hardjoso</span>
              </h1>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {profileData.roleLabel}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--color-text-muted)] max-w-lg">
              {profileData.headline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#pengalaman"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-[var(--color-primary)] text-[var(--color-primary-contrast)] text-xs font-medium uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
              >
                <span>Lihat Pengalaman</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#kontak"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[46px] px-5 border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--color-primary)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[var(--color-border)]">
              {heroHighlights.map((item) => (
                <div key={item.value} className="min-w-0">
                  <div className="font-display text-lg sm:text-xl tracking-wide text-[var(--color-accent)] truncate">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-[var(--color-text-muted)] mt-0.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Poster Spread (>= lg): Side columns sit cleanly below PORTFOLIO baseline; Center portrait rises in front of PORTFOLIO */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-end">
          {/* Left Identity & Horizontal CTAs (4 cols) */}
          <div className="col-span-4 relative z-20 pointer-events-auto space-y-5 pb-4 pt-[15vw]">
            <div className="space-y-2">
              <h1
                id="hero-heading"
                className="font-display font-bold text-5xl xl:text-6xl uppercase leading-[0.96] tracking-wide text-[var(--color-text)]"
              >
                Kevin Hutomo
                <br />
                <span className="text-[var(--color-primary)]">Hardjoso</span>
              </h1>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-accent)]">
                {profileData.roleLabel}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              {profileData.headline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#pengalaman"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 bg-[var(--color-primary)] text-[var(--color-primary-contrast)] text-xs font-medium uppercase tracking-[0.14em] hover:opacity-90 transition-opacity"
              >
                <span>Lihat Pengalaman</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] text-xs font-medium uppercase tracking-[0.14em] hover:border-[var(--color-primary)] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </a>
            </div>
          </div>

          {/* Center Huge Pop-Up Portrait Overlapping PORTFOLIO & in front of right pillars (5 cols) */}
          <div className="col-span-5 relative z-20 pointer-events-auto flex justify-center self-end">
            <div
              ref={portraitDesktopRef}
              className="relative w-full h-[540px] xl:h-[620px] flex items-end justify-center will-change-transform"
            >
              {profileData.portraitCutout && !imgError ? (
                <img
                  src={profileData.portraitCutout}
                  alt={`Foto profil ${profileData.name}`}
                  onError={() => setImgError(true)}
                  className="portrait-fade-edge w-full h-full object-contain object-bottom transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="w-72 h-96 border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col items-center justify-center gap-3 text-[var(--color-text-muted)]">
                  <User className="w-12 h-12" aria-hidden="true" />
                  <span className="text-xs uppercase tracking-widest">
                    {profileData.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Verified Pillars cleanly behind portrait layer, without border lines */}
          <div className="col-span-3 relative z-0 pointer-events-none space-y-6 pb-4 pt-[15vw] text-right">
            {heroHighlights.map((item) => (
              <div key={item.value}>
                <div className="font-display text-2xl xl:text-3xl tracking-wide text-[var(--color-accent)]">
                  {item.value}
                </div>
                <div className="text-xs text-[var(--color-text-muted)] mt-1 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
