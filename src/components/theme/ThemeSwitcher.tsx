"use client";

import { Moon, Sparkles, Sun } from "lucide-react";
import { useTheme, type ThemeMode } from "./ThemeProvider";

const THEME_ORDER: ThemeMode[] = ["light", "dark", "amoled"];

const THEME_META: Record<ThemeMode, { label: string; icon: typeof Sun }> = {
  light: { label: "Light", icon: Sun },
  dark: { label: "Dark", icon: Moon },
  amoled: { label: "AMOLED", icon: Sparkles },
};

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme, mounted } = useTheme();
  const current: ThemeMode = mounted ? theme : "dark";
  const nextIndex = (THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length;
  const nextTheme = THEME_ORDER[nextIndex];
  const { label, icon: Icon } = THEME_META[current];

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Tema saat ini ${label}. Klik untuk beralih ke ${THEME_META[nextTheme].label}`}
      title={`Tema: ${label} (Klik untuk ganti ke ${THEME_META[nextTheme].label})`}
      className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3 border border-[var(--color-border)] bg-[var(--color-surface)] text-xs uppercase tracking-wider text-[var(--color-text)] hover:border-[var(--color-primary)] transition-colors cursor-pointer"
    >
      <Icon className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
      {!compact && <span>{label}</span>}
    </button>
  );
}
