import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { siteUrl } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Atlas — Traceurs GPS & biotracker animal",
    template: "%s — Atlas",
  },
  description:
    "Prototype e-commerce 100% original pour traceurs GPS (véhicules, vélo) et biotracker animal. Données, stock et checkout simulés.",
  metadataBase: new URL(siteUrl()),
  openGraph: {
    type: "website",
    title: "Atlas — Traceurs GPS & biotracker animal",
    description:
      "Prototype e-commerce 100% original pour traceurs GPS et biotracker animal. Données et checkout simulés.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Atlas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas — Traceurs GPS & biotracker animal",
    description:
      "Prototype e-commerce 100% original pour traceurs GPS et biotracker animal. Données et checkout simulés.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}>
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
