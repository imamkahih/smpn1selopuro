# Panduan Mengubah Konten

Panduan ini untuk **operator/admin sekolah**. Isi website disimpan di file teks di folder `src/content/`. Mengubahnya tidak butuh pengetahuan pemrograman, cukup teliti dengan tanda kutip dan koma.

> **Fase 1:** perubahan konten dilakukan dengan mengedit file, lalu di-*push* ke GitHub. Website online otomatis diperbarui dalam ±1 menit (lihat [deploy.md](deploy.md)).
> **Fase 2** (rencana): tersedia halaman admin, jadi konten bisa diubah lewat browser.

## Aturan penulisan

```ts
nama: "UPT SMP Negeri 1 Selopuro",   // teks diapit tanda kutip "…", diakhiri koma
guru: 36,                              // angka TANPA tanda kutip
jalan: null,                           // null = belum ada data
misi: ["Misi satu.", "Misi dua."],     // daftar diapit [ … ], tiap isi dipisah koma
```

- Baris yang diawali `//` adalah catatan dan tidak tampil di website.
- Setelah mengubah, jalankan `npm test`. Test akan memberi tahu kalau ada salah ketik, misalnya format nomor telepon salah.

---

## 1. Data sekolah: `src/content/sekolah.ts`

Data inti yang dipakai di seluruh halaman (header, statistik, kontak, footer, dan data untuk Google).

| Yang ingin diubah | Kolom | Contoh |
|---|---|---|
| Kalimat pembuka di bagian atas | `tagline` | `"Mencetak generasi berakhlak dan berprestasi."` |
| Alamat jalan & kode pos | `alamat.jalan`, `alamat.kodePos` | `"Jl. Nama Jalan No. 1"`, `"66xxx"` (sesuai data resmi) |
| Nomor WhatsApp | `kontak.whatsapp` | `"6281234567890"` (awali **62**, tanpa 0, spasi, atau tanda +) |
| Jam layanan | `kontak.jamLayanan` | `"Senin–Jumat, 07.00–14.00 WIB"` |
| Statistik (tiap semester) | `statistik.*`, `semesterData` | salin dari profil sekolah di Dapodik/Sekolah Kita |
| Kepala sekolah | `kepalaSekolah.nama`, `.foto`, `.sambutan` | lihat bagian Foto di bawah |
| Visi & misi | `visi`, `misi` | `visi: "…"`, `misi: ["…", "…"]` |
| Logo | `logo` | `"/images/logo.svg"` |
| Media sosial | `mediaSosial` | `[{ platform: "Instagram", url: "https://instagram.com/…" }]` |

**Yang otomatis terjadi:**
- Nomor WhatsApp diisi → tombol WhatsApp hijau muncul di pojok kanan bawah, dan WhatsApp masuk ke daftar kontak.
- Sambutan atau visi diisi → label "Contoh tampilan" pada bagian itu hilang.
- Media sosial diisi → tombolnya muncul di bagian Kontak dan tercatat di data Google.

## 2. Ekskul, prestasi, berita, galeri: `src/content/konten.ts`

Setiap kelompok punya `contoh: true`. **Setelah mengganti isinya dengan data asli, ubah menjadi `contoh: false`**, supaya label "Contoh tampilan" hilang.

```ts
export const ekstrakurikuler: Kumpulan<Ekskul> = {
  contoh: false,
  items: [
    { nama: "Pramuka", deskripsi: "Melatih kemandirian dan kerja sama tim. Latihan setiap Jumat." },
    { nama: "PMR", deskripsi: "Belajar pertolongan pertama dan kepedulian sosial." },
  ],
};

export const prestasi: Kumpulan<Prestasi> = {
  contoh: false,
  items: [{ judul: "Juara 1 Lomba Pidato Bahasa Jawa", tingkat: "Kabupaten Blitar", tahun: 2026 }],
};

export const berita: Kumpulan<Berita> = {
  contoh: false,
  items: [
    {
      judul: "Pembagian Rapor Semester Gasal",
      tanggal: "2026-12-19",            // format TAHUN-BULAN-TANGGAL
      ringkasan: "Rapor dibagikan kepada orang tua/wali pukul 08.00 WIB di kelas masing-masing.",
      kategori: "Pengumuman",          // "Pengumuman" atau "Berita"
    },
  ],
};
```

Berita ditampilkan sesuai urutan di file. Taruh yang terbaru paling atas dan tampilkan 3 berita.

## 3. SPMB: `src/content/spmb.ts`

```ts
export const spmb = {
  tahunAjaran: "2027/2028",
  jadwal: [
    { tahap: "Pendaftaran", tanggal: "2–6 Juni 2027" },
    { tahap: "Pengumuman", tanggal: "10 Juni 2027" },
  ],
  tautanPendaftaran: "https://…",   // link pendaftaran resmi; null kalau belum ada
};
```

Selama `jadwal` kosong, halaman menampilkan "Belum diumumkan" dan mengarahkan pengunjung untuk menghubungi sekolah. Kalau `tautanPendaftaran` diisi, tombol kuning "Daftar sekarang" muncul.

## 4. Foto

1. Siapkan foto **landscape**, sebaiknya lebar minimal 1600 px, format JPG atau WebP. Website otomatis mengecilkan foto untuk HP, jadi tidak perlu dikompres manual.
2. Beri nama file tanpa spasi, huruf kecil, pakai tanda hubung. Contoh: `upacara-hari-guru-2026.jpg`.
3. Simpan di folder `public/images/`.
4. Tulis alamatnya di data, diawali `/images/`:
   - Galeri (`konten.ts`): `{ src: "/images/upacara-hari-guru-2026.jpg", alt: "Upacara Hari Guru 2026 di halaman sekolah" }`
   - Kepala sekolah (`sekolah.ts`): `foto: "/images/kepala-sekolah.jpg"` (potret, rasio 4:5)
5. `alt` adalah **keterangan foto untuk tunanetra dan Google**. Tuliskan apa yang terlihat di foto, jangan "foto1".

> Pastikan ada izin dari siswa atau orang tua sebelum memasang foto wajah siswa.

Foto hero ("Foto gedung sekolah") dan foto fasilitas masih berupa tempat kosong. Penggantiannya perlu sedikit perubahan kode, jadi kirimkan fotonya ke pengembang.

## 5. Warna & tampilan

Warna utama sekolah diatur di `src/app/globals.css`, pada bagian `--color-brand-*` (biru) dan `--color-aksen-*` (kuning). Kalau sekolah punya warna resmi, mintalah pengembang menggantinya supaya kontras teks tetap terjaga.

## 6. Setelah mengubah

1. `npm test`: pastikan semua test lolos.
2. `npm run dev`: cek tampilannya di http://localhost:3000.
3. Catat perubahan di `CHANGELOG.md` pada bagian `[Belum Dirilis]`.
4. Commit & push. Website online otomatis diperbarui.
