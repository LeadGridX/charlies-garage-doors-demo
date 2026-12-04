import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

/** SEO metadata. This is a pitch preview, so search engines are told to stay away (noindex). */
export const metadata: Metadata = {
  title: "Charlie's Garage Doors | Garage Door Repair & Installation in Pensacola, FL",
  description:
    "Garage door repair, springs, openers and new residential & commercial doors across Pensacola, the Emerald Coast and Baldwin County, AL. Service calls starting at only $48.",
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
