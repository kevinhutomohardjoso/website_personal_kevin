# TECHNICAL SPECIFICATION

## 1. Rekomendasi stack

Rekomendasi awal untuk website portofolio statis: - Framework: Next.js
dengan App Router. - Bahasa: TypeScript. - Styling: CSS Modules atau
Tailwind CSS dengan design tokens terpusat. Pilih satu pendekatan dan
konsisten. - Motion: CSS transitions/animations terlebih dahulu; gunakan
Motion/Framer Motion hanya jika interaksi kompleks memang
membutuhkannya. - Icons: Lucide React. - Deployment: platform hosting
yang mendukung Next.js static/server deployment; keputusan hosting
menunggu pemilik. - Content: data lokal TypeScript/JSON untuk MVP; tanpa
database.

**Kebijakan:** stack ini rekomendasi, bukan keputusan yang tidak bisa
diubah. Agent harus menjelaskan trade-off sebelum mengganti stack atau
menambah dependency besar.

## 2. Prinsip arsitektur

-   Component-driven, section terpisah, data konten dipisahkan dari
    presentasi.
-   Hindari satu file komponen raksasa.
-   Theme tokens menjadi satu sumber kebenaran.
-   Konten CV disimpan dalam struktur data lokal agar mudah diperbarui.
-   Tidak ada backend pada MVP.
-   Tidak ada secret/API key di repository.
-   Semua komponen interaktif memiliki state dan fallback yang jelas.

## 3. Struktur folder yang disarankan

``` text
kevin-personal-portfolio/
├── public/
│   ├── images/
│   │   ├── kevin-portrait-original.jpg
│   │   └── kevin-portrait-cutout.png
│   ├── icons/
│   └── files/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── theme/
│   │   ├── motion/
│   │   └── sections/
│   ├── content/
│   │   └── portfolio.ts
│   ├── hooks/
│   ├── lib/
│   └── styles/
├── PRD.md
├── README.md
├── TECHNICAL_SPEC.md
├── TASKS.md
├── DATABASE.md
└── USER_FLOW.md
```

Agent boleh menyesuaikan struktur setelah menyampaikan alasan dan
meminta persetujuan jika penyesuaian mengubah arsitektur yang telah
disetujui.

## 4. Komponen utama

-   `IntroOverlay`
-   `SiteHeader`
-   `MobileNavigation`
-   `ThemeSwitcher`
-   `HeroSection`
-   `AboutSection`
-   `ExperienceTimeline`
-   `SkillsSection`
-   `EducationSection`
-   `CertificationSection`
-   `ToolsSection`
-   `ContactSection`
-   `SiteFooter`
-   `BackToTop`

Komponen dapat digabung atau dipecah jika ada alasan teknis, tetapi
perubahan struktur besar harus disampaikan terlebih dahulu.

## 5. Design tokens

Gunakan semantic tokens, bukan HEX tersebar di banyak komponen.

Contoh nama token: - `--color-bg` - `--color-surface` -
`--color-surface-elevated` - `--color-text` - `--color-text-muted` -
`--color-primary` - `--color-secondary` - `--color-accent` -
`--color-border` - `--color-focus` - `--shadow-soft` - `--radius-card` -
`--content-max` - `--space-section`

### Status palet

Palet final belum disetujui. Arah awal: ink navy, warm off-white, slate,
dan aksen hangat yang tidak terlalu jenuh. Referensi kurasi: -
https://coolors.co/ - https://www.realtimecolors.com/

Agent harus membuat minimal dua alternatif palet, menampilkan preview
untuk Light/Dark/AMOLED, memeriksa kontras, mencatat HEX, lalu meminta
persetujuan. Jangan menganggap contoh arah warna ini sebagai palet
final.

### Theme implementation

Gunakan atribut tema pada root, misalnya `data-theme="light"`,
`data-theme="dark"`, dan `data-theme="amoled"`. Semua warna komponen
mengacu pada semantic tokens. Pastikan transisi tema tidak menyebabkan
flash warna yang mencolok.

## 6. Tipografi dan ikon

-   Maksimal dua font family utama.
-   Prioritaskan keterbacaan dan lisensi penggunaan web.
-   Gunakan fallback system font.
-   Ikon UI dari Lucide: https://lucide.dev/
-   Dilarang memakai emoji untuk ikon.
-   Logo aplikasi/brand harus memakai aset resmi atau sumber dengan izin
    jelas.

## 7. Foto portrait

-   Source original disimpan terpisah dan tidak ditimpa.
-   Cutout PNG menggunakan alpha transparency.
-   Gunakan `object-fit: contain` untuk menjaga proporsi.
-   Hindari crop wajah dan rambut.
-   Sediakan background/gradient dekoratif terpisah dari aset orang.
-   Jika gambar tidak tersedia, tampilkan fallback layout yang tetap
    rapi; jangan membuat foto pengganti.

## 8. Responsif

Breakpoints awal (boleh disesuaikan melalui pengujian): - Small:
320--374 px - Mobile: 375--767 px - Tablet: 768--1023 px - Desktop: 1024
px ke atas

Uji pada 320, 360, 390, 768, 1024, dan 1440 px. Gunakan fluid typography
dan layout grid fleksibel. Jangan mengandalkan breakpoint saja untuk
mencegah overflow.

## 9. Motion

-   Utamakan transform dan opacity.
-   Gunakan IntersectionObserver untuk reveal jika dibutuhkan.
-   Welcome animation dapat dilewati.
-   Hormati `prefers-reduced-motion`.
-   Jangan menganimasikan layout/height berlebihan.
-   Jangan membuat efek yang menghambat navigasi atau pembacaan.
-   Sediakan fallback tanpa animasi.

## 10. Accessibility dan SEO

-   Semantic HTML.
-   Keyboard navigation.
-   Focus ring terlihat.
-   Kontras WCAG 2.2 AA sebagai target.
-   Alt text foto.
-   Metadata title/description.
-   Open Graph image jika aset sudah tersedia.
-   Sitemap/robots sesuai deployment.
-   Link memiliki label yang jelas.

## 11. Quality gates

Sebelum menyatakan selesai: - Lint dan typecheck. - Build production. -
Periksa console error. - Periksa tautan. - Uji semua theme. - Uji mobile
viewport. - Uji reduced motion dan keyboard. - Pastikan tidak ada data
dummy yang tertinggal. - Pastikan konten yang dipublikasikan telah
diverifikasi pemilik.

## 12. Dependency policy

Jangan menambahkan dependency baru tanpa menjelaskan: - tujuan, -
alternatif native, - ukuran/kompleksitas, - risiko maintenance, - dampak
bundle. Untuk perubahan dependency besar, minta persetujuan.
