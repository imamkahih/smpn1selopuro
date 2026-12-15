/**
 * SATU-SATUNYA sumber data sekolah.
 * Header, footer, statistik, kontak, dan data SEO (JSON-LD) semuanya membaca dari file ini.
 *
 * Sumber data resmi: Sekolah Kita (Kemendikdasmen), semester 2026/2027 Gasal.
 * https://sekolah.data.kemendikdasmen.go.id/profil-sekolah/0090C4B9-8C18-E111-B4B5-E9468B2AAE17
 *
 * Nilai `null` / daftar kosong = data belum ada (TODO: minta ke pihak sekolah).
 * Sambutan & visi-misi menampilkan "Contoh tampilan" selama kosong; WhatsApp,
 * jam layanan, dan media sosial disembunyikan sampai diisi.
 * Panduan mengubah: docs/panduan-konten.md
 */

export const sekolah = {
  nama: "UPT SMP Negeri 1 Selopuro",
  namaPendek: "SMPN 1 Selopuro",
  namaAlternatif: ["SMPN 1 Selopuro", "SMP Negeri 1 Selopuro", "SMP Negeri 1 Selopuro Blitar"],
  deskripsi:
    "Sekolah menengah pertama negeri terakreditasi A di Kecamatan Selopuro, Kabupaten Blitar, Jawa Timur.",
  // Kalimat pembuka di bagian paling atas halaman. Boleh diganti dengan slogan resmi sekolah.
  tagline:
    "Tempat tumbuh bagi generasi Selopuro: belajar bersama guru yang seluruhnya berkualifikasi, di lingkungan sekolah yang luas dan nyaman.",

  npsn: "20514418",
  status: "Negeri",
  jenjang: "SMP",
  akreditasi: "A",
  penyelenggaraan: "Pagi, 5 hari sekolah",
  semesterData: "2026/2027 Gasal",

  alamat: {
    jalan: null as string | null, // TODO: nama jalan & nomor
    desa: "Jatitengah",
    kecamatan: "Selopuro",
    kabupaten: "Blitar",
    provinsi: "Jawa Timur",
    kodePos: null as string | null, // TODO: kode pos
  },
  koordinat: { lintang: -8.1316, bujur: 112.2975 },

  kontak: {
    telepon: "0342691756",
    teleponTampil: "(0342) 691756",
    email: "smpselopuro1@gmail.com",
    whatsapp: null as string | null, // TODO: nomor WA layanan, format 62xxxxxxxxxx
    jamLayanan: null as string | null, // TODO: contoh "Senin–Jumat, 07.00–14.00 WIB"
  },

  statistik: {
    guru: 36,
    siswaLakiLaki: 388,
    siswaPerempuan: 285,
    rombel: 23,
    ruangKelas: 27,
    laboratorium: 3,
    perpustakaan: 1,
    rasioSiswaGuru: 19,
    persenGuruKualifikasi: 100,
    persenGuruSertifikasi: 94.44,
    persenGuruPns: 91.67,
  },

  sarana: {
    luasTanahM2: 12260,
    internet: "Broadband",
    listrik: "PLN 16.500 VA",
  },

  kepalaSekolah: {
    nama: null as string | null, // TODO
    foto: null as string | null, // TODO: taruh file di public/images/, isi "/images/kepala-sekolah.jpg"
    sambutan: null as string | null, // TODO: 2–4 kalimat
  },

  visi: null as string | null, // TODO
  misi: [] as string[], // TODO

  logo: null as string | null, // TODO: "/images/logo.svg". Selama kosong dipakai monogram sementara.

  mediaSosial: [] as { platform: "Instagram" | "YouTube" | "Facebook" | "TikTok"; url: string }[], // TODO

  sumberData:
    "https://sekolah.data.kemendikdasmen.go.id/profil-sekolah/0090C4B9-8C18-E111-B4B5-E9468B2AAE17",
} as const;

export type Sekolah = typeof sekolah;
