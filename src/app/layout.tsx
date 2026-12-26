import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "AhlanEgypt",
  description:
    "Curated tours, desert safaris, and travel bookings across Giza, Cairo, Fayoum, and Alexandria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#120d08] text-amber-50 antialiased selection:bg-[#F5D076]/30 selection:text-[#F5D076]"
      >
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}