# Daftar Aset — Campus Expo 2027

Semua aset gambar dan berkas diletakkan di folder `assets/` — logo kampus
kecuali itu, karena punya subfolder sendiri, `assets/kampus/`. Halaman sudah
didesain agar **tidak ada gambar rusak** sebelum aset tersedia: setiap `<img>`
memakai placeholder (pola garis + teks) yang otomatis hilang begitu file
asli ditambahkan dengan nama yang persis sama.

> Untuk foto pemateri, logo kampus, dan dokumen, cukup tambahkan baris di
> `js/config.js` lalu simpan file dengan nama yang sama di `assets/`. Foto hero
> (`assets/hero-utama.jpg`) langsung tampil begitu file-nya ada, tanpa ubah
> kode. Logo kampus punya aturannya sendiri: file-nya diletakkan di
> `assets/kampus/`, bukan langsung di `assets/`.

## Batas ukuran

| Jenis | Batas keras | Disarankan |
| --- | --- | --- |
| Gambar (JPG/PNG/WebP) | **maks 300 KB** per file | 150–250 KB |
| Logo kampus (PNG/JPG) | maks 100 KB, sisi terpanjang maks 600 px | 20–80 KB |
| Favicon (PNG) | maks 20 KB | 5 KB |
| PDF | maks 1 MB | 300–800 KB |

## Format yang disarankan

