# DATA MODEL / DATABASE

## 1. Keputusan MVP

MVP tidak membutuhkan database. Konten portofolio disimpan sebagai data
lokal TypeScript atau JSON agar: - mudah diperbarui, - tidak membutuhkan
server database, - tidak mengumpulkan data pribadi pengunjung, - biaya
dan kompleksitas operasional tetap rendah.

Database baru dipertimbangkan jika pemilik menyetujui CMS, admin panel,
blog, atau fitur yang benar-benar memerlukan penyimpanan dinamis.

## 2. Entitas konten

### Profile

-   `name`: string
-   `headline`: string
-   `summary`: string
-   `portraitOriginal`: path \| null
-   `portraitCutout`: path \| null
-   `locationPublic`: string \| null
-   `email`: string \| null
-   `phone`: string \| null
-   `links`: array of approved public links

### Experience

-   `id`: string
-   `company`: string
-   `role`: string
-   `periodLabel`: string
-   `startDate`: optional ISO date
-   `endDate`: optional ISO date \| null
-   `description`: array of strings
-   `sortOrder`: number

### Skill

-   `id`: string
-   `name`: string
-   `category`: string
-   `sortOrder`: number
-   `proficiency`: optional; do not show unless verified by owner

### Education

-   `id`: string
-   `institution`: string
-   `qualification`: string
-   `periodLabel`: string

### Certification

-   `id`: string
-   `name`: string
-   `issuer`: optional string
-   `dateLabel`: optional string
-   `credentialUrl`: optional URL

### SoftwareTool

-   `id`: string
-   `name`: string
-   `iconSource`: string
-   `officialAssetUrl`: optional URL

## 3. Data integrity

-   Jangan membuat data kontak.
-   Jangan menambahkan tingkat kemahiran berbentuk angka tanpa
    konfirmasi.
-   Jangan mengubah nama jabatan, perusahaan, atau periode kerja tanpa
    konfirmasi.
-   Jangan membuat pencapaian terukur yang tidak ada di sumber.
-   Konten yang masih perlu verifikasi harus ditandai internal sebagai
    `needsOwnerReview`; jangan tampilkan label internal itu di website
    publik.

## 4. Privacy

Jangan menyimpan data pengunjung pada MVP. Jangan memasang analytics
atau form pengiriman tanpa persetujuan pemilik dan penjelasan kebijakan
privasi.
