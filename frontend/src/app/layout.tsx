import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top";
import { Providers } from "@/app/providers";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-jari-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-jari-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L-PRES | Livestock Management & Agricultural Intelligence",
  description:
    "Manage cattle, poultry, goats, and sheep records, spot animal health risks early, track medications, and connect with extension officers and livestock support on L-PRES.",
  icons: {
    icon: { url: "/logo/jari-mark.svg", type: "image/svg+xml" },
    shortcut: { url: "/logo/jari-mark.svg", type: "image/svg+xml" },
    apple: { url: "/logo/jari-mark.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sourceSans.variable} ${newsreader.variable}`}>
        <Providers>
          {children}
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
