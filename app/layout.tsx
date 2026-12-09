import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const SITE_URL = "https://badwal-tour-travel.vercel.app";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Badwal Tour & Travel | Joginder Nagar, Himachal Pradesh",
    template: "%s | Badwal Tour & Travel",
  },
  description:
    "24/7 Taxi Service & Himachal Tour Packages in Joginder Nagar, Barot Valley, Bir Billing, Manali & Dharamshala. Call 070185 63868 or WhatsApp +91 98054 93778.",
  keywords: [
    "Badwal Tour and Travel",
    "Badwal Tour & Travel",
    "Joginder Nagar taxi service",
    "Barot Valley tour package",
    "Bir Billing cab",
    "Himachal tour packages",
    "Manali Dharamshala taxi",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Badwal Tour & Travel | Joginder Nagar, Himachal Pradesh",
    description:
      "24/7 Taxi Service & Himachal Tour Packages in Joginder Nagar, Barot Valley, Bir Billing, Manali & Dharamshala.",
    url: SITE_URL,
    siteName: "Badwal Tour & Travel",
    locale: "en_IN",
    type: "website",
  },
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

const travelAgencySchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Badwal Tour & Travel",
  url: SITE_URL,
  telephone: ["+91-70185-63868", "+91-98054-93778"],
  email: "parveen92jnr@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Joginder Nagar",
    addressRegion: "Himachal Pradesh",
    addressCountry: "IN",
  },
  areaServed: [
    "Joginder Nagar",
    "Barot Valley",
    "Bir Billing",
    "Manali",
    "Dharamshala",
    "Chandigarh",
    "Delhi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${playfair.variable} ${poppins.variable}`}
    >
      <body className="font-sans min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-yellow-400 selection:text-slate-950">
        <Script
          id="badwal-tour-travel-schema"
          type="application/ld+json"
          strategy="afterInteractive"
        >
          {JSON.stringify(travelAgencySchema)}
        </Script>
        <Navbar />
        <main className="min-h-screen bg-slate-950">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}