import type { LucideIcon } from "lucide-react";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { alamatLengkap, mapsLink, telLink, waLink } from "@/lib/format";
import { trackAttrs } from "@/lib/analytics";
import { Section, SectionHeading } from "@/components/ui";
import { PetaLokasi } from "./PetaLokasi";

type Baris = { ikon: LucideIcon; label: string; isi: string; href?: string; attrs?: Record<string, string> };

export function Kontak() {
  const k = sekolah.kontak;
  const { lintang, bujur } = sekolah.koordinat;

  const baris: Baris[] = [
    {
      ikon: MapPin,
      label: "Alamat",
      isi: alamatLengkap(sekolah.alamat),
      href: mapsLink(lintang, bujur),
      attrs: trackAttrs("klik_peta", { lokasi: "alamat" }),
    },
    { ikon: Phone, label: "Telepon", isi: k.teleponTampil, href: telLink(k.telepon), attrs: trackAttrs("klik_telepon", { lokasi: "kontak" }) },
    { ikon: Mail, label: "Email", isi: k.email, href: `mailto:${k.email}`, attrs: trackAttrs("klik_email", { lokasi: "kontak" }) },
  ];
  if (k.whatsapp) {
    baris.push({ ikon: MessageCircle, label: "WhatsApp", isi: k.whatsapp, href: waLink(k.whatsapp), attrs: trackAttrs("klik_whatsapp", { lokasi: "kontak" }) });
  }
  if (k.jamLayanan) baris.push({ ikon: Clock, label: "Jam layanan", isi: k.jamLayanan });

  return (
    <Section id="kontak">
      <SectionHeading
        id="kontak"
        eyebrow="Kontak & lokasi"
        judul="Kunjungi atau hubungi kami"
        deskripsi="Silakan datang langsung ke sekolah atau hubungi kami melalui telepon dan email."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="flex flex-col gap-3">
          <address className="contents not-italic">
            {baris.map(({ ikon: Ikon, label, isi, href, attrs }) => {
              const dalam = (
                <>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <Ikon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-500">{label}</span>
                    <span className="block font-semibold break-words text-slate-900">{isi}</span>
                  </span>
                </>
              );
              const kelas = "reveal flex items-start gap-4 rounded-3xl border border-slate-200 p-5";
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className={`${kelas} transition-colors hover:border-brand-200 hover:bg-brand-50/50`}
                  {...attrs}
                >
                  {dalam}
                </a>
              ) : (
                <div key={label} className={kelas}>
                  {dalam}
                </div>
              );
            })}
          </address>

          {sekolah.mediaSosial.length > 0 && (
            <ul className="flex flex-wrap gap-2 pt-2" aria-label="Media sosial sekolah">
              {sekolah.mediaSosial.map((m) => (
                <li key={m.url}>
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-11 items-center rounded-full border border-slate-200 px-5 font-medium text-slate-700 hover:border-brand-300 hover:text-brand-800"
                    {...trackAttrs("klik_sosmed", { platform: m.platform })}
                  >
                    {m.platform}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <a
            href={mapsLink(lintang, bujur)}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-brand-700 underline-offset-4 hover:underline"
            {...trackAttrs("klik_peta", { lokasi: "buka-google-maps" })}
          >
            Buka di Google Maps <ExternalLink aria-hidden className="size-4" />
          </a>
        </div>

        <PetaLokasi lintang={lintang} bujur={bujur} judul={sekolah.nama} />
      </div>
    </Section>
  );
}
