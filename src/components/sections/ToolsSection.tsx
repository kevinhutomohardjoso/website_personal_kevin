"use client";

import { useState } from "react";
import { softwareToolsData, type SoftwareToolItem } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

const BRAND_IMAGE_URLS: Partial<Record<SoftwareToolItem["brandKey"], string>> = {
  excel: "https://img.icons8.com/color/96/microsoft-excel-2019--v1.png",
  word: "https://img.icons8.com/color/96/microsoft-word-2019--v2.png",
  sheets: "https://img.icons8.com/color/96/google-sheets.png",
  forms: "/images/google-forms-logo.png",
  illustrator: "/images/illustrator-logo.png",
  coreldraw: "https://img.icons8.com/color/96/coreldraw.png",
  antigravity: "/images/antigravity-logo.png",
};

function FallbackSvgIcon({ brandKey }: { brandKey: SoftwareToolItem["brandKey"] }) {
  switch (brandKey) {
    case "illustrator":
      return (
        <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="28" height="28" rx="6.5" fill="#330000" />
          <path
            d="M14.3 21.8L13.1 18.2H9L7.8 21.8H5.4L9.7 9.8H12.5L16.8 21.8H14.3ZM9.6 16.2H12.5L11.05 11.8L9.6 16.2Z"
            fill="#FF9A00"
          />
          <rect x="18.7" y="13" width="2.3" height="8.8" rx="0.4" fill="#FF9A00" />
          <circle cx="19.85" cy="10.2" r="1.35" fill="#FF9A00" />
        </svg>
      );
    case "vercel":
      return (
        <svg
          viewBox="0 0 32 32"
          className="w-9 h-9 shrink-0 text-[var(--color-text)]"
          aria-hidden="true"
        >
          <path d="M16 5L28 26H4L16 5Z" fill="currentColor" />
        </svg>
      );
    case "antigravity":
      return (
        <svg viewBox="0 0 32 32" className="w-10 h-10 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="agIdeGrad" x1="10%" y1="90%" x2="90%" y2="10%">
              <stop offset="0%" stopColor="#3186FF" />
              <stop offset="35%" stopColor="#00B95C" />
              <stop offset="68%" stopColor="#FFE432" />
              <stop offset="100%" stopColor="#FC413D" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="6.5" fill="#141518" />
          <path
            d="M16 7.5C13.6 7.5 12.1 10.6 10.6 14.8C9.2 18.7 7.8 22.3 6.5 23.6C6.1 24 6.4 24.5 7 24.5C9.2 24.5 10.7 22.4 12.4 18.5C13.7 15.6 14.8 14 16 14C17.2 14 18.3 15.6 19.6 18.5C21.3 22.4 22.8 24.5 25 24.5C25.6 24.5 25.9 24 25.5 23.6C24.2 22.3 22.8 18.7 21.4 14.8C19.9 10.6 18.4 7.5 16 7.5Z"
            fill="url(#agIdeGrad)"
          />
        </svg>
      );
    default:
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-10 h-10 shrink-0 border border-[var(--color-border)] bg-[var(--color-surface-elevated)] font-display text-sm uppercase text-[var(--color-accent)]"
        >
          {brandKey.slice(0, 2)}
        </span>
      );
  }
}

function ToolBrandIcon({
  brandKey,
  name,
}: {
  brandKey: SoftwareToolItem["brandKey"];
  name: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const iconUrl = BRAND_IMAGE_URLS[brandKey];

  if (!iconUrl || imgFailed) {
    return <FallbackSvgIcon brandKey={brandKey} />;
  }

  return (
    <img
      src={iconUrl}
      alt={`Logo ${name}`}
      width={40}
      height={40}
      onError={() => setImgFailed(true)}
      className={`w-10 h-10 shrink-0 object-contain ${
        brandKey === "antigravity" ? "rounded-lg" : ""
      }`}
    />
  );
}

const CATEGORIES: SoftwareToolItem["category"][] = [
  "Data, Dokumen & Formulir",
  "Desain, Web & Pengembangan",
];

export function ToolsSection() {
  return (
    <section
      id="perangkat-lunak"
      aria-labelledby="tools-heading"
      className="border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-12 sm:py-16 space-y-10">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="tools-heading"
            className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
          >
            <span className="text-[var(--color-primary)] mr-2.5">06 /</span>
            Perangkat Lunak
          </h2>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Kategori Alat Kerja
          </span>
        </div>

        <div className="space-y-10">
          {CATEGORIES.map((category) => {
            const items = softwareToolsData.filter((t) => t.category === category);
            return (
              <div key={category} className="space-y-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)] border-b border-[var(--color-border)] pb-2.5">
                  {category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {items.map((tool, idx) => (
                    <ScrollReveal
                      key={tool.id}
                      direction="scale"
                      delayMs={idx * 80}
                      className="group flex items-center gap-4 p-4 border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)] transition-colors"
                    >
                      <div className="transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:rotate-3">
                        <ToolBrandIcon brandKey={tool.brandKey} name={tool.name} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-[var(--color-text)] truncate">
                          {tool.name}
                        </h4>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                          {tool.role}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
