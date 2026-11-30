import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Serif_4 } from "next/font/google";
import { cache } from "react";
import "./globals.css";
import "sweetalert2/dist/sweetalert2.min.css";
import SiteHeader from "@/components/Navbar";
import SiteFooter from "@/components/Footer";
import { getPageContent, getSiteConfig } from "@/lib/page-content";
import { prisma } from "@/lib/prisma";
import NextTopLoader from 'nextjs-toploader';

const getGlobalContent = cache(() => getPageContent("Global"));

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

export const instant = false;

const baseMetadata: Metadata = {
  title: {
    default: "Ristek FT UNNES — Ruang Tumbuh Mahasiswa Muslim Fakultas Teknik",
    template: "%s | Ristek FT UNNES",
  },
  description:
    "Website resmi Unit Kegiatan Mahasiswa Kerohanian Islam (Ristek) Fakultas Teknik Universitas Negeri Semarang. Bertumbuh dalam ilmu, iman, dan ukhuwah.",
  openGraph: {
    title: "Ristek FT UNNES — Ruang Tumbuh Mahasiswa Muslim",
    description:
      "Ruang bagi mahasiswa muslim Fakultas Teknik UNNES untuk belajar, berdakwah, dan berkolaborasi dalam kebaikan.",
    type: "website",
    locale: "id_ID",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const content = await getGlobalContent();
  const icon = content.site_icon_url;

  return {
    ...baseMetadata,
    ...(icon ? { icons: { icon, shortcut: icon } } : {}),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [content, siteConfig, socialLinks] = await Promise.all([
    getGlobalContent(),
    getSiteConfig(),
    prisma.socialLink.findMany({ orderBy: { createdAt: "asc" } }),
  ]);

  return (
    <html lang="id" className={`${plusJakarta.variable} ${sourceSerif.variable}`}>
      <body className="min-h-screen flex flex-col selection:bg-[#F2C037] selection:text-[#0B4649]">
        <NextTopLoader 
          color="#14b8a6" // Ganti dengan kode warna ristek-teal atau ristek-gold milikmu
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={false} // Matikan spinner berputar agar terlihat lebih modern/bersih
          easing="ease"
          speed={200}
          shadow="0 0 10px #14b8a6,0 0 5px #14b8a6"
        />
        <SiteHeader logoUrl={content.site_logo_url} />
        <div className="flex-grow">{children}</div>
        <SiteFooter
          content={content}
          siteConfig={siteConfig}
          logoUrl={content.site_logo_url}
          socialLinks={socialLinks.map((social) => ({
            id: social.id,
            label: social.label,
            footerLabel: social.footerLabel ?? undefined,
            url: social.url,
            icon: social.icon as "instagram" | "youtube" | "tiktok" | "link",
            variant: social.variant as "instagram" | "youtube" | undefined,
            description: social.description ?? undefined,
          }))}
        />
      </body>
    </html>
  );
}
