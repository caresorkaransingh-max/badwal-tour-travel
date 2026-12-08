"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Globe } from "lucide-react";
import MagneticButton from "./MagneticButton";
import SpotlightTiltCard from "./SpotlightTiltCard";
import { useLanguage } from "./LanguageProvider";

const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const WHATSAPP_NUMBER = "919805493778";
const WHATSAPP_DISPLAY = "+91 98054 93778";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";
const FACEBOOK_URL =
  "https://www.facebook.com/p/Badwal-Tour-Travel-100076809162327/";

const footerCopy = {
  en: {
    tagline: "Joginder Nagar • Himachal",
    about:
      "24/7 reliable taxi service and Himachal tour rides based in Joginder Nagar, Himachal Pradesh.",
    quickLinks: "Quick Links",
    links: [
      { href: "/", label: "Home" },
      { href: "/packages", label: "Tour Routes" },
      { href: "/taxi", label: "Taxi Fleet" },
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
    ],
    contactTitle: "Contact Details",
    callPrefix: "Call:",
    waPrefix: "WhatsApp:",
    fbLabel: "Facebook Page",
    address: "Joginder Nagar, District Mandi, Himachal Pradesh",
    routesTitle: "Popular Taxi Routes",
    routes: [
      "Joginder Nagar ↔ Barot Valley",
      "Joginder Nagar ↔ Bir Billing",
      "Joginder Nagar ↔ Manali / Kullu",
      "Joginder Nagar ↔ Chandigarh / Delhi",
    ],
    rights: "Badwal Tour & Travel. All rights reserved.",
    locShort: "Joginder Nagar, Himachal Pradesh",
    waFloat: "WhatsApp Us",
    waMsg: "Hello Badwal Tour & Travel, I would like taxi booking information.",
  },
  hi: {
    tagline: "जोगिंदर नगर • हिमाचल",
    about:
      "जोगिंदर नगर, हिमाचल प्रदेश में आधारित 24/7 भरोसेमंद टैक्सी सेवा और हिमाचल टूर राइड्स।",
    quickLinks: "त्वरित लिंक",
    links: [
      { href: "/", label: "होम" },
      { href: "/packages", label: "टूर रूट्स" },
      { href: "/taxi", label: "टैक्सी फ्लीट" },
      { href: "/about", label: "हमारे बारे में" },
      { href: "/contact", label: "संपर्क" },
    ],
    contactTitle: "संपर्क विवरण",
    callPrefix: "कॉल:",
    waPrefix: "WhatsApp:",
    fbLabel: "फेसबुक पेज",
    address: "जोगिंदर नगर, जिला मंडी, हिमाचल प्रदेश",
    routesTitle: "लोकप्रिय टैक्सी रूट्स",
    routes: [
      "जोगिंदर नगर ↔ बरोट वैली",
      "जोगिंदर नगर ↔ बीर बिलिंग",
      "जोगिंदर नगर ↔ मनाली / कुल्लू",
      "जोगिंदर नगर ↔ चंडीगढ़ / दिल्ली",
    ],
    rights: "Badwal Tour & Travel. सर्वाधिकार सुरक्षित।",
    locShort: "जोगिंदर नगर, हिमाचल प्रदेश",
    waFloat: "WhatsApp करें",
    waMsg: "नमस्ते Badwal Tour & Travel, मुझे टैक्सी बुकिंग की जानकारी चाहिए।",
  },
};

export default function Footer() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? footerCopy.hi : footerCopy.en;

  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const whatsappFloatingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.waMsg
  )}`;

  return (
    <>
      <footer
        id="contact"
        className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t-2 border-yellow-400/25"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          {/* Section 1: Logo & Brand */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full flex flex-col justify-between">
              <div>
                <Link href="/" className="inline-flex items-center gap-3 group">
                  <div className="h-14 w-14 rounded-xl bg-slate-950 p-1.5 ring-1 ring-yellow-400/45 group-hover:ring-yellow-400 transition flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      src="/logo.png"
                      alt="Badwal Tour & Travel Logo"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="leading-tight">
                    <span className="block font-serif text-lg font-bold text-white group-hover:text-yellow-400 transition">
                      Badwal Tour & Travel
                    </span>
                    <span className="block text-[11px] text-yellow-400/85">
                      {t.tagline}
                    </span>
                  </div>
                </Link>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                  {t.about}
                </p>
              </div>
            </div>
          </SpotlightTiltCard>

          {/* Section 2: Quick Navigation */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full space-y-3 text-sm">
              <h4 className="text-yellow-400 font-semibold uppercase text-xs tracking-wider">
                {t.quickLinks}
              </h4>
              <ul className="space-y-2 text-slate-300">
                {t.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="hover:text-yellow-400 transition"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightTiltCard>

          {/* Section 3: Contact Details */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full space-y-3 text-sm">
              <h4 className="text-yellow-400 font-semibold uppercase text-xs tracking-wider">
                {t.contactTitle}
              </h4>
              <a
                href={`tel:${CALL_PHONE}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-yellow-400 transition"
              >
                <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>
                  {t.callPrefix} {CALL_PHONE_DISPLAY}
                </span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-yellow-400 transition"
              >
                <MessageCircle className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>
                  {t.waPrefix} {WHATSAPP_DISPLAY}
                </span>
              </a>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-yellow-400 transition break-all"
              >
                <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>{BUSINESS_EMAIL}</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-yellow-400 transition"
              >
                <Globe className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>{t.fbLabel}</span>
              </a>
              <p className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>{t.address}</span>
              </p>
            </div>
          </SpotlightTiltCard>

          {/* Section 4: Popular Taxi Routes */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full space-y-3 text-sm">
              <h4 className="text-yellow-400 font-semibold uppercase text-xs tracking-wider">
                {t.routesTitle}
              </h4>
              <ul className="space-y-2 text-slate-400">
                {t.routes.map((route) => (
                  <li key={route}>{route}</li>
                ))}
              </ul>
            </div>
          </SpotlightTiltCard>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>
            © {year} {t.rights}
          </p>
          <p>{t.locShort}</p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-5 right-5 z-50">
        <MagneticButton strength={0.25}>
          <a
            href={whatsappFloatingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-4 py-3 rounded-full shadow-2xl font-semibold text-sm transition"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">{t.waFloat}</span>
          </a>
        </MagneticButton>
      </div>
    </>
  );
}