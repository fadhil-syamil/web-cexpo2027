/**
 * Campus Expo 2027 — konfigurasi & sumber data tunggal.
 *
 * Semua isi yang berubah dari waktu ke waktu dibaca dari objek ini: judul,
 * daftar, kontak, dan gambar. Ubah nilai di sini, muat ulang halaman, dan
 * seluruh section ikut berubah. Yang tetap (judul section, kalimat
 * pengantar, meta tag) ditulis langsung di index.html.
 *
 * Aturan: nilai yang belum resmi TIDAK dikarang. Kosongkan stringnya dan
 * halaman otomatis menampilkan "Segera diumumkan".
 */
window.CEXPO_CONFIG = {
  /* ---------------------------------------------------------------- Identitas
   * EVENT_NAME : nama acara, dipakai di judul, header, dan footer.
   * ORGANIZER  : penyelenggara acara.
   */
  EVENT_NAME: "Campus Expo 2027",
  ORGANIZER: "Ikatan Alumni Al-Hikmah Cirebon",

  /* ----------------------------------------------------------- Deskripsi
   * FOOTER_DESCRIPTION : kalimat singkat di footer. Kosongkan dulu -> tidak
   *                      tampil.
   */
  FOOTER_DESCRIPTION:
    "Halaman resmi Campus Expo 2027: jadwal, pemateri, kampus yang hadir, dan panduan peserta.",

  /* ------------------------------------------------------------------- Hero
   * HERO_KICKER : sub-judul singkat di bawah judul utama.
   * HERO_LEAD   : satu kalimat ringkas yang tampil di bawah sub-judul.
   *               Kosongkan dulu -> tidak tampil.
   */
  HERO_KICKER: "Kampus, jurusan, dan jalur karier.",
  HERO_LEAD:
    "Platform informasi dan inspirasi bagi generasi muda untuk mengeksplorasi jalur pendidikan dan karier yang tersedia.",

  /* ------------------------------------------------------------------ Tanggal
   * EVENT_DATE       : tanggal acara format ISO-8601 dengan zona waktu WIB,
   *                   contoh "YYYY-MM-DDTHH:MM:SS+07:00".
   *                   Kosongkan dulu -> blok hitung mundur tidak muncul.
   * EVENT_DATE_LABEL : tampilan tanggal manual. Bila kosong dan EVENT_DATE
   *                   terisi, label dibuat otomatis dari EVENT_DATE.
   */
  EVENT_DATE: "",
  EVENT_DATE_LABEL: "",

  /* -------------------------------------------------------------------- Tema
   * THEME : tema acara. Kosongkan dulu -> tampil "Segera diumumkan".
   */
  THEME: "",

  /* ------------------------------------------------------------ Pendaftaran
   * FORM_URL : tautan Google Form pendaftaran.
   *            Kosongkan dulu -> tombol tampil nonaktif "Pendaftaran segera dibuka".
   */
  FORM_URL: "",

  /* ------------------------------------------------------------------ Kontak
   * PHONE          : kosongkan dulu. Bila kosong, baris telepon tidak dirender.
   * INSTAGRAM_URL : kosongkan dulu. Bila kosong, ikon Instagram tidak dirender.
   */
  EMAIL: "campusexpo26@gmail.com",
  PHONE: "",
  INSTAGRAM_URL: "",

  /* ---------------------------------------------------------------- Lokasi
   * maps_url : tautan Google Maps ke lokasi. Kosongkan dulu bila belum ada.
   */
  LOCATION: {
    name: "Al-Hikmah Cirebon",
    address: "Jl. Raya Imam Bonjol No. 13",
    city: "Cirebon, Jawa Barat",
    maps_url: "",
  },

  /* ----------------------------------------------------------------- Tentang
   * ABOUT.paragraphs : deskripsi acara, boleh lebih dari satu paragraf.
   * ABOUT.goals      : dua tujuan acara.
   */
  ABOUT: {
    paragraphs: [
      "Campus Expo 2027 adalah acara yang diselenggarakan oleh Ikatan Alumni Al-Hikmah Cirebon untuk membantu santri dan siswa dalam menentukan pilihan pendidikan tinggi dan karier masa depan mereka.",
      "Rangkaian kegiatan, daftar pemateri, dan kampus yang hadir diumumkan di halaman ini secara bertahap, mengikuti informasi yang sudah pasti.",
    ],
    goals: [
      {
        title: "Memahami potensi diri",
        body: "Membantu santri memahami jalur pendidikan dan karier yang sesuai dengan minat serta bakat mereka.",
      },
      {
        title: "Mengenal kampus dan jurusan",
        body: "Memberikan gambaran tentang kampus, jurusan, dan prospek kerja yang tersedia bagi mereka.",
      },
    ],
  },

  /* -------------------------------------------------------- Rangkaian acara
   * EVENT_SERIES : daftar kegiatan. Kosongkan dulu -> section tampil
   *                "Segera diumumkan".
   * Bentuk objek: { title, subtitle, description }
   */
  EVENT_SERIES: [],

  /* ----------------------------------------------------------------- Pemateri
   * SPEAKERS : daftar pemateri. Kosongkan dulu -> "Segera diumumkan".
   * Bentuk objek: { name, role, description, photo }
   */
  SPEAKERS: [],

  /* ------------------------------------------------------------------ Kampus
   * CAMPUSES : daftar kampus yang hadir. Kosongkan dulu -> "Segera diumumkan".
   * Bentuk objek: { name, city, logo }
   *   name : nama lengkap kampus, dipakai juga sebagai alt text logonya.
   *   city : opsional, tampil di bawah nama.
   *   logo : path ke file di assets/kampus/, format "kampus-<slug>.<ext>".
   */
  CAMPUSES: [
    {
      name: "Universitas Brawijaya",
      logo: "assets/kampus/kampus-brawijaya.png",
    },
    {
      name: "Telkom University",
      logo: "assets/kampus/kampus-telkom-university.png",
    },
    {
      name: "UIN Sunan Kalijaga",
      logo: "assets/kampus/kampus-uinssc.png",
    },
    {
      name: "Universitas Pendidikan Indonesia",
      logo: "assets/kampus/kampus-upi.png",
    },
    {
      name: "Al-Azhar University",
      city: "Kairo",
      logo: "assets/kampus/kampus-alazhar.jpg",
    },
    {
      name: "Institut Pertanian Bogor",
      logo: "assets/kampus/kampus-ipb.png",
    },
    {
      name: "Institut Teknologi Bandung",
      logo: "assets/kampus/kampus-itb.png",
    },
    {
      name: "National University of Singapore",
      logo: "assets/kampus/kampus-nus.jpg",
    },
    {
      name: "University of Oxford",
      logo: "assets/kampus/kampus-oxford.png",
    },
    {
      name: "Universitas Gadjah Mada",
      logo: "assets/kampus/kampus-ugm.jpeg",
    },
    {
      name: "Universitas Indonesia",
      logo: "assets/kampus/kampus-ui.png",
    },
    {
      name: "Universitas Islam Indonesia",
      logo: "assets/kampus/kampus-uii.png",
    },
  ],

  /* ------------------------------------------------- Rundown & Guide Book
   * DOWNLOADS : berkas yang bisa diunduh. Kosongkan dulu -> "Segera diumumkan".
   * Bentuk objek: { title, description, file, size }
   *   file : path relatif dari folder root, contoh "assets/files/Rundown27.pdf"
   */
  DOWNLOADS: [],

  /* ------------------------------------------------------------- Kepanitiaan
   * COMMITTEE : kelompok panitia beserta anggotanya.
   * Bentuk objek: { group, note, members: [ { role, name } ] }
   * Nama yang belum ditetapkan ditulis "Nama menyusul".
   */
  COMMITTEE: [
    {
      group: "Pimpinan",
      note: "Penanggung jawab arah acara dan keputusan akhir.",
      members: [
        { role: "Ketua Pelaksana", name: "Arykha" },
        { role: "Wakil Ketua ", name: "Rifqi Aditya Nugraha" },
      ],
    },
    {
      group: "Sekretariat",
      note: "Administrasi, notulen rapat, dan koordinasi antar divisi.",
      members: [
        { role: "Sekretaris I (L)", name: "Nama menyusul" },
        { role: "Sekretaris II (P)", name: "Nama menyusul" },
      ],
    },
    {
      group: "Bendahara",
      note: "Anggaran, pencatatan, dan pelaporan keuangan acara.",
      members: [
        { role: "Bendahara I (L)", name: "Nama menyusul" },
        { role: "Bendahara II (P)", name: "Nama menyusul" },
      ],
    },
    {
      group: "Divisi Acara",
      note: "Merancang dan melaksanakan seluruh rangkaian acara.",
      members: [
        { role: "Kepala Divisi", name: "Nama menyusul" },
        { role: "SekBen Divisi", name: "Nama menyusul" },
        { role: "Kasubdiv Event Planner", name: "Nama menyusul" },
        { role: "Kasubdiv Event Organizer", name: "Nama menyusul" },
      ],
    },
    {
      group: "Divisi Media Branding",
      note: "Identitas visual, materi promosi, dan dokumentasi acara.",
      members: [
        { role: "Kepala Divisi", name: "Muhammad Fadhil As-syamil" },
        { role: "SekBen Divisi", name: "Shofia Aziza Iman" },
        { role: "Staff Divisi", name: "Ahmad Nezar Royan" },
        { role: "Staff Divisi", name: "Hawa Rahmania Azzura" },
        { role: "Staff Divisi", name: "Saffanah Amaturrahman" },
        { role: "Staff Divisi", name: "Sofia Salwa Nur Afifah" },
        { role: "Staff Divisi", name: "Syifa Adzkia Nur Roidah" },
        { role: "Staff Divisi", name: "Aisyah Hurun'in" },
      ],
    },
    {
      group: "Divisi Logsum",
      note: "Logistik dan Konsumsi",
      members: [
        { role: "Kepala Divisi", name: "Nama menyusul" },
        { role: "SekBen Divisi", name: "Nama menyusul" },
        { role: "Kasubdiv Logistik", name: "Nama menyusul" },
        { role: "Kasubdiv Konsumsi", name: "Nama menyusul" },
      ],
    },
    {
      group: "Divisi Relasi (Humas)",
      note: "Kerja sama dengan mitra, sponsor, dan publikasi acara.",
      members: [
        { role: "Kepala Divisi", name: "Nama menyusul" },
        { role: "SekBen Divisi", name: "Nama menyusul" },
        { role: "Kasubdiv Relasi Internal", name: "Nama menyusul" },
        { role: "Kasubdiv Relasi Eksternal", name: "Nama menyusul" },
      ],
    },
  ],

  /* --------------------------------------------------------------------- Menu
   * NAV_ITEMS : urutan menu. id harus cocok dengan atribut id section.
   */
  NAV_ITEMS: [
    { id: "tentang", label: "Tentang" },
    { id: "rangkaian", label: "Rangkaian" },
    { id: "pemateri", label: "Pemateri" },
    { id: "kampus", label: "Kampus" },
    { id: "panduan", label: "Panduan" },
    { id: "panitia", label: "Panitia" },
  ],
};
