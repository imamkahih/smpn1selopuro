import { ImageResponse } from "next/og";
import { sekolah } from "@/content/sekolah";

/**
 * Gambar pratinjau saat tautan situs dibagikan di WhatsApp, Facebook, dll.
 * Dibuat otomatis saat build dari data sekolah. Kalau nanti ada foto resmi,
 * bisa diganti dengan file `opengraph-image.jpg` (1200×630).
 */
export const alt = `${sekolah.nama}, Kab. ${sekolah.alamat.kabupaten}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "white",
          backgroundColor: "#1e3a8a",
          backgroundImage: "radial-gradient(circle at 85% 15%, #3b6ef6 0%, transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: "#fbbf24",
            color: "#142050",
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          {`Terakreditasi ${sekolah.akreditasi}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1 }}>{sekolah.nama}</div>
          <div style={{ marginTop: 20, fontSize: 34, color: "#bfd5fe" }}>
            {`Kec. ${sekolah.alamat.kecamatan}, Kab. ${sekolah.alamat.kabupaten}, ${sekolah.alamat.provinsi}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
