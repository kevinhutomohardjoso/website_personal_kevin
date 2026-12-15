import { ArrowUpRight } from "lucide-react";
import { profileData, type ProfileLink } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

function OfficialBrandLogo({ platform }: { platform: ProfileLink["platform"] }) {
  switch (platform) {
    case "whatsapp":
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path
            d="M16 3C8.82 3 3 8.82 3 16C3 18.42 3.66 20.69 4.82 22.64L3.25 28.5L9.28 26.96C11.18 28.01 13.52 28.6 16 28.6C23.18 28.6 29 22.78 29 15.6C29 8.42 23.18 3 16 3Z"
            fill="#25D366"
          />
          <path
            d="M21.48 18.67C21.18 18.52 19.71 17.8 19.44 17.7C19.16 17.6 18.96 17.55 18.76 17.85C18.56 18.15 17.99 18.82 17.81 19.02C17.64 19.22 17.46 19.25 17.16 19.1C16.86 18.95 15.9 18.64 14.76 17.62C13.87 16.83 13.27 15.85 13.1 15.55C12.92 15.25 13.08 15.09 13.23 14.94C13.36 14.81 13.53 14.59 13.68 14.42C13.83 14.24 13.88 14.12 13.98 13.92C14.08 13.72 14.03 13.54 13.95 13.39C13.88 13.24 13.28 11.77 13.03 11.17C12.79 10.59 12.54 10.67 12.36 10.66H11.79C11.59 10.66 11.27 10.74 11 11.04C10.72 11.34 9.95 12.06 9.95 13.53C9.95 15 11.02 16.43 11.17 16.63C11.32 16.83 13.28 19.85 16.28 21.15C16.99 21.46 17.55 21.64 17.98 21.78C18.7 22.01 19.35 21.98 19.87 21.9C20.45 21.81 21.65 21.17 21.9 20.47C22.15 19.77 22.15 19.17 22.08 19.05C22 18.92 21.78 18.82 21.48 18.67Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#26A5E4" />
          <path
            d="M22.4 10.3L19.9 22.1C19.7 22.9 19.2 23.1 18.5 22.7L14.7 19.9L12.9 21.6C12.7 21.8 12.5 22 12.1 22L12.4 18.1L19.5 11.7C19.8 11.4 19.4 11.3 19 11.5L10.2 17L6.4 15.8C5.6 15.6 5.6 15 6.6 14.6L21.4 8.9C22.1 8.7 22.7 9.1 22.4 10.3Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path d="M4 9.5V23.5C4 24.6 4.9 25.5 6 25.5H9V15.5L16 20.8L23 15.5V25.5H26C27.1 25.5 28 24.6 28 23.5V9.5L16 18.5L4 9.5Z" fill="#4285F4" />
          <path d="M4 9.5V23.5C4 24.6 4.9 25.5 6 25.5H9V15.5L4 11.7V9.5Z" fill="#34A853" />
          <path d="M28 9.5V23.5C28 24.6 27.1 25.5 26 25.5H23V15.5L28 11.7V9.5Z" fill="#FBBC05" />
          <path d="M23 15.5V9.5L26 7.2C27.1 6.4 28 7.2 28 8.6V11.7L23 15.5Z" fill="#EA4335" />
          <path d="M9 15.5V9.5L6 7.2C4.9 6.4 4 7.2 4 8.6V11.7L9 15.5Z" fill="#C5221F" />
          <path d="M9 9.5L16 14.8L23 9.5V15.5L16 20.8L9 15.5V9.5Z" fill="#EA4335" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0 text-[var(--color-text)]" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3C8.82 3 3 8.82 3 16C3 21.74 6.72 26.61 11.89 28.34C12.54 28.46 12.78 28.06 12.78 27.71C12.78 27.4 12.77 26.58 12.76 25.5C9.15 26.28 8.39 23.76 8.39 23.76C7.8 22.26 6.95 21.86 6.95 21.86C5.77 21.05 7.04 21.07 7.04 21.07C8.34 21.16 9.03 22.41 9.03 22.41C10.19 24.39 12.07 23.82 12.82 23.49C12.94 22.65 13.27 22.08 13.64 21.75C10.76 21.42 7.73 20.31 7.73 15.33C7.73 13.91 8.24 12.75 9.07 11.84C8.94 11.51 8.49 10.18 9.2 8.39C9.2 8.39 10.29 8.04 12.77 9.72C13.81 9.43 14.91 9.29 16.01 9.28C17.11 9.29 18.21 9.43 19.25 9.72C21.73 8.04 22.82 8.39 22.82 8.39C23.53 10.18 23.08 11.51 22.95 11.84C23.78 12.75 24.29 13.91 24.29 15.33C24.29 20.32 21.25 21.42 18.36 21.74C18.83 22.14 19.24 22.93 19.24 24.14C19.24 25.88 19.22 27.28 19.22 27.71C19.22 28.06 19.46 28.47 20.12 28.34C25.28 26.6 29 21.74 29 16C29 8.82 23.18 3 16 3Z"
            fill="currentColor"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="26" height="26" rx="7" fill="url(#igGrad)" />
          <rect x="8" y="8" width="16" height="16" rx="4.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="16" cy="16" r="3.8" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="20.8" cy="11.2" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0" aria-hidden="true">
          <path
            d="M28.5 10.2C28.2 9.1 27.3 8.2 26.2 7.9C24.2 7.4 16 7.4 16 7.4C16 7.4 7.8 7.4 5.8 7.9C4.7 8.2 3.8 9.1 3.5 10.2C3 12.2 3 16 3 16C3 16 3 19.8 3.5 21.8C3.8 22.9 4.7 23.8 5.8 24.1C7.8 24.6 16 24.6 16 24.6C16 24.6 24.2 24.6 26.2 24.1C27.3 23.8 28.2 22.9 28.5 21.8C29 19.8 29 16 29 16C29 16 29 12.2 28.5 10.2Z"
            fill="#FF0000"
          />
          <path d="M13.4 19.7V12.3L19.9 16L13.4 19.7Z" fill="#FFFFFF" />
        </svg>
      );
  }
}

