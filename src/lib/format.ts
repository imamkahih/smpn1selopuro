/** Fungsi bantu format teks & tautan. Semua diuji di tests/unit/format.test.ts */

const angka = new Intl.NumberFormat("id-ID");
const tanggal = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

/** 12260 → "12.260" */
export function formatAngka(n: number): string {
  return angka.format(n);
}

/** 94.44 → "94,44%" */
export function formatPersen(n: number): string {
  return `${angka.format(n)}%`;
}

/** "2026-12-15" → "15 Desember 2026" */
export function formatTanggal(iso: string): string {
  return tanggal.format(new Date(`${iso}T00:00:00+07:00`));
}

/** Ubah nomor lokal (0342…, 0812…, 62812…) ke format internasional tanpa "+": "62342…" */
export function keInternasional(nomor: string): string {
  const digit = nomor.replace(/\D/g, "");
  if (digit.startsWith("62")) return digit;
  if (digit.startsWith("0")) return `62${digit.slice(1)}`;
  return digit;
}

/** "0342691756" → "tel:+62342691756" */
export function telLink(nomor: string): string {
  return `tel:+${keInternasional(nomor)}`;
}

/** Tautan chat WhatsApp, dengan pesan pembuka opsional. */
export function waLink(nomor: string, pesan?: string): string {
  const url = `https://wa.me/${keInternasional(nomor)}`;
  return pesan ? `${url}?text=${encodeURIComponent(pesan)}` : url;
}

/** Tautan untuk membuka titik koordinat di Google Maps. */
export function mapsLink(lintang: number, bujur: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lintang},${bujur}`;
}

/** Peta Google Maps yang bisa di-embed (iframe). */
export function mapsEmbed(lintang: number, bujur: number): string {
  return `https://www.google.com/maps?q=${lintang},${bujur}&z=16&output=embed`;
}

type Alamat = {
  jalan: string | null;
  desa: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  kodePos: string | null;
};

/** Gabungkan bagian alamat yang sudah terisi menjadi satu baris. */
export function alamatLengkap(a: Alamat): string {
  const provinsi = a.kodePos ? `${a.provinsi} ${a.kodePos}` : a.provinsi;
  return [a.jalan, `Ds. ${a.desa}`, `Kec. ${a.kecamatan}`, `Kab. ${a.kabupaten}`, provinsi]
    .filter(Boolean)
    .join(", ");
}
