import { Mail, Phone, CalendarDays, ArrowRight } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { spmb } from "@/content/spmb";
import { telLink } from "@/lib/format";
import { trackAttrs } from "@/lib/analytics";
import { Container, TombolLink } from "@/components/ui";

export function Spmb() {
  const adaJadwal = spmb.jadwal.length > 0;

  return (
    <section id="spmb" aria-labelledby="spmb-judul" className="px-3 py-6 sm:px-6">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-brand-900 py-16 sm:py-20">
        <div aria-hidden className="absolute -top-24 -right-24 -z-10 size-96 rounded-full bg-brand-500/40 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 -left-20 -z-10 size-96 rounded-full bg-aksen-400/20 blur-3xl" />

        <Container className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold tracking-wide text-aksen-300 uppercase">
              Penerimaan murid baru {sekolah.namaPendek}
            </p>
            <h2 id="spmb-judul" className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">
              SPMB Tahun Ajaran {spmb.tahunAjaran}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100">
              Sistem Penerimaan Murid Baru (SPMB, dulu dikenal sebagai PPDB).{" "}
              {adaJadwal
                ? "Perhatikan jadwal berikut dan siapkan berkas pendaftaran sejak awal."
                : "Jadwal, jalur, dan syarat pendaftaran akan diumumkan di halaman ini. Sementara itu, silakan hubungi sekolah untuk informasi terbaru."}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {spmb.tautanPendaftaran && (
                <TombolLink href={spmb.tautanPendaftaran} varian="aksen" target="_blank" rel="noopener" {...trackAttrs("klik_spmb", { lokasi: "daftar" })}>
                  Daftar sekarang <ArrowRight aria-hidden className="size-5" />
                </TombolLink>
              )}
              <TombolLink
                href={telLink(sekolah.kontak.telepon)}
                varian={spmb.tautanPendaftaran ? "terang" : "aksen"}
                {...trackAttrs("klik_telepon", { lokasi: "spmb" })}
              >
                <Phone aria-hidden className="size-5" /> Telepon sekolah
              </TombolLink>
              <TombolLink
                href={`mailto:${sekolah.kontak.email}?subject=${encodeURIComponent(`Info SPMB ${spmb.tahunAjaran}`)}`}
                varian="terang"
                {...trackAttrs("klik_email", { lokasi: "spmb" })}
              >
                <Mail aria-hidden className="size-5" /> Kirim email
              </TombolLink>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur sm:p-8">
            <h3 className="flex items-center gap-2 font-bold text-white">
              <CalendarDays aria-hidden className="size-5 text-aksen-300" /> Jadwal SPMB
            </h3>
            {adaJadwal ? (
              <ol className="mt-5 space-y-4">
                {spmb.jadwal.map((j) => (
                  <li key={j.tahap} className="flex justify-between gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <span className="text-brand-100">{j.tahap}</span>
                    <span className="text-right font-semibold text-white">{j.tanggal}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 leading-relaxed text-brand-100">
                Belum diumumkan. Jadwal resmi biasanya terbit menjelang akhir tahun ajaran. Simpan halaman ini dan
                kunjungi kembali.
              </p>
            )}
          </div>
        </Container>
      </div>
    </section>
  );
}
