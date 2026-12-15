"use client";

import { useState } from "react";
import { Briefcase, FolderGit2, GraduationCap, Layers, Mail, Menu, User } from "lucide-react";
import { ThemeSwitcher } from "../theme/ThemeSwitcher";
import { MobileNavigation } from "./MobileNavigation";

export interface NavItem {
  href: string;
  label: string;
  iconName: "user" | "briefcase" | "folder" | "layers" | "graduation" | "mail";
}

const NAV_ITEMS: NavItem[] = [
  { href: "#profil", label: "Profil", iconName: "user" },
  { href: "#pengalaman", label: "Pengalaman", iconName: "briefcase" },
  { href: "#proyek", label: "Proyek", iconName: "folder" },
  { href: "#keahlian", label: "Keahlian", iconName: "layers" },
  { href: "#pendidikan", label: "Pendidikan", iconName: "graduation" },
  { href: "#kontak", label: "Kontak", iconName: "mail" },
];

export function NavIcon({
  name,
  className = "w-3.5 h-3.5",
}: {
  name: NavItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "user":
      return <User className={className} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "folder":
      return <FolderGit2 className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "graduation":
      return <GraduationCap className={className} aria-hidden="true" />;
    case "mail":
      return <Mail className={className} aria-hidden="true" />;
  }
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-3 min-h-[40px] group"
            aria-label="Kembali ke awal halaman"
          >
            <img
              src="/images/kevin-logo.png"
              alt="Logo Kevin Hutomo Hardjoso"
              className="brand-logo-img h-9 w-auto object-contain transition-opacity group-hover:opacity-80 shrink-0"
            />
            <div className="hidden md:flex flex-col leading-tight gap-0.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors">
                Portofolio Kevin Hardjoso
              </span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
                by VinnArt
              </span>
            </div>
          </a>

          {/* Desktop Nav (balanced center placement & proportional icon size; mobile drawer unchanged) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex flex-1 items-center justify-center gap-2.5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className="inline-flex items-center justify-center w-10 h-10 border border-transparent hover:border-[var(--color-border)] hover:bg-[var(--color-surface)] text-[var(--color-accent)] hover:text-[var(--color-primary)] transition-all"
              >
                <NavIcon name={item.iconName} className="w-[18px] h-[18px]" />
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ThemeSwitcher />
            </div>
            <div className="sm:hidden">
              <ThemeSwitcher compact />
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={NAV_ITEMS}
      />
    </>
  );
}
