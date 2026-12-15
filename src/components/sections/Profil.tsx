import Image from "next/image";
import { Quote, Target, ListChecks } from "lucide-react";
import { sekolah } from "@/content/sekolah";
import { ContohBadge, FotoPlaceholder, Section, SectionHeading } from "@/components/ui";

export function Profil() {
  const ks = sekolah.kepalaSekolah;
  const s = sekolah.statistik;

  const identitas = [
    { label: "NPSN", nilai: sekolah.npsn },
    { label: "Status", nilai: `Sekolah ${sekolah.status}` },
    { label: "Akreditasi", nilai: sekolah.akreditasi },
    { label: "Waktu belajar", nilai: sekolah.penyelenggaraan },
  ];

  return (
    <Section id="profil" className="bg-slate-50">
      <SectionHeading
        id="profil"
        eyebrow="Profil sekolah"
        judul={`Mengenal ${sekolah.namaPendek}`}
        deskripsi={`${sekolah.nama} adalah sekolah menengah pertama negeri di Desa ${sekolah.alamat.desa}, Kecamatan ${sekolah.alamat.kecamatan}, Kabupaten ${sekolah.alamat.kabupaten}. Saat ini ada ${s.rombel} rombongan belajar yang dibimbing oleh ${s.guru} guru.`}
      />

      {/* Sambutan kepala sekolah */}
      <figure className="reveal grid gap-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-[220px_1fr] md:items-center">
        {ks.foto ? (
          <Image
            src={ks.foto}
            alt={`Foto ${ks.nama ?? "kepala sekolah"}`}
            width={440}
            height={550}
            className="aspect-[4/5] w-full max-w-[220px] rounded-3xl object-cover"
          />
        ) : (
          <FotoPlaceholder label="Foto kepala sekolah" className="aspect-[4/5] w-full max-w-[220px]" />
        )}
        <div>
          <Quote aria-hidden className="size-10 text-aksen-400" />
          <blockquote className="mt-3 text-xl leading-relaxed font-medium text-pretty text-slate-800 sm:text-2xl">
            {ks.sambutan ??
              "Kalimat sambutan dari kepala sekolah akan ditampilkan di sini: ajakan singkat dan hangat untuk calon siswa dan orang tua."}
          </blockquote>
          <figcaption className="mt-6 flex flex-wrap items-center gap-3">
            <span>
              <span className="block font-bold text-slate-900">{ks.nama ?? "Nama Kepala Sekolah"}</span>
              <span className="text-sm text-slate-500">Kepala {sekolah.nama}</span>
            </span>
            {!ks.sambutan && <ContohBadge />}
          </figcaption>
        </div>
      </figure>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Identitas */}
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-200 lg:grid-cols-1">
          {identitas.map((i) => (
            <div key={i.label} className="bg-white p-5 sm:p-6">
              <dt className="text-sm text-slate-500">{i.label}</dt>
              <dd className="mt-1 font-bold text-slate-900">{i.nilai}</dd>
            </div>
          ))}
        </dl>

        {/* Visi & misi */}
        <div className="reveal rounded-[2rem] bg-brand-900 p-6 text-white sm:p-10 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 text-lg font-bold text-aksen-300">
              <Target aria-hidden className="size-5" /> Visi
            </h3>
            {!sekolah.visi && <ContohBadge />}
          </div>
          <p className="mt-3 text-xl leading-relaxed font-semibold text-pretty sm:text-2xl">
            {sekolah.visi ?? "Visi sekolah akan ditampilkan di sini."}
          </p>

          <h3 className="mt-8 flex items-center gap-2 text-lg font-bold text-aksen-300">
            <ListChecks aria-hidden className="size-5" /> Misi
          </h3>
          <ol className="mt-3 space-y-3">
            {(sekolah.misi.length ? sekolah.misi : ["Misi pertama sekolah.", "Misi kedua sekolah.", "Misi ketiga sekolah."]).map(
              (m, i) => (
                <li key={i} className="flex gap-3 text-brand-100">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{m}</span>
                </li>
              ),
            )}
          </ol>
        </div>
      </div>
    </Section>
  );
}
