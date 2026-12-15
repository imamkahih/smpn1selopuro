import { CalendarDays } from "lucide-react";
import { berita } from "@/content/konten";
import { formatTanggal } from "@/lib/format";
import { FotoPlaceholder, Section, SectionHeading, cx } from "@/components/ui";

export function Berita() {
  return (
    <Section id="berita">
      <SectionHeading
        id="berita"
        eyebrow="Berita & pengumuman"
        judul="Kabar terbaru dari sekolah"
        contoh={berita.contoh}
      />
      <ul className="grid gap-6 md:grid-cols-3">
        {berita.items.map((b, i) => (
          <li key={`${b.judul}-${i}`} className="reveal">
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white">
              <FotoPlaceholder label="Foto berita" className="aspect-[16/10] rounded-none! border-x-0! border-t-0!" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-3 text-sm">
                  <span
                    className={cx(
                      "rounded-full px-2.5 py-0.5 font-semibold",
                      b.kategori === "Pengumuman" ? "bg-amber-100 text-amber-900" : "bg-brand-50 text-brand-700",
                    )}
                  >
                    {b.kategori}
                  </span>
                  <time dateTime={b.tanggal} className="flex items-center gap-1.5 text-slate-500">
                    <CalendarDays aria-hidden className="size-4" />
                    {formatTanggal(b.tanggal)}
                  </time>
                </div>
                <h3 className="mt-4 text-lg font-bold text-balance text-slate-900">{b.judul}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{b.ringkasan}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
