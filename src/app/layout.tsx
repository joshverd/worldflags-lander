import type { Metadata } from "next";
import { Geist_Mono, Inter, Inter_Tight } from "next/font/google";
import { SITE } from "@/lib/flags";
import { SITE_PREFIX } from "@/lib/prefix";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["600"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = "Free SVG Country Flags by URL, No API Key | worldflags.io";
const description =
  "Crisp SVG flags for every country and territory, served from a plain URL. No API key, no package, no build step.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  icons: { icon: { url: `${SITE_PREFIX}/icon.svg`, type: "image/svg+xml" } },
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "worldflags.io",
    title,
    description,
    images: [
      {
        url: `${SITE_PREFIX}/og.png`,
        width: 1200,
        height: 630,
        alt: "worldflags.io: every flag, one URL away",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
