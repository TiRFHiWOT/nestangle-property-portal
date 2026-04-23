import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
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
      className={`${outfit.variable} h-full antialiased font-outfit`}
    >
      <body className="h-full bg-white text-secondary">
        <Toaster expand={true} position="top-center" richColors />
        {children}
      </body>
    </html>
  );
}
