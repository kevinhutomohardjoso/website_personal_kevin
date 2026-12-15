# USER FLOW

## 1. Pengunjung website

``` text
Buka website
   |
   v
Welcome intro (dapat dilewati)
   |
   v
Hero: nama + foto + headline
   |
   +--> Lihat profil
   |
   +--> Lihat pengalaman kerja
   |
   +--> Lihat keterampilan
   |
   +--> Lihat pendidikan & sertifikasi
   |
   +--> Lihat software
   |
   +--> Hubungi pemilik (hanya jika kontak telah disetujui)
   |
   v
Footer
```

## 2. Navigasi tema

1.  Pengunjung membuka theme switcher.
2.  Memilih Light, Dark, atau AMOLED.
3.  Seluruh halaman menerapkan token tema terpilih.
4.  Preferensi dapat diingat secara lokal.
5.  Jika belum ada preferensi tersimpan, sistem mengikuti preferensi
    perangkat sebagai default yang disepakati.

## 3. Pengalaman mobile

1.  Pengunjung membuka website melalui browser HP.
2.  Intro tampil singkat atau dilewati sesuai preferensi.
3.  Navigasi tampil ringkas dan mudah dijangkau.
4.  Section ditampilkan satu kolom jika ruang sempit.
5.  Timeline berubah menjadi layout vertikal.
6.  CTA memiliki target sentuh memadai.
7.  Tidak ada elemen yang memaksa scroll horizontal.

## 4. AI coding agent --- perubahan fitur

``` text
Pemilik menyampaikan permintaan
          |
          v
Agent mengklasifikasikan permintaan
          |
          v
Apakah ada detail penting yang ambigu?
       /       \
     Ya         Tidak
     |            |
Ajukan         Buat Change Proposal
pertanyaan         |
     |             v
     +------> Jelaskan file/area terdampak,
              risiko, area yang tidak disentuh,
              dan cara pengujian
                       |
                       v
              Minta persetujuan eksplisit
                   /       \
                Tolak      Setuju
                 |           |
          Tidak ada kode   Implementasi terbatas
              berubah          |
                               v
                      Test area terdampak
                               |
                               v
                      Laporkan file berubah,
                      hasil test, dan risiko
```

## 5. Prinsip perubahan

-   Satu permintaan = satu scope yang jelas.
-   Persetujuan berlaku hanya untuk proposal yang disetujui.
-   Jangan mengubah file lain hanya karena agent merasa bisa
    merapikannya.
-   Jangan melakukan refactor massal atau upgrade dependency tanpa
    persetujuan.
-   Jika scope melebar saat pengerjaan, berhenti dan ajukan proposal
    tambahan.
