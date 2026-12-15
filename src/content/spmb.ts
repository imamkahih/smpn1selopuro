/**
 * Informasi SPMB (Sistem Penerimaan Murid Baru, dulu bernama PPDB).
 * Isi `jadwal` setelah sekolah/dinas mengumumkan. Selama kosong, halaman
 * menampilkan pesan "akan diumumkan" + kontak sekolah.
 */
export const spmb = {
  tahunAjaran: "2027/2028",
  jadwal: [] as { tahap: string; tanggal: string }[], // TODO: contoh { tahap: "Pendaftaran", tanggal: "1–5 Juni 2027" }
  tautanPendaftaran: null as string | null, // TODO: link pendaftaran resmi (dinas) bila ada
};
