/**
 * Konten yang berubah-ubah: ekstrakurikuler, prestasi, berita, galeri.
 *
 * `contoh: true` berarti isinya MASIH CONTOH TAMPILAN, belum data asli.
 * Di halaman akan muncul label "Contoh tampilan" pada bagian tersebut.
 * Setelah diisi data asli dari sekolah, ubah menjadi `contoh: false`.
 * Panduan: docs/panduan-konten.md
 */

export type Kumpulan<T> = { contoh: boolean; items: T[] };

export type Ekskul = { nama: string; deskripsi: string };
export type Prestasi = { judul: string; tingkat: string; tahun: number };
export type Berita = { judul: string; tanggal: string; ringkasan: string; kategori: "Berita" | "Pengumuman" };
export type Foto = { src: string | null; alt: string };

export const ekstrakurikuler: Kumpulan<Ekskul> = {
  contoh: true,
  items: Array.from({ length: 6 }, (_, i) => ({
    nama: `Ekstrakurikuler ${i + 1}`,
    deskripsi: "Deskripsi singkat kegiatan ekstrakurikuler. Ganti dengan data asli dari sekolah.",
  })),
};

export const prestasi: Kumpulan<Prestasi> = {
  contoh: true,
  items: Array.from({ length: 3 }, (_, i) => ({
    judul: `Judul prestasi ${i + 1}`,
    tingkat: "Tingkat lomba",
    tahun: 2026,
  })),
};

export const berita: Kumpulan<Berita> = {
  contoh: true,
  items: [
    {
      judul: "Judul pengumuman sekolah",
      tanggal: "2026-12-15",
      ringkasan: "Ringkasan singkat pengumuman. Ganti dengan pengumuman asli dari sekolah.",
      kategori: "Pengumuman",
    },
    {
      judul: "Judul berita kegiatan sekolah",
      tanggal: "2026-12-10",
      ringkasan: "Ringkasan singkat berita kegiatan. Ganti dengan berita asli dari sekolah.",
      kategori: "Berita",
    },
    {
      judul: "Judul berita kegiatan sekolah",
      tanggal: "2026-12-05",
      ringkasan: "Ringkasan singkat berita kegiatan. Ganti dengan berita asli dari sekolah.",
      kategori: "Berita",
    },
  ],
};

export const galeri: Kumpulan<Foto> = {
  contoh: true,
  // Tampilan dirancang untuk 6 foto (mosaik 4 kolom × 3 baris di layar lebar)
  items: Array.from({ length: 6 }, (_, i) => ({ src: null, alt: `Foto kegiatan sekolah ${i + 1}` })),
};
