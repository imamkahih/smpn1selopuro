/**
 * Pembungkus analytics (Umami). Komponen TIDAK memanggil Umami langsung,
 * cukup pakai `trackAttrs(...)`. Kalau suatu saat ganti penyedia analytics,
 * cukup ubah file ini.
 *
 * Umami otomatis mencatat klik pada elemen yang punya atribut `data-umami-event`,
 * jadi tidak perlu JavaScript tambahan di komponen.
 */

export type NamaEvent =
  | "klik_spmb"
  | "klik_whatsapp"
  | "klik_telepon"
  | "klik_email"
  | "klik_peta"
  | "klik_sosmed"
  | "lihat_berita";

type DataEvent = Record<string, string | number>;

/** Atribut HTML untuk melacak klik pada sebuah tautan/tombol. */
export function trackAttrs(event: NamaEvent, data: DataEvent = {}): Record<string, string> {
  const attrs: Record<string, string> = { "data-umami-event": event };
  for (const [kunci, nilai] of Object.entries(data)) {
    attrs[`data-umami-event-${kunci}`] = String(nilai);
  }
  return attrs;
}

export type UmamiConfig = { src: string; websiteId: string };

/**
 * Konfigurasi skrip Umami. Mengembalikan `null` (skrip tidak dipasang) kalau:
 * - bukan build produksi (supaya kunjungan developer tidak tercatat), atau
 * - NEXT_PUBLIC_UMAMI_WEBSITE_ID belum diisi.
 */
export function getUmamiConfig(env: Record<string, string | undefined> = process.env): UmamiConfig | null {
  if (env.NODE_ENV !== "production") return null;
  const websiteId = env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (!websiteId) return null;
  return {
    websiteId,
    src: env.NEXT_PUBLIC_UMAMI_SRC || "https://cloud.umami.is/script.js",
  };
}
