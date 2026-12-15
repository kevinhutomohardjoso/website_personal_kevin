# Kevin Hutomo Hardjoso --- Personal Portfolio

Dokumen ini adalah panduan memulai proyek website portofolio pribadi.

## Dokumen proyek

-   `PRD.md` --- kebutuhan produk, desain, fitur, batasan, dan protokol
    persetujuan perubahan.
-   `TECHNICAL_SPEC.md` --- rekomendasi stack, struktur aplikasi, desain
    sistem, dan standar implementasi.
-   `TASKS.md` --- urutan pengerjaan dari persiapan hingga rilis.
-   `DATABASE.md` --- model data konten; MVP tidak membutuhkan database.
-   `USER_FLOW.md` --- alur pengunjung dan alur perubahan oleh AI coding
    agent.

## Cara menggunakan di Antigravity

1.  Buat folder proyek baru, misalnya `kevin-personal-portfolio`.
2.  Ekstrak seluruh file Markdown dari paket ini ke root folder proyek.
3.  Tambahkan aset setelah tersedia:
    -   `public/images/kevin-portrait-original.jpg` --- foto asli yang
        diberikan pemilik.
    -   `public/images/kevin-portrait-cutout.png` --- hasil cutout
        transparan yang disetujui.
    -   `public/files/kevin-cv.pdf` --- opsional, hanya jika pemilik
        menyetujui fitur unduh CV dan mengirim PDF final.
4.  Buka folder proyek menggunakan Antigravity.
5.  Tempel prompt awal berikut ke agent.

### Prompt awal Antigravity

> Baca seluruh dokumen proyek: PRD.md, TECHNICAL_SPEC.md, TASKS.md,
> DATABASE.md, USER_FLOW.md, dan README.md. Jadikan PRD sebagai sumber
> kebutuhan utama dan dokumen teknis sebagai panduan implementasi.
>
> Sebelum menulis kode, lakukan audit singkat terhadap dokumen,
> identifikasi keputusan yang masih menunggu konfirmasi, lalu ajukan
> hanya pertanyaan yang benar-benar menghalangi implementasi. Jangan
> mengarang data pribadi atau aset yang belum diberikan.
>
> Setelah itu, berikan rencana implementasi bertahap beserta struktur
> file yang akan dibuat. Minta persetujuan saya sebelum memulai
> implementasi. Patuhi AI Change Approval Protocol di PRD untuk semua
> perubahan berikutnya.
>
> Bangun MVP terlebih dahulu. Jangan menambahkan fitur opsional,
> backend, analytics, CMS, login, atau integrasi eksternal tanpa
> persetujuan eksplisit. Jangan mengubah scope atau melakukan refactor
> massal di luar kebutuhan.

## Prompt untuk revisi berikutnya

> Saya ingin mengubah: \[jelaskan perubahan\].
>
> Ikuti AI Change Approval Protocol. Analisis permintaan, tanyakan hal
> yang belum jelas, lalu buat Change Proposal yang menyebutkan file yang
> akan diubah dan bagian yang tidak akan disentuh. Jangan mengubah kode
> sebelum saya menyetujui proposal tersebut. Setelah disetujui, kerjakan
> hanya scope itu dan laporkan hasil verifikasinya.

## Aset foto

Foto portrait asli belum termasuk dalam paket ini. Setelah foto dikirim,
siapkan versi cutout transparan tanpa mengubah identitas, wajah,
pakaian, atau proporsi subjek. Jangan mengganti file asli; simpan hasil
olahan sebagai file terpisah.

## Catatan

Dokumen ini adalah spesifikasi awal. Jika implementasi aktual
membutuhkan keputusan yang belum ada, agent harus bertanya, bukan
menebak.
