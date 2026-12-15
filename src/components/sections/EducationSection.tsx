import { GraduationCap } from "lucide-react";
import { educationData } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

export function EducationSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <GraduationCap
          className="w-5 h-5 text-[var(--color-accent)] shrink-0"
          aria-hidden="true"
        />
        <h3 className="font-display text-xl uppercase tracking-wider text-[var(--color-text)]">
          Pendidikan
        </h3>
      </div>

      <ScrollReveal>
        <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
          {educationData.map((edu) => (
            <div key={edu.id} className="py-5 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm sm:text-base font-semibold text-[var(--color-text)]">
                  {edu.institution}
                </h4>
                <span className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">
                  {edu.periodLabel}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                {edu.qualification}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
