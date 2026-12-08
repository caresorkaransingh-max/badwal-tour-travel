"use client";

import { useState } from "react";
import {
  MapPin,
  Calendar,
  Send,
  ShieldCheck,
  Phone,
  Mail,
  Snowflake,
  ArrowDown,
} from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "./LanguageProvider";

const WHATSAPP_NUMBER = "919805493778";
const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";

const PRIMARY_BANNER_IMG =
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=85";

const SNOW_BUBBLES = [
  { left: "4%", size: 6, duration: "10s", delay: "0s", drift: "16px", opacity: 0.75 },
  { left: "9%", size: 10, duration: "14s", delay: "-3s", drift: "-20px", opacity: 0.55 },
  { left: "14%", size: 5, duration: "9s", delay: "-5s", drift: "14px", opacity: 0.8 },
  { left: "20%", size: 12, duration: "15s", delay: "-2s", drift: "24px", opacity: 0.45 },
  { left: "26%", size: 7, duration: "11s", delay: "-7s", drift: "-15px", opacity: 0.7 },
  { left: "32%", size: 9, duration: "13s", delay: "-4s", drift: "18px", opacity: 0.6 },
  { left: "38%", size: 5, duration: "9.5s", delay: "-1s", drift: "-12px", opacity: 0.85 },
  { left: "44%", size: 11, duration: "14.5s", delay: "-6s", drift: "22px", opacity: 0.5 },
  { left: "50%", size: 6, duration: "10.5s", delay: "-8s", drift: "-16px", opacity: 0.75 },
  { left: "56%", size: 8, duration: "12s", delay: "-2.5s", drift: "15px", opacity: 0.65 },
  { left: "62%", size: 13, duration: "16s", delay: "-5.5s", drift: "-24px", opacity: 0.45 },
  { left: "68%", size: 6, duration: "10s", delay: "-3.5s", drift: "14px", opacity: 0.8 },
  { left: "74%", size: 10, duration: "13.5s", delay: "-7.5s", drift: "-18px", opacity: 0.55 },
  { left: "80%", size: 5, duration: "9s", delay: "-4.5s", drift: "12px", opacity: 0.85 },
  { left: "86%", size: 9, duration: "12.5s", delay: "-1.5s", drift: "-18px", opacity: 0.65 },
  { left: "92%", size: 7, duration: "11s", delay: "-6.5s", drift: "20px", opacity: 0.7 },
  { left: "96%", size: 6, duration: "10.5s", delay: "-4s", drift: "-14px", opacity: 0.75 },
];

const heroCopy = {
  en: {
    badge: "24/7 Taxi Service • Joginder Nagar, Himachal Pradesh",
    titleStart: "Explore Himachal with ",
    desc: "Dependable cabs and custom tour rides from Joginder Nagar to Barot Valley, Bir Billing, Manali, Dharamshala, and Chandigarh or Delhi Airport—backed by seasoned local mountain drivers.",
    stat1Val: "24/7",
    stat1Lbl: "Cab Availability",
    stat2Val: "Local Hill",
    stat2Lbl: "Expert Drivers",
    stat3Val: "Instant",
    stat3Lbl: "WhatsApp Quotes",
    callPrefix: "Call",
    cardTitle: "Book a Taxi Now",
    cardSub: "Enter your trip details for quick fare & WhatsApp booking",
    pickupLbl: "Pickup Location",
    dropLbl: "Drop Location / Tour Destination",
    dropPlaceholder: "e.g. Barot, Bir Billing, Manali, Chandigarh",
    dateLbl: "Travel Date",
    taxiLbl: "Select Taxi",
    submitBtn: "Book Taxi on WhatsApp",
    scrollHint: "Scroll to Explore More",
  },
  hi: {
    badge: "24/7 टैक्सी सेवा • जोगिंदर नगर, हिमाचल प्रदेश",
    titleStart: "हिमाचल घूमिए ",
    desc: "जोगिंदर नगर से बरोट वैली, बीर बिलिंग, मनाली, धर्मशाला और चंडीगढ़ या दिल्ली एयरपोर्ट के लिए भरोसेमंद कैब और कस्टम टूर राइड्स—अनुभवी पहाड़ी ड्राइवरों के साथ।",
    stat1Val: "24/7",
    stat1Lbl: "कैब उपलब्धता",
    stat2Val: "लोकल पहाड़ी",
    stat2Lbl: "अनुभवी ड्राइवर",
    stat3Val: "तुरंत",
    stat3Lbl: "WhatsApp कोटेशन",
    callPrefix: "कॉल करें",
    cardTitle: "अभी टैक्सी बुक करें",
    cardSub: "तेज़ किराया और WhatsApp बुकिंग के लिए यात्रा विवरण भरें",
    pickupLbl: "पिकअप लोकेशन",
    dropLbl: "ड्रॉप लोकेशन / टूर डेस्टिनेशन",
    dropPlaceholder: "जैसे बरोट, बीर बिलिंग, मनाली, चंडीगढ़",
    dateLbl: "यात्रा की तारीख",
    taxiLbl: "टैक्सी चुनें",
    submitBtn: "WhatsApp पर टैक्सी बुक करें",
    scrollHint: "और जानकारी के लिए नीचे स्क्रॉल करें",
  },
};

