import React from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./styles.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
});

const title = "Aarav Kaushik — Musician, Performer & Creator";
const description =
  "The official portfolio of Aarav Kaushik, a vocalist, keyboardist, performer, and multidisciplinary artist from Berhampur, Odisha.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title,
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${cormorant.variable} min-h-screen bg-[#12110e] font-sans text-[#eee8dc] antialiased`}
      >
        <div id="root" tabIndex={-1}>
          {children}
        </div>
      </body>
    </html>
  );
}
