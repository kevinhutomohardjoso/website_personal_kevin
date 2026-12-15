"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { ThemeSwitcher } from "../theme/ThemeSwitcher";
import { NavIcon, type NavItem } from "./SiteHeader";

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}

export function MobileNavigation({ open, onClose, items }: MobileNavigationProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]"
      role="dialog"
      aria-modal="true"
      aria-label="Navigasi Mobile"
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--color-border)]">
        <span className="font-display text-lg tracking-widest uppercase text-[var(--color-primary)]">
          KH · Navigasi
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup menu navigasi"
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)] cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-5 py-8 flex flex-col gap-2" aria-label="Menu utama mobile">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="flex items-center gap-4 py-4 border-b border-[var(--color-border)] text-lg tracking-wide hover:text-[var(--color-primary)] transition-colors"
          >
            <span className="text-[var(--color-accent)]">
              <NavIcon name={item.iconName} className="w-5 h-5" />
            </span>
            <span className="font-medium uppercase">{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="px-5 py-6 border-t border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-between gap-4">
        <span className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
          Tema Tampilan
        </span>
        <ThemeSwitcher />
      </div>
    </div>
  );
}
