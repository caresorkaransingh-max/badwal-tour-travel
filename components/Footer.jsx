"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Globe } from "lucide-react";
import MagneticButton from "./MagneticButton";
import SpotlightTiltCard from "./SpotlightTiltCard";

const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const WHATSAPP_NUMBER = "919805493778";
const WHATSAPP_DISPLAY = "+91 98054 93778";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";
const FACEBOOK_URL =
  "https://www.facebook.com/p/Badwal-Tour-Travel-100076809162327/";

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const whatsappFloatingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Badwal Tour & Travel, I would like taxi booking information."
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
                      Joginder Nagar • Himachal
                    </span>
                  </div>
                </Link>
                <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                  24/7 reliable taxi service and Himachal tour rides based in
                  Joginder Nagar, Himachal Pradesh.
                </p>
              </div>
            </div>
          </SpotlightTiltCard>

          {/* Section 2: Quick Navigation */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full space-y-3 text-sm">
              <h4 className="text-yellow-400 font-semibold uppercase text-xs tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-2 text-slate-300">
                <li>
                  <Link href="/" className="hover:text-yellow-400 transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/packages"
                    className="hover:text-yellow-400 transition"
                  >
                    Tour Routes
                  </Link>
                </li>
                <li>
                  <Link
                    href="/taxi"
                    className="hover:text-yellow-400 transition"
                  >
                    Taxi Fleet
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-yellow-400 transition"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-yellow-400 transition"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </SpotlightTiltCard>

          {/* Section 3: Contact Details */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full space-y-3 text-sm">
              <h4 className="text-yellow-400 font-semibold uppercase text-xs tracking-wider">
                Contact Details
              </h4>
              <a
                href={`tel:${CALL_PHONE}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-yellow-400 transition"
              >
                <Phone className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Call: {CALL_PHONE_DISPLAY}</span>
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-yellow-400 transition"
              >
                <MessageCircle className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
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
                <span>Facebook Page</span>
              </a>
              <p className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                <span>Joginder Nagar, District Mandi, Himachal Pradesh</span>
              </p>
            </div>
          </SpotlightTiltCard>

          {/* Section 4: Popular Taxi Routes */}
          <SpotlightTiltCard className="h-full">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition h-full space-y-3 text-sm">
              <h4 className="text-yellow-400 font-semibold uppercase text-xs tracking-wider">
                Popular Taxi Routes
              </h4>
              <ul className="space-y-2 text-slate-400">
                <li>Joginder Nagar ↔ Barot Valley</li>
                <li>Joginder Nagar ↔ Bir Billing</li>
                <li>Joginder Nagar ↔ Manali / Kullu</li>
                <li>Joginder Nagar ↔ Chandigarh / Delhi</li>
              </ul>
            </div>
          </SpotlightTiltCard>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>© {year} Badwal Tour & Travel. All rights reserved.</p>
          <p>Joginder Nagar, Himachal Pradesh</p>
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
            <span className="hidden sm:inline">WhatsApp Us</span>
          </a>
        </MagneticButton>
      </div>
    </>
  );
}