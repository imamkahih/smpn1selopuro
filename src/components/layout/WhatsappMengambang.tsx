import { MessageCircle } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { waLink } from "@/lib/format";
import { trackAttrs } from "@/lib/analytics";

/** Tombol WhatsApp di pojok kanan bawah. Hanya tampil kalau nomor WA sudah diisi. */
export function WhatsappMengambang() {
  const nomor = sekolah.kontak.whatsapp;
  if (!nomor) return null;

  return (
    <a
      href={waLink(nomor, `Halo ${sekolah.namaPendek}, saya ingin bertanya.`)}
      target="_blank"
      rel="noopener"
      aria-label="Chat WhatsApp sekolah"
      className="fixed right-5 bottom-5 z-30 inline-flex size-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 transition-transform hover:scale-105"
      {...trackAttrs("klik_whatsapp", { lokasi: "tombol-mengambang" })}
    >
      <MessageCircle aria-hidden className="size-7" />
    </a>
  );
}
