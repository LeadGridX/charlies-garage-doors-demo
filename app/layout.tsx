import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

/** SEO metadata. This is a DEMO, so search engines are told to stay away. */
export const metadata: Metadata = {
  title: "Demo Garage Co. | Same-Day Garage Door Repair & Installation (Demo)",
  description:
    "Demo build: a portfolio website for the fictional Demo Garage Co. (Charlies Garage Doors). All contact details, prices and reviews are placeholders.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
