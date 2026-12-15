import { Award } from "lucide-react";
import { certificationData } from "@/content/portfolio";
import { ScrollReveal } from "../motion/ScrollReveal";

export function CertificationSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Award
          className="w-5 h-5 text-[var(--color-accent)] shrink-0"
          aria-hidden="true"
        />
        <h3 className="font-display text-xl uppercase tracking-wider text-[var(--color-text)]">
          Sertifikasi
        </h3>
      </div>

      <ScrollReveal>
        <div className="border-t border-[var(--color-border)] divide-y divide-[var(--color-border)]">
          {certificationData.map((cert) => (
            <div key={cert.id} className="py-5 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-sm sm:text-base font-semibold text-[var(--color-text)]">
                  {cert.name}
                </h4>
                <span className="text-xs uppercase tracking-[0.16em] text-[var(--color-primary)]">
                  Tersertifikasi
                </span>
              </div>
              {cert.issuer && (
                <p className="text-xs sm:text-sm text-[var(--color-text-muted)]">
                  {cert.issuer}
                </p>
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
