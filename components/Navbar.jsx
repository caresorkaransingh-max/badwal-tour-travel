"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Menu,
  X,
  MessageCircle,
  MapPin,
  Globe,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

const WHATSAPP_NUMBER = "919805493778";
const WHATSAPP_DISPLAY = "+91 98054 93778";
const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";
const FACEBOOK_URL =
  "https://www.facebook.com/p/Badwal-Tour-Travel-100076809162327/";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Tour Routes" },
  { href: "/taxi", label: "Taxi Fleet" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Badwal Tour & Travel, I would like to book a taxi or tour package."
  )}`;

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-yellow-400/15 shadow-lg">
      {/* Slim Top Utility Strip */}
      <div className="bg-slate-900 border-b border-white/5 text-slate-300 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${CALL_PHONE}`}
              className="inline-flex items-center gap-1.5 hover:text-yellow-400 transition"
            >
              <Phone className="w-3.5 h-3.5 text-yellow-400" />
              <span>{CALL_PHONE_DISPLAY}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-yellow-400 transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-yellow-400" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-yellow-400 transition"
            >
              <Mail className="w-3.5 h-3.5 text-yellow-400" />
              <span>{BUSINESS_EMAIL}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-yellow-400 transition"
            >
              <Globe className="w-3.5 h-3.5 text-yellow-400" />
              <span>Facebook</span>
            </a>
            <div className="inline-flex items-center gap-1.5 text-yellow-400 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>24/7 Taxi Service • Joginder Nagar, HP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo + Name (Dark Slate & Yellow Frame) */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="h-13 w-13 sm:h-14 sm:w-14 rounded-xl bg-slate-900 p-1.5 shadow-md ring-1 ring-yellow-400/45 group-hover:ring-yellow-400 transition flex items-center justify-center overflow-hidden">
            <img
              src="/logo.png"
              alt="Badwal Tour & Travel Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-base sm:text-lg font-bold text-white group-hover:text-yellow-400 transition">
              Badwal Tour & Travel
            </span>
            <span className="block text-[11px] text-yellow-400/80 tracking-wide">
              Joginder Nagar • Himachal
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Pill Group */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900 border border-yellow-400/15 rounded-full p-1.5">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  active
                    ? "bg-yellow-400 text-slate-950 font-semibold shadow-sm"
                    : "text-slate-300 hover:text-yellow-400 hover:bg-slate-800/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <MagneticButton strength={0.22}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-4 py-2.5 rounded-full text-sm font-semibold transition"
            >
              <MessageCircle className="w-4 h-4 text-yellow-400" />
              <span>WhatsApp</span>
            </a>
          </MagneticButton>

          <MagneticButton strength={0.25}>
            <a
              href={`tel:${CALL_PHONE}`}
              className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-2.5 rounded-full text-sm font-semibold transition shadow-md"
            >
              <Phone className="w-4 h-4" />
              <span>Call {CALL_PHONE_DISPLAY}</span>
            </a>
          </MagneticButton>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2.5 rounded-xl bg-slate-900 border border-yellow-400/20 text-slate-200 hover:text-yellow-400 transition cursor-pointer"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {open && (
        <div className="lg:hidden bg-slate-950 border-t border-yellow-400/15 px-4 py-5 space-y-2 text-sm">
          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl font-medium transition ${
                  active
                    ? "bg-yellow-400 text-slate-950 font-semibold"
                    : "text-slate-200 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="pt-3 mt-2 border-t border-slate-800 grid grid-cols-2 gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/25 text-yellow-300 py-3 rounded-xl font-semibold"
            >
              <MessageCircle className="w-4 h-4 text-yellow-400" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`tel:${CALL_PHONE}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 py-3 rounded-xl font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}