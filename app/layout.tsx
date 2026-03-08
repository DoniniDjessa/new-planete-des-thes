import React from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import { FacebookPixel } from "@/components/facebook-pixel";
import { Toaster } from "sonner";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "ITNA | Médecine Naturelle Africaine Personnalisée",
  description:
    "Découvrez la sagesse africaine des plantes médicinales et des remèdes naturels. Formulations inspirées des traditions africaines, validées par des experts locaux. Santé, bien-être et vitalité pour tous.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/itna.webp",
        type: "image/webp",
      },
      {
        url: "/itna.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/itna.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Import MobileBottomBar
  // ...existing code...
  const MobileBottomBar =
    require("@/components/mobile-bottom-bar").MobileBottomBar;
  const GoToTop = require("@/components/go-to-top").GoToTop;
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cormorantGaramond.variable} ${poppins.variable} font-sans antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <FacebookPixel />
          {children}
          <GoToTop />
          <MobileBottomBar />
          <Toaster position="top-center" richColors />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
