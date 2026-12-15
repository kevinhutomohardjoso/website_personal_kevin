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
              className="brand-logo-img h-8 w-auto object-contain transition-opacity group-hover:opacity-80"
            />
            <span className="hidden sm:inline text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] group-hover:text-[var(--color-text)] transition-colors">
              Portofolio Personal
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors py-2 group"
              >
                <span className="text-[var(--color-accent)] group-hover:text-[var(--color-primary)] transition-colors">
                  <NavIcon name={item.iconName} />
                </span>
                <span>{item.label}</span>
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
