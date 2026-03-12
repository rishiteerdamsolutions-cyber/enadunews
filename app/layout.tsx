import type { Metadata, Viewport } from "next";
import { Noto_Sans_Telugu } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BottomNavigation } from "@/components/layout/BottomNavigation";

const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
});

export const metadata: Metadata = {
  title: "E Nadu News - తెలుగు వార్తలు",
  description: "Stay updated with latest Telugu news",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#1e40af",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="te" className="dark">
      <body className={`${telugu.variable} font-sans antialiased bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100`}>
        <Providers>
          <Header />
          <main className="min-h-screen pb-24 md:pb-8">{children}</main>
          <Footer />
          <BottomNavigation />
        </Providers>
      </body>
    </html>
  );
}
