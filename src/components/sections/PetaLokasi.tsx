"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { mapsEmbed } from "@/lib/format";
import { trackAttrs } from "@/lib/analytics";

/**
 * Peta Google Maps yang baru dimuat setelah tombol diklik.
 * Alasannya: iframe Google Maps berat (±1 MB) dan memasang cookie pihak ketiga.
 * Dengan cara ini halaman tetap ringan & tidak perlu banner cookie.
 */
export function PetaLokasi({ lintang, bujur, judul }: { lintang: number; bujur: number; judul: string }) {
  const [tampil, setTampil] = useState(false);

  if (tampil) {
    return (
      <iframe
        src={mapsEmbed(lintang, bujur)}
        title={`Peta lokasi ${judul}`}
        className="h-full min-h-80 w-full rounded-3xl border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="pola-titik flex h-full min-h-80 flex-col items-center justify-center gap-4 rounded-3xl border border-brand-100 bg-brand-50 p-6 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-brand-700 text-white shadow-lg">
        <MapPin aria-hidden className="size-7" />
      </span>
      <p className="max-w-xs text-sm text-slate-600">Peta dimuat dari Google Maps setelah tombol di bawah ditekan.</p>
      <button
        type="button"
        onClick={() => setTampil(true)}
        {...trackAttrs("klik_peta", { lokasi: "tampilkan-peta" })}
        className="inline-flex min-h-11 items-center rounded-full bg-white px-6 font-semibold text-brand-800 shadow-sm ring-1 ring-brand-200 hover:bg-brand-50"
      >
        Tampilkan peta
      </button>
    </div>
  );
}
