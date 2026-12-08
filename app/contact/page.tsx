"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
  Globe,
  Navigation,
  Check,
  Copy,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import MagneticButton from "@/components/MagneticButton";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";
import ScrollLitText from "@/components/ScrollLitText";

const WHATSAPP_NUMBER = "919805493778";
const WHATSAPP_DISPLAY = "+91 98054 93778";
const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";
const FACEBOOK_URL =
  "https://www.facebook.com/p/Badwal-Tour-Travel-100076809162327/";

// Apni Google Business Profile ka exact "Embed a map" src link yahan paste kar lena
const MAP_EMBED_SRC =
  "https://www.google.com/maps?q=Joginder+Nagar,+Himachal+Pradesh&output=embed";

const contactCopy = {
  en: {
    badge: "24/7 Support • Joginder Nagar, Himachal Pradesh",
    heroTitleStart: "Contact ",
    heroDesc:
      "Reach out for cab availability, route fares, custom Himachal tour packages, or airport and railway transfers from Joginder Nagar.",
    callPrefix: "Call",
    fleetBtn: "Taxi Fleet",
    infoEyebrow: "Get in Touch",
    infoTitle: "Direct Contact Information",
    infoSub: "Call or message on WhatsApp for quick trip booking and assistance.",
    phoneLbl: "Phone / Call",
    waLbl: "WhatsApp",
    emailLbl: "Email Address",
    fbLbl: "Facebook Page",
    fbVal: "Badwal Tour & Travel",
    locLbl: "Location",
    locVal: "Joginder Nagar, District Mandi, Himachal Pradesh",
    hoursLbl: "Service Hours",
    hoursVal: "Open 24/7 for Taxi & Tour Bookings",
    formTitle: "Book Your Trip on WhatsApp",
    formSub:
      "Fill in your trip details below and book directly on WhatsApp.",
    nameLbl: "Your Name",
    namePlaceholder: "Enter your name",
    phoneFieldLbl: "Phone / WhatsApp Number",
    serviceLbl: "Service Type",
    services: [
      "Taxi / Cab Booking",
      "Himachal Tour Package",
      "Airport / Railway Transfer",
      "Custom Group Trip",
    ],
    dateLbl: "Travel Date",
    pickupLbl: "Pickup Location",
    dropLbl: "Drop Location / Tour Route",
    dropPlaceholder: "e.g. Barot, Bir Billing, Manali, Chandigarh",
    notesLbl: "Additional Details (Passengers, Cab Preference, Days)",
    notesPlaceholder:
      "Tell us about number of passengers, preferred vehicle, or itinerary requirements...",
    submitBtn: "Book Now on WhatsApp",
    mapEyebrow: "Google Map & Service Area",
    mapTitle: "Joginder Nagar, Himachal Pradesh",
    mapDesc:
      "Serving Joginder Nagar, Barot Valley, Bir Billing, Mandi, Palampur, Dharamshala, Manali, and outstation/airport routes.",
    notProvided: "Not provided",
    flexible: "Flexible",
    none: "None",
  },
  hi: {
    badge: "24/7 सहायता • जोगिंदर नगर, हिमाचल प्रदेश",
    heroTitleStart: "संपर्क करें — ",
    heroDesc:
      "जोगिंदर नगर से कैब उपलब्धता, रूट किराया, कस्टम हिमाचल टूर पैकेजेस या एयरपोर्ट व रेलवे ट्रांसफर के लिए संपर्क करें।",
    callPrefix: "कॉल करें",
    fleetBtn: "टैक्सी फ्लीट",
    infoEyebrow: "संपर्क करें",
    infoTitle: "सीधी संपर्क जानकारी",
    infoSub:
      "तेज़ ट्रिप बुकिंग और सहायता के लिए कॉल करें या WhatsApp पर मैसेज भेजें।",
    phoneLbl: "फ़ोन / कॉल",
    waLbl: "WhatsApp",
    emailLbl: "ईमेल पता",
    fbLbl: "फेसबुक पेज",
    fbVal: "Badwal Tour & Travel",
    locLbl: "लोकेशन",
    locVal: "जोगिंदर नगर, जिला मंडी, हिमाचल प्रदेश",
    hoursLbl: "सेवा समय",
    hoursVal: "टैक्सी और टूर बुकिंग के लिए 24/7 खुला",
    formTitle: "WhatsApp पर अपनी ट्रिप बुक करें",
    formSub:
      "नीचे यात्रा का विवरण भरें और सीधे WhatsApp पर बुकिंग करें।",
    nameLbl: "आपका नाम",
    namePlaceholder: "अपना नाम दर्ज करें",
    phoneFieldLbl: "फ़ोन / WhatsApp नंबर",
    serviceLbl: "सेवा का प्रकार",
    services: [
      "टैक्सी / कैब बुकिंग",
      "हिमाचल टूर पैकेज",
      "एयरपोर्ट / रेलवे ट्रांसफर",
      "कस्टम ग्रुप ट्रिप",
    ],
    dateLbl: "यात्रा की तारीख",
    pickupLbl: "पिकअप लोकेशन",
    dropLbl: "ड्रॉप लोकेशन / टूर रूट",
    dropPlaceholder: "जैसे बरोट, बीर बिलिंग, मनाली, चंडीगढ़",
    notesLbl: "अतिरिक्त विवरण (यात्री, पसंदीदा गाड़ी, दिन)",
    notesPlaceholder:
      "यात्रियों की संख्या, पसंदीदा गाड़ी या यात्रा प्लान के बारे में बताएं...",
    submitBtn: "WhatsApp पर अभी बुक करें",
    mapEyebrow: "Google Map और सेवा क्षेत्र",
    mapTitle: "जोगिंदर नगर, हिमाचल प्रदेश",
    mapDesc:
      "जोगिंदर नगर, बरोट वैली, बीर बिलिंग, मंडी, पालमपुर, धर्मशाला, मनाली और आउटस्टेशन/एयरपोर्ट रूट्स पर सेवा उपलब्ध।",
    notProvided: "उपलब्ध नहीं",
    flexible: "लचीली",
    none: "कोई नहीं",
  },
};

