import { profileData } from "@/content/portfolio";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-bg)]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-[var(--content-max)] px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
        <div className="space-y-1">
          <p className="font-medium text-[var(--color-text)] uppercase tracking-wider">
            {profileData.name}
          </p>
          <p>&copy; {year} · Seluruh hak cipta dilindungi.</p>
        </div>

        <nav aria-label="Navigasi footer" className="flex flex-wrap gap-5 uppercase tracking-[0.15em]">
          <a href="#profil" className="hover:text-[var(--color-text)] transition-colors">
            Profil
          </a>
          <a href="#pengalaman" className="hover:text-[var(--color-text)] transition-colors">
            Pengalaman
          </a>
          <a href="#proyek" className="hover:text-[var(--color-text)] transition-colors">
            Proyek
          </a>
          <a href="#keahlian" className="hover:text-[var(--color-text)] transition-colors">
            Keahlian
          </a>
          <a href="#pendidikan" className="hover:text-[var(--color-text)] transition-colors">
            Pendidikan
          </a>
          <a href="#kontak" className="hover:text-[var(--color-text)] transition-colors">
            Kontak
          </a>
        </nav>
      </div>
    </footer>
  );
}
