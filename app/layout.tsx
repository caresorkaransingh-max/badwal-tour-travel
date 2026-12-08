import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Badwal Tour & Travel | Joginder Nagar, Himachal Pradesh",
    template: "%s | Badwal Tour & Travel",
  },
  description:
    "24/7 Taxi Service & Himachal Tour Packages in Joginder Nagar, Barot Valley, Bir Billing, Manali & Dharamshala. Call/WhatsApp +91 70185 63868.",
  keywords: [
    "Badwal Tour and Travel",
    "Joginder Nagar taxi service",
    "Barot Valley tour package",
    "Bir Billing cab",
    "Himachal tour packages",
    "Manali Dharamshala taxi",
  ],
  icons: {
    icon: [
      { url: "/Favicon.png", type: "image/png" },
    ],
    shortcut: [
      { url: "/Favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/Favicon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.className} min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-yellow-400 selection:text-slate-950`}
      >
        <Navbar />
        <main className="min-h-screen bg-slate-950">{children}</main>
        <Footer />
      </body>
    </html>
  );
}