export default function ContactPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? contactCopy.hi : contactCopy.en;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("Joginder Nagar");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [serviceType, setServiceType] = useState(t.services[0]);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const buildInquiryText = () => {
    if (isHindi) {
      return [
        "नमस्ते Badwal Tour & Travel,",
        `नाम: ${name || t.notProvided}`,
        `फ़ोन: ${phone || t.notProvided}`,
        `सेवा: ${serviceType}`,
        `पिकअप: ${pickup || t.notProvided}`,
        `ड्रॉप / रूट: ${destination || t.notProvided}`,
        `यात्रा की तारीख: ${travelDate || t.flexible}`,
        `विवरण: ${notes || t.none}`,
      ].join("\n");
    }

    return [
      "Hello Badwal Tour & Travel,",
      `Name: ${name || t.notProvided}`,
      `Phone: ${phone || t.notProvided}`,
      `Service: ${serviceType}`,
      `Pickup: ${pickup || t.notProvided}`,
      `Destination / Route: ${destination || t.notProvided}`,
      `Travel Date: ${travelDate || t.flexible}`,
      `Notes: ${notes || t.none}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(buildInquiryText());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Banner */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <Phone className="w-4 h-4" />
            {t.badge}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {t.heroTitleStart}
                <span className="text-yellow-400">Badwal Tour & Travel</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                {t.heroDesc}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticButton>
                <a
                  href={`tel:${CALL_PHONE}`}
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-3 rounded-xl text-sm font-semibold transition shadow"
                >
                  <Phone className="w-4 h-4" />
                  {t.callPrefix} {CALL_PHONE_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  <MessageCircle className="w-4 h-4 text-yellow-400" />
                  {WHATSAPP_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/taxi"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  {t.fleetBtn}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + WhatsApp Booking Form + Full-Width Map */}
      <section className="py-14 sm:py-18 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              <SpotlightTiltCard>
                <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 shadow-md space-y-5">
                  <ScrollLitText>
                    <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                      {t.infoEyebrow}
                    </span>
                    <h2 className="text-2xl font-bold text-white mt-1">
                      {t.infoTitle}
                    </h2>
                    <p className="text-sm text-slate-400 mt-1">{t.infoSub}</p>
                  </ScrollLitText>

                  <div className="space-y-4 text-sm">
                    <a
                      href={`tel:${CALL_PHONE}`}
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                    >
                      <div className="w-10 h-10 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-yellow-400/90">
                          {t.phoneLbl}
                        </p>
                        <p className="font-bold text-white mt-0.5">
                          {CALL_PHONE_DISPLAY}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                    >
                      <div className="w-10 h-10 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-yellow-400/90">
                          {t.waLbl}
                        </p>
                        <p className="font-bold text-white mt-0.5">
                          {WHATSAPP_DISPLAY}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 transition">
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <div className="w-10 h-10 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase text-yellow-400/90">
                            {t.emailLbl}
                          </p>
                          <p className="font-bold text-white mt-0.5 break-all">
                            {BUSINESS_EMAIL}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        title="Copy Email"
                        className="p-2 rounded-lg bg-slate-950 border border-slate-700 hover:border-yellow-400 text-yellow-400 transition shrink-0 cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                    >
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-yellow-400/30 text-yellow-400 flex items-center justify-center shrink-0">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-yellow-400/90">
                          {t.fbLbl}
                        </p>
                        <p className="font-bold text-white mt-0.5">{t.fbVal}</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-yellow-400/30 text-yellow-400 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-yellow-400/90">
                          {t.locLbl}
                        </p>
                        <p className="font-bold text-white mt-0.5">{t.locVal}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <div className="w-10 h-10 rounded-lg bg-slate-950 border border-yellow-400/30 text-yellow-400 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase text-yellow-400/90">
                          {t.hoursLbl}
                        </p>
                        <p className="font-bold text-white mt-0.5">
                          {t.hoursVal}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightTiltCard>
            </div>

            {/* Right Column: WhatsApp Trip Booking Form */}
            <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-md">
              <ScrollLitText>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {t.formTitle}
                </h2>
                <p className="text-sm text-slate-400 mt-1 mb-6">{t.formSub}</p>
              </ScrollLitText>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.nameLbl}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.phoneFieldLbl}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.serviceLbl}
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-900"
                    >
                      {t.services.map((srv) => (
                        <option key={srv} value={srv}>
                          {srv}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.dateLbl}
                    </label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-900"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.pickupLbl}
                    </label>
                    <input
                      type="text"
                      required
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.dropLbl}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.dropPlaceholder}
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    {t.notesLbl}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={t.notesPlaceholder}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm py-3.5 px-5 rounded-xl transition shadow cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {t.submitBtn}
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>

          {/* Full-Width Google Maps Embed Card */}
          <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-md space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-yellow-400">
                  <Navigation className="w-3.5 h-3.5" />
                  {t.mapEyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                  {t.mapTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {t.mapDesc}
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 h-80 sm:h-96 w-full">
              <iframe
                title="Badwal Tour and Travel Location Map"
                src={MAP_EMBED_SRC}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}