- **Gambar utama & foto:** WebP (fallback JPG). Rasio 16:10 untuk hero, 4:5 untuk
  foto pemateri. Kompres dulu (mis. [squoosh.app](https://squoosh.app)) — jangan
  menyimpan hasil unggahan mentah.
- **Logo kampus:** PNG dengan latar transparan, atau JPG/JPEG berlatar putih.
  Semua logo diletakkan di `assets/kampus/` dan diberi nama
  `kampus-<slug>.<ext>` (slug huruf kecil tanpa spasi). Logo dicrop ke isi,
  dileburkan ke kanvas 600 × 400 (rasio 3:2) yang sama, lalu dikompres —
  sehingga campuran logo transparan dan berlatar putih tampil dengan ukuran
  visual yang seragam di dalam kartu. Batas: **maks 100 KB** per file, sisi
  terpanjang **maks 600 px**.
- **Ikon/ilustrasi:** SVG, agar tetap tajam di layar retina.

---

## Tabel aset

| Nama file | Dipakai di | Format & ukuran yang disarankan | Batas ukuran |
| --- | --- | --- | --- |
| `assets/hero-utama.jpg` | Hero (`#hero`) | JPG/WebP, 1600 × 1000 px, titik fokus di tengah | ≤ 300 KB |
| `assets/logo-eventhakmah.png` | Header (`#site-header`) | PNG/SVG, ≥ 512 px, latar transparan | ≤ 60 KB |
| `assets/pemateri-<slug>.jpg` | Section Pemateri (`#pemateri`) | JPG/WebP, 800 × 1000 px, potret, wajah terpusat | ≤ 200 KB |
| `assets/kampus/kampus-<slug>.<ext>` | Section Kampus (`#kampus`) | PNG transparan atau JPG putih, kanvas 600 × 400 (3:2) | ≤ 100 KB |
| `assets/files/Rundown27.pdf` | Section Panduan (`#panduan`) | PDF, teks tetap bisa disalin | ≤ 1 MB |
| `assets/files/GuideBook27.pdf` | Section Panduan (`#panduan`) | PDF, teks tetap bisa disalin | ≤ 1 MB |
| `assets/favicon.png` | Favicon browser | PNG 64 × 64 px | ≤ 20 KB |

`assets/logo-eventhakmah.png` dan `assets/favicon.png` sudah tersedia. Selama
file itu belum ada, header memakai tanda "27" bikinan sendiri dan favicon
memakai SVG bawaan. Begitu file-nya ada, keduanya langsung dipakai tanpa
menyentuh kode.

`<slug>` = nama tanpa spasi, huruf kecil, tanda hubung. Contoh:
`Nama Pemateri` → `assets/pemateri-nama-pemateri.jpg`.

## Logo kampus yang sudah terdaftar

| Nama kampus | File di `assets/kampus/` |
| --- | --- |
| Universitas Brawijaya | `kampus-brawijaya.png` |
| Telkom University | `kampus-telkom-university.png` |
| UIN Sunan Kalijaga | `kampus-uinssc.png` |
| Universitas Pendidikan Indonesia | `kampus-upi.png` |
| Al-Azhar University (Kairo) | `kampus-alazhar.jpg` |
| Institut Pertanian Bogor | `kampus-ipb.png` |
| Institut Teknologi Bandung | `kampus-itb.png` |
| National University of Singapore | `kampus-nus.jpg` |
| University of Oxford | `kampus-oxford.png` |
| Universitas Gadjah Mada | `kampus-ugm.jpeg` |
| Universitas Indonesia | `kampus-ui.png` |
| Universitas Islam Indonesia | `kampus-uii.png` |

`kampus-brawijaya.jpg` adalah berkas cadangan logo Brawijaya versi JPG; yang
dipakai di `CAMPUSES` adalah versi PNG-nya.

---

## Cara mendaftarkan aset

### Foto pemateri

Tambahkan nama file ke `SPEAKERS` di `js/config.js`:

```js
SPEAKERS: [
  {
    name: "Nama Pemateri",
    role: "Jabatan di Organisasi",
    description: "Ringkasan singkat pengalaman.",
    photo: "assets/pemateri-nama-pemateri.jpg",
  },
],
```

### Logo kampus

1. Simpan file logonya di `assets/kampus/` dengan nama `kampus-<slug>.<ext>`
   (slug huruf kecil tanpa spasi, contoh `kampus-uinssc.png`).
2. Tambahkan satu baris di `CAMPUSES` di `js/config.js`:

```js
CAMPUSES: [
  {
    name: "Nama Universitas",
    logo: "assets/kampus/kampus-nama-universitas.png",
  },
  {
    name: "Nama Institut",
    city: "Kota",
    logo: "assets/kampus/kampus-nama-institut.png",
  },
],
```

`name` dipakai sekaligus sebagai alt text logonya, jadi tulis nama lengkapnya.
Field `city` opsional — kalau diisi, kota tampil di bawah nama kampus.

Kalau isi satu baris lebih sempit dari lebar layar, baris itu otomatis diulang
sampai memenuhi lebar. Jumlah pengulangannya dihitung ulang saat ukuran
jendela berubah, jadi tidak perlu menambah kampus palsu.

Selama `CAMPUSES` masih kosong, section menampilkan enam kartu placeholder
"Segera diumumkan" yang berjalan dengan efek marquee yang sama. Begitu Anda
mengisi array-nya, placeholder itu otomatis hilang.

### Unduhan dokumen

```js
DOWNLOADS: [
  {
    title: "Rundown Campus Expo 2027",
    description: "Susunan acara dari persiapan hingga penutup.",
    file: "assets/files/Rundown27.pdf",
  },
],
```

### Slot foto yang belum terisi

Bila file belum ada, halaman menampilkan placeholder berupa teks singkat
(misalnya inisial nama). Begitu file dengan nama yang sama ditambahkan, gambar
langsung tampil — tanpa perlu membuka `index.html`.

---

## Dokumen yang belum tersedia

| Dokumen | Status | Efek di halaman |
| --- | --- | --- |
| Rundown 2027 | Belum ada | Section Panduan menampilkan panel "Dokumen belum tersedia" |
| Guide Book 2027 | Belum ada | Section Panduan menampilkan panel "Dokumen belum tersedia" |

PDF versi 2026 yang masih ada di arsip **tidak** dipakai, karena isinya masih
menyebutkan acara tahun sebelumnya.

---

## Menjalankan secara lokal

```bash
cd "Campus Expo 2027"
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`. Halaman juga bisa dibuka langsung lewat
`file://`; yang berbeda hanya pemuatan font dari Google Fonts.

## Catatan teknis

- Tidak ada dependensi JavaScript eksternal. Satu-satunya sumber daya jarak
  jauh adalah Google Fonts (`Bricolage Grotesque` + `Plus Jakarta Sans`).
- Bila halaman akan dipasang di jaringan tanpa akses internet, unduh font-nya
  ke `assets/fonts/` lalu ganti `<link>` di `index.html` dengan `@font-face`
  lokal.
- Ikon pada halaman digambar sebagai SVG inline, sehingga tidak perlu memuat
  pustaka ikon eksternal.
- Marquee kampus diatur lewat dua variabel CSS di `:root` pada
  `css/style.css`: `--marquee-speed` (lama satu putaran, default `46s`) dan
  `--marquee-card` (lebar satu kartu, default `11rem`, mengecil menjadi
  `9.5rem` di layar ≤ 640px). Kalau isi satu baris terlalu sempit untuk
  memenuhi lebar layar, baris itu diulang dan durasi animasi ikut
  diperpanjang, sehingga kecepatan geser tetap sama. Animasi berhenti
  sementara saat kursor di atas baris atau saat baris difokuskan, dan ada
  tombol "Jeda animasi" yang menampilkan status "Animasi berjalan" atau
  "Animasi dijeda". Pada `prefers-reduced-motion: reduce` marquee tidak
  bergerak, tombol disembunyikan, dan kartu ditata sebagai grid biasa.
- Semua logo kampus memakai kanvas 600 × 400 yang sama dan `object-fit:
  contain`, sehingga logo transparan (PNG) dan logo berlatar putih (JPG)
  tampil dengan ukuran visual yang sama dan tidak ada kotak abu di tepinya.
  Logo JPG diberi kanvas putih buram, PNG diberi kanvas transparan.
- Logo-logo berikut memang terpotong di file aslinya (bukan efek pemotongan
  di sini): `kampus-upi.png` (bawah, kiri, kanan), `kampus-ipb.png` (bawah,
  kanan), `kampus-oxford.png` (atas, kiri). File resolusi tinggi aslinya
  masih tersimpan di `referensi/Images/`.
