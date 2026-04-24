import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import { JetBrains_Mono } from "next/font/google";

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nestangle for Properties | Verify Renters Instantly",
  description: "The simplest way for property managers to verify Nestangle renters and track visitor attribution.",
};

import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased font-inter`}
    >
      <body className="h-full bg-white text-secondary">
        <Toaster expand={true} position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
