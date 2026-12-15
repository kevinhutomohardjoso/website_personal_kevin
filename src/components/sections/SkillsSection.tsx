import { Check, Layers } from "lucide-react";
import { skillGroupsData } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

const GROUP_DESCRIPTIONS: Record<string, string> = {
  "skill-data-admin":
    "Pengolahan, rekapitulasi, dan penyusunan laporan data harian hingga bulanan secara akurat.",
  "skill-ops-coord":
    "Pengawasan alur operasional, koordinasi tim lapangan, dan penanganan kebutuhan konsumen.",
};

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--color-border)]"
    >
      <ScrollReveal>
        <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-12 sm:py-16 space-y-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="skills-heading"
              className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-[var(--color-text)]"
            >
              <span className="text-[var(--color-primary)] mr-2.5">04 /</span>
              Keterampilan Utama
            </h2>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Matriks Kompetensi
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
            {skillGroupsData.map((group, groupIndex) => (
              <ScrollReveal
                key={group.id}
                direction={groupIndex === 0 ? "left" : "right"}
                delayMs={groupIndex * 110}
                className="border-t-2 border-[var(--color-primary)] pt-6 space-y-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
                      Bidang 0{groupIndex + 1}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-[var(--color-text)]">
                      {group.category}
                    </h3>
                    {GROUP_DESCRIPTIONS[group.id] && (
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {GROUP_DESCRIPTIONS[group.id]}
                      </p>
                    )}
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-none text-[var(--color-border)] select-none"
                  >
                    0{groupIndex + 1}
                  </span>
                </div>

                <ul className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
                  {group.items.map((skill, idx) => (
                    <li
                      key={skill}
                      className="py-3.5 flex items-center justify-between gap-4 group hover:pl-2 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[11px] font-mono text-[var(--color-accent)] shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                          {skill}
                        </span>
                      </div>
                      <Check
                        className="w-4 h-4 text-[var(--color-border)] group-hover:text-[var(--color-primary)] transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
