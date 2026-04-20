import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Amiri } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gulzare Habib | Masjid & Islamic Centre — Crawley",
  description:
    "Gulzare Habib Masjid & Islamic Centre, 1-2 Pegler Way, Crawley. Serving the Muslim community of West Sussex since 2013. Join our £2,000,000 build appeal.",
  keywords: [
    "Gulzare Habib",
    "Crawley mosque",
    "Islamic centre Crawley",
    "mosque build appeal",
    "Muslim community Crawley",
    "West Sussex mosque",
    "Pegler Way mosque",
  ],
  openGraph: {
    title: "Gulzare Habib | Masjid & Islamic Centre — Build Appeal",
    description:
      "A new 4-storey masjid, space for 1,500+ worshippers, underground parking, and a children's community centre. Join our £2,000,000 build appeal.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${amiri.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
