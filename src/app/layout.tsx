import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Developer Portfolio",
  description: "Senior Frontend Engineer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${inter.className} min-h-screen antialiased selection:bg-blue-500/30`}>
        <div className="glow-bg" />
        <Navbar />
        <main className="pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
