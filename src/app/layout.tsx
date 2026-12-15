import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import { sekolah } from "@/content/sekolah";
import { getSiteUrl, sekolahJsonLd, serializeJsonLd } from "@/lib/seo";
import { getUmamiConfig } from "@/lib/analytics";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsappMengambang } from "@/components/layout/WhatsappMengambang";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const judul = `${sekolah.nama} Blitar | Terakreditasi ${sekolah.akreditasi}`;
const deskripsi = `Website resmi ${sekolah.nama} (${sekolah.namaPendek}), sekolah negeri terakreditasi ${sekolah.akreditasi} di Kec. ${sekolah.alamat.kecamatan}, Kab. ${sekolah.alamat.kabupaten}. Profil, fasilitas, info SPMB/PPDB, dan kontak.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: judul, template: `%s | ${sekolah.namaPendek}` },
  description: deskripsi,
  applicationName: sekolah.namaPendek,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: sekolah.nama,
    title: judul,
    description: deskripsi,
  },
  twitter: { card: "summary_large_image", title: judul, description: deskripsi },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false }, // nomor telepon sudah dibuat jadi tautan secara manual
};

export const viewport: Viewport = {
  themeColor: "#1e3a8a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const umami = getUmamiConfig();

  return (
    <html lang="id" className={jakarta.variable}>
      <body>
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-brand-900 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
        >
          Lewati ke konten utama
        </a>
        <Header />
        <main id="konten">{children}</main>
        <Footer />
        <WhatsappMengambang />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(sekolahJsonLd(sekolah, siteUrl)) }}
        />
        {umami && <Script src={umami.src} data-website-id={umami.websiteId} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