export default function Hero() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? heroCopy.hi : heroCopy.en;

  const [pickup, setPickup] = useState("Joginder Nagar");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [carType, setCarType] = useState("Swift / Dzire (4+1)");

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    const message = isHindi
      ? `नमस्ते Badwal Tour & Travel,%0Aमुझे टैक्सी बुक करनी है:%0A• पिकअप: ${pickup}%0A• ड्रॉप / रूट: ${drop || "तय नहीं"}%0A• तारीख: ${date || "लचीली"}%0A• टैक्सी: ${carType}`
      : `Hello Badwal Tour & Travel,%0AI would like to book a taxi:%0A• Pickup: ${pickup}%0A• Drop / Route: ${drop || "Not specified"}%0A• Date: ${date || "Flexible"}%0A• Taxi Type: ${carType}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] md:min-h-[96vh] flex items-center bg-slate-950 text-white py-20 md:py-28 overflow-hidden"
    >
      {/* Mountain Banner Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url('${PRIMARY_BANNER_IMG}')`,
        }}
      />

      {/* Dark Slate Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/75 to-slate-950/90 pointer-events-none"
      />

      {/* Snow Falling Bubbles Layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-[2]"
      >
        {SNOW_BUBBLES.map((flake, idx) => (
          <span
            key={idx}
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              ["--snow-drift"]: flake.drift,
              ["--snow-opacity"]: flake.opacity,
            }}
            className="snow-flake-bubble"
          />
        ))}
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 backdrop-blur-md border border-yellow-400/35 text-yellow-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium">
            <ShieldCheck className="w-4 h-4" />
            {t.badge}
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06]">
            {t.titleStart}
            <span className="text-yellow-400">Badwal Tour & Travel</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl leading-relaxed">
            {t.desc}
          </p>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-xl pt-1">
            <div className="rounded-2xl bg-slate-900/90 backdrop-blur-md border border-yellow-400/20 p-4">
              <p className="text-xl sm:text-2xl font-bold text-yellow-400">
                {t.stat1Val}
              </p>
              <p className="text-xs text-slate-300 mt-0.5">{t.stat1Lbl}</p>
            </div>
            <div className="rounded-2xl bg-slate-900/90 backdrop-blur-md border border-yellow-400/20 p-4">
              <p className="text-xl sm:text-2xl font-bold text-yellow-400">
                {t.stat2Val}
              </p>
              <p className="text-xs text-slate-300 mt-0.5">{t.stat2Lbl}</p>
            </div>
            <div className="rounded-2xl bg-slate-900/90 backdrop-blur-md border border-yellow-400/20 p-4">
              <p className="text-xl sm:text-2xl font-bold text-yellow-400">
                {t.stat3Val}
              </p>
              <p className="text-xs text-slate-300 mt-0.5">{t.stat3Lbl}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3.5 pt-2">
            <MagneticButton>
              <a
                href={`tel:${CALL_PHONE}`}
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base transition shadow-lg"
              >
                <Phone className="w-4 h-4" />
                {t.callPrefix} {CALL_PHONE_DISPLAY}
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-yellow-400/30 text-yellow-300 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base transition"
              >
                <Mail className="w-4 h-4 text-yellow-400" />
                {BUSINESS_EMAIL}
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right Dark Slate Booking Card */}
        <div className="lg:col-span-5 bg-slate-900/95 backdrop-blur-md text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl border border-yellow-400/25">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-2xl font-bold text-white">{t.cardTitle}</h2>
            <Snowflake className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-sm text-slate-400 mb-5">{t.cardSub}</p>

          <form onSubmit={handleWhatsAppBooking} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                {t.pickupLbl}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-yellow-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-950"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                {t.dropLbl}
              </label>
              <input
                type="text"
                placeholder={t.dropPlaceholder}
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-950"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                  {t.dateLbl}
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-yellow-400/80 absolute left-3 top-3" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-2 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                  {t.taxiLbl}
                </label>
                <select
                  value={carType}
                  onChange={(e) => setCarType(e.target.value)}
                  className="w-full px-2.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-950"
                >
                  <option>Alto / WagonR (4+1)</option>
                  <option>Swift / Dzire (4+1)</option>
                  <option>Toyota Etios (4+1)</option>
                  <option>Hyundai Aura / Amaze (4+1)</option>
                  <option>Maruti Ertiga (6+1)</option>
                  <option>Mahindra Bolero / Camper (7+1)</option>
                  <option>Mahindra Scorpio / Scorpio-N (7+1)</option>
                  <option>Innova Crysta (7+1)</option>
                  <option>Toyota Fortuner (6+1)</option>
                  <option>Tempo Traveller (12/17 Seater)</option>
                  <option>Force Urbania / Mini Coach</option>
                </select>
              </div>
            </div>

            <MagneticButton className="w-full">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold py-3.5 rounded-xl transition shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {t.submitBtn}
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <a
        href="#why-us"
        className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-yellow-400 transition absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <span>{t.scrollHint}</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>
    </section>
  );
}