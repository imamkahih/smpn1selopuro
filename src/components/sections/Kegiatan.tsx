import { Sparkles, Trophy } from "lucide-react";
import { ekstrakurikuler, prestasi } from "@/content/konten";
import { Section, SectionHeading } from "@/components/ui";

export function Ekstrakurikuler() {
  return (
    <Section id="ekstrakurikuler">
      <SectionHeading
        id="ekstrakurikuler"
        eyebrow="Ekstrakurikuler"
        judul="Kembangkan bakat di luar kelas"
        deskripsi="Beragam kegiatan untuk menyalurkan minat, melatih kepemimpinan, dan menambah teman."
        contoh={ekstrakurikuler.contoh}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ekstrakurikuler.items.map((e) => (
          <li key={e.nama} className="reveal group rounded-3xl border border-slate-200 p-6 transition-colors hover:border-brand-200 hover:bg-brand-50/50">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-aksen-300/30 text-aksen-600">
              <Sparkles aria-hidden className="size-5" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-slate-900">{e.nama}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{e.deskripsi}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Prestasi() {
  return (
    <Section id="prestasi" className="bg-slate-50">
      <SectionHeading
        id="prestasi"
        eyebrow="Prestasi"
        judul="Prestasi siswa dan sekolah"
        contoh={prestasi.contoh}
      />
      <ul className="grid gap-4 md:grid-cols-3">
        {prestasi.items.map((p) => (
          <li key={p.judul} className="reveal flex gap-4 rounded-3xl border border-slate-200 bg-white p-6">
            <Trophy aria-hidden className="size-8 shrink-0 text-aksen-500" />
            <div>
              <h3 className="font-bold text-slate-900">{p.judul}</h3>
              <p className="mt-1 text-sm text-slate-500">
                {p.tingkat} · {p.tahun}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
