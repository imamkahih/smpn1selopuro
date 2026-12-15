import { Container, TombolLink } from "@/components/ui";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-900">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Halaman tidak ditemukan</h1>
      <p className="mt-2 max-w-md text-slate-600">Halaman yang Anda cari mungkin sudah dipindahkan atau alamatnya salah ketik.</p>
      <TombolLink href="/" className="mt-8">
        Kembali ke beranda
      </TombolLink>
    </Container>
  );
}
