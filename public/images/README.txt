PANDUAN ASET FOTO — WEBSITE KKM KUBU
=====================================================================
Letakkan foto dokumentasi asli Anda di folder ini (`public/images/`),
lalu isi path-nya di `src/data/kkmData.ts` (misal: '/images/hero-kkm.webp').
Selama field `image` di `kkmData.ts` masih kosong (""), website akan
menampilkan slot placeholder dark-emerald yang rapi tanpa ikon rusak.

Format disarankan : .webp (maksimal ~200-250 KB per file agar cepat dimuat)

0. BACKGROUND UTAMA (SUDAH TERPASANG)
   - bg-gampong.webp              | Background tetap full-screen (aerial sawah & gampong)

1. HERO UTAMA
   - hero-kkm.webp                | Rasio 4:3 (Landscape) | 1200×900 px

2. PROGRAM KERJA (4 Kartu Utama)
   - proker-1.webp                | Rasio 3:4 (Portrait)  | 600×800 px
   - proker-2.webp                | Rasio 3:4 (Portrait)  | 600×800 px
   - proker-3.webp                | Rasio 3:4 (Portrait)  | 600×800 px
   - proker-4.webp                | Rasio 3:4 (Portrait)  | 600×800 px

3. POTENSI & UMKM TERPILIH
   - umkm-1.webp                  | Rasio 4:3 (Landscape) | 800×600 px
   - potensi-1.webp               | Rasio 3:4 (Portrait)  | 600×800 px
   - umkm-2.webp                  | Rasio 4:3 (Landscape) | 800×600 px

4. PROFIL ANGGOTA TIM (10 Mahasiswa)
   - member-abdul.webp            | Rasio 3:4 (Portrait)  | 600×800 px (Abdul Malikil Malik)
   - member-yuli.webp             | Rasio 3:4 (Portrait)  | 600×800 px (Yuli Alfiza)
   - member-annisa.webp           | Rasio 3:4 (Portrait)  | 600×800 px (Annisa Ulfa)
   - member-saskia.webp           | Rasio 3:4 (Portrait)  | 600×800 px (Saskia Adia)
   - member-nola.webp             | Rasio 3:4 (Portrait)  | 600×800 px (Nola Faradila)
   - member-ade.webp              | Rasio 3:4 (Portrait)  | 600×800 px (Ade Saskia Musfira)
   - member-azna.webp             | Rasio 3:4 (Portrait)  | 600×800 px (Azna 'Alayya)
   - member-aref.webp             | Rasio 3:4 (Portrait)  | 600×800 px (Aref Syahreza)
   - member-dewi.webp             | Rasio 3:4 (Portrait)  | 600×800 px (Dewi Sriwahyuni)
   - member-intan.webp            | Rasio 3:4 (Portrait)  | 600×800 px (Intan Sari)

Catatan:
- Setelah mengunggah `hero-kkm.webp`, Anda dapat membuka komentar tag
  `og:image` dan `twitter:image` di `index.html` agar preview tautan
  WhatsApp ikut menampilkan foto utama KKM Kubu.
