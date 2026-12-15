import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { spmb } from "@/content/spmb";
import { formatAngka } from "@/lib/format";
import { trackAttrs } from "@/lib/analytics";
import { Container, FotoPlaceholder, TombolLink } from "@/components/ui";

export function Hero() {
  const s = sekolah.statistik;
  const totalSiswa = s.siswaLakiLaki + s.siswaPerempuan;

  const angka = [
    { nilai: formatAngka(totalSiswa), label: "Siswa aktif" },
    { nilai: formatAngka(s.guru), label: "Guru" },
    { nilai: formatAngka(s.rombel), label: "Rombongan belajar" },
    { nilai: sekolah.akreditasi, label: "Akreditasi" },
  ];

  return (
    <section id="beranda" aria-labelledby="beranda-judul" className="relative isolate overflow-hidden">
      {/* Latar: cahaya gradasi lembut + pola titik. Sengaja memakai radial-gradient,
          bukan filter blur, karena blur besar sangat berat untuk HP murah. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(40rem_28rem_at_95%_0%,rgb(147_184_253/0.35),transparent_70%),radial-gradient(30rem_24rem_at_0%_70%,rgb(252_211_77/0.22),transparent_70%)]"
      />
      <div aria-hidden className="pola-titik absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <Container className="grid items-center gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24 lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3.5 py-1.5 text-sm font-semibold text-brand-800 shadow-sm">
            <BadgeCheck aria-hidden className="size-4 text-aksen-500" />
            Terakreditasi {sekolah.akreditasi} · Sekolah {sekolah.status}
          </p>

          <h1
            id="beranda-judul"
            className="mt-6 text-4xl font-extrabold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl"
          >
            {sekolah.nama.replace("UPT ", "UPT ")}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-slate-600 sm:text-xl">
            {sekolah.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <TombolLink href="#spmb" varian="utama" {...trackAttrs("klik_spmb", { lokasi: "hero" })}>
              Info SPMB {spmb.tahunAjaran}
              <ArrowRight aria-hidden className="size-5" />
            </TombolLink>
            <TombolLink href="#profil" varian="garis">
              Kenali sekolah kami
            </TombolLink>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm text-slate-500">
            <MapPin aria-hidden className="size-4 shrink-0" />
            Ds. {sekolah.alamat.desa}, Kec. {sekolah.alamat.kecamatan}, Kab. {sekolah.alamat.kabupaten}
          </p>
        </div>

        <div className="relative">
          <FotoPlaceholder label="Foto gedung sekolah" className="aspect-[4/3] w-full shadow-2xl shadow-brand-900/10" />
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-xl sm:left-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-aksen-400 text-xl font-extrabold text-brand-950">
              {sekolah.akreditasi}
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-bold text-slate-900">Akreditasi {sekolah.akreditasi}</span>
              <span className="text-slate-500">Peringkat tertinggi</span>
            </span>
          </div>
        </div>
      </Container>

      {/* Statistik singkat */}
      <Container className="pb-16 sm:pb-20">
        <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {angka.map((a) => (
            <div key={a.label} className="reveal rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <dt className="text-sm font-medium text-slate-500">{a.label}</dt>
              <dd className="mt-1 text-3xl font-extrabold tracking-tight text-brand-900 sm:text-4xl">{a.nilai}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-slate-400">
          Sumber: Dapodik Kemendikdasmen, semester {sekolah.semesterData}.
        </p>
      </Container>
    </section>
  );
}
