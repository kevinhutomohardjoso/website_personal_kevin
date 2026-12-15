"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experienceData } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

export function ExperienceTimeline() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [experienceData[0]?.id ?? ""]: true,
    [experienceData[1]?.id ?? ""]: true,
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="pengalaman"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--color-border)]"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-12 sm:py-16 space-y-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="experience-heading"
              className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
            >
              <span className="text-[var(--color-primary)] mr-2.5">02 /</span>
              Rekam Jejak Kerja
            </h2>
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              2020 — Sekarang
            </span>
          </div>

          <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
            {experienceData.map((item, idx) => {
              const isOpen = Boolean(openIds[item.id]);
              const panelId = `exp-panel-${item.id}`;

              return (
                <ScrollReveal key={item.id} direction="up" delayMs={idx * 90}>
                  <article className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left grid grid-cols-12 gap-3 sm:gap-6 items-start sm:items-center group cursor-pointer min-h-[44px]"
                  >
                    <div className="col-span-2 sm:col-span-1 font-display text-2xl sm:text-3xl leading-none text-[var(--color-primary)]">
                      {item.indexLabel}
                    </div>

                    <div className="col-span-8 sm:col-span-7 space-y-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-semibold tracking-wide text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                        {item.company}
                      </p>
                      <p className="sm:hidden text-xs uppercase tracking-[0.14em] text-[var(--color-accent)] pt-0.5">
                        {item.periodLabel}
                      </p>
                    </div>

                    <div className="hidden sm:block sm:col-span-3 text-right text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">
                      {item.periodLabel}
                    </div>

                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      <span className="inline-flex items-center justify-center w-9 h-9 border border-[var(--color-border)] text-[var(--color-text-muted)] group-hover:border-[var(--color-primary)] group-hover:text-[var(--color-text)] transition-colors">
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      className="mt-4 pl-0 sm:pl-[8.333%] pr-0 sm:pr-10"
                    >
                      <ul className="border-l border-[var(--color-primary)] pl-4 sm:pl-6 space-y-2 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {item.description.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
