import { profileData } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

export function AboutSection() {
  return (
    <section
      id="profil"
      aria-labelledby="about-heading"
      className="border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-[var(--content-max)] grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Professional Profile */}
        <ScrollReveal
          direction="left"
          className="lg:col-span-7 px-5 sm:px-8 py-12 sm:py-16 space-y-5 lg:border-r border-b lg:border-b-0 border-[var(--color-border)]"
        >
          <div className="flex items-center justify-between gap-4">
            <h2
              id="about-heading"
              className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
            >
              <span className="text-[var(--color-primary)] mr-2.5">01 /</span>
              Profil Profesional
            </h2>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Ringkasan
            </span>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-muted)]">
            {profileData.summary}
          </p>
        </ScrollReveal>

        {/* Right: Editorial Quote / Principle */}
        <ScrollReveal
          direction="right"
          delayMs={120}
          className="lg:col-span-5 px-5 sm:px-8 py-12 sm:py-16 bg-[var(--color-surface)] flex flex-col justify-between gap-6"
        >
          <span
            aria-hidden="true"
            className="font-editorial text-4xl leading-none text-[var(--color-primary)]"
          >
            “
          </span>
          <blockquote className="font-editorial italic text-base sm:text-lg leading-relaxed text-[var(--color-text)]">
            {profileData.editorialQuote}
          </blockquote>
          <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
              {profileData.name}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Etos Kerja
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