export function ContactSection() {
  const directChannels = profileData.links.filter(
    (l) => l.platform === "whatsapp" || l.platform === "email"
  );
  const socialChannels = profileData.links.filter(
    (l) => l.platform !== "whatsapp" && l.platform !== "email"
  );

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)]"
    >
      <div className="mx-auto max-w-[var(--content-max)] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Editorial Invitation & Primary Action */}
        <ScrollReveal
          direction="left"
          className="lg:col-span-5 px-5 sm:px-8 py-12 sm:py-16 lg:border-r border-b lg:border-b-0 border-[var(--color-border)] flex flex-col justify-between gap-8"
        >
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                07 / Kontak
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl xl:text-5xl uppercase leading-[1.02] tracking-wide text-[var(--color-text)]"
              >
                Mari Bekerja{" "}
                <span className="text-[var(--color-primary)]">Sama</span>
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-text-muted)] max-w-md">
                Terbuka untuk posisi administrasi, pengelolaan data, monitoring
                operasional, dan koordinasi tim. Pilih saluran komunikasi yang
                paling nyaman bagi Anda.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/6281334023607"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 bg-[var(--color-primary)] text-[var(--color-primary-contrast)] text-xs font-medium uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
              >
                <span>Chat WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="mailto:kevinhutomohardjoso@gmail.com"
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] text-xs font-medium uppercase tracking-[0.16em] hover:border-[var(--color-primary)] transition-colors"
              >
                <span>Kirim Email</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Right Architectural Contact Directory */}
          <ScrollReveal
            direction="right"
            delayMs={120}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            {/* Tier 1: Direct Channels (WhatsApp & Email) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-[var(--color-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border)]">
              {directChannels.map((item) => {
                const isExternal = item.url.startsWith("http");
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group p-6 sm:p-8 flex flex-col justify-between gap-6 hover:bg-[var(--color-surface-elevated)] transition-colors min-h-[150px]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <OfficialBrandLogo platform={item.platform} />
                      <ArrowUpRight
                        className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        {item.label} Langsung
                      </div>
                      <div className="text-sm sm:text-base font-medium text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors break-all">
                        {item.displayValue}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Tier 2: Social & Platform Channels (4-col strip on desktop, 2x2 on mobile) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[var(--color-border)]">
              {socialChannels.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label}: ${item.displayValue}`}
                  className="group p-5 sm:p-6 flex flex-col justify-between gap-5 hover:bg-[var(--color-surface-elevated)] transition-colors min-h-[120px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <OfficialBrandLogo platform={item.platform} />
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <div className="text-xs font-medium text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-muted)] truncate">
                      {item.displayValue}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
    </section>
  );
}
