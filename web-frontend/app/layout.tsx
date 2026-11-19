import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Ristek FT UNNES | Kabinet Lentera Ukhuwah",
  description:
    "Website Resmi Rohani Islam Teknik (RISTEK) Fakultas Teknik Universitas Negeri Semarang - Kabinet Lentera Ukhuwah.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 selection:bg-ristek-gold selection:text-ristek-dark">
        {children}
      </body>
    </html>
  );
}