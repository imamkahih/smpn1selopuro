import { sekolah } from "@/content/sekolah";
import { menu } from "@/content/navigasi";
import { alamatLengkap, telLink } from "@/lib/format";
import { trackAttrs } from "@/lib/analytics";
import { Container } from "@/components/ui";
import { Logo } from "./Logo";

const tautanLuar = [
  { label: "Profil di Sekolah Kita (Kemendikdasmen)", href: sekolah.sumberData },
  { label: "Kementerian Pendidikan Dasar dan Menengah", href: "https://www.kemendikdasmen.go.id" },
];

export function Footer() {
  // Ditulis tetap (bukan new Date()) supaya halaman bisa dibuat statis sepenuhnya.
  // Ganti saat pergantian tahun.
  const tahun = 2026;

  return (
    <footer className="bg-brand-950 text-brand-100">
      <Container className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Logo terang />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-200">{sekolah.deskripsi}</p>
          <p className="mt-4 text-sm text-brand-300">NPSN {sekolah.npsn}</p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Navigasi</h2>
          <ul className="mt-4 space-y-1">
            {menu.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-9 items-center text-sm hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold tracking-wide text-white uppercase">Kontak</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p>{alamatLengkap(sekolah.alamat)}</p>
            <p>
              <a href={telLink(sekolah.kontak.telepon)} className="hover:text-white" {...trackAttrs("klik_telepon", { lokasi: "footer" })}>
                {sekolah.kontak.teleponTampil}
              </a>
            </p>
            <p>
              <a href={`mailto:${sekolah.kontak.email}`} className="break-all hover:text-white" {...trackAttrs("klik_email", { lokasi: "footer" })}>
                {sekolah.kontak.email}
              </a>
            </p>
          </address>
          <ul className="mt-6 space-y-2 text-sm">
            {tautanLuar.map((t) => (
              <li key={t.href}>
                <a href={t.href} target="_blank" rel="noopener" className="underline decoration-brand-400 underline-offset-4 hover:text-white">
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-brand-300 sm:flex-row sm:justify-between">
          <p>
            © {tahun} {sekolah.nama}
          </p>
          <p>Data sekolah: Dapodik, semester {sekolah.semesterData}</p>
        </Container>
      </div>
    </footer>
  );
}
