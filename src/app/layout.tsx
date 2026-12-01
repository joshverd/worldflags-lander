import type { Metadata } from "next";
import { Geist_Mono, Inter, Inter_Tight } from "next/font/google";
import { SITE_PREFIX } from "@/lib/prefix";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["600"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://worldflags.io"),
  icons: { icon: { url: `${SITE_PREFIX}/icon.svg`, type: "image/svg+xml" } },
  title: "worldflags.io — Every flag, one URL away",
  description:
    "Crisp SVG flags for every country and territory, served from a plain URL. No API key, no package, no build step.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
