"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  CheckCircle2,
  Compass,
  ArrowRight,
  Check,
  X,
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

const PACKAGE_IMAGES: Record<string, string> = {
  "barot-valley":
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
  "bir-billing":
    "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80",
  "manali-atal-tunnel":
    "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  "dharamshala-mcleodganj":
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
};

const packagesCopy = {
  en: {
    badge: "Himachal Tour Packages & Routes",
    heroTitleStart: "Tour Routes & Packages from ",
    heroDesc:
      "Plan weekend getaways or multi-day Himachal tours with Badwal Tour & Travel. Every itinerary can be customized for families, couples, and groups.",
    callPrefix: "Call",
    fleetBtn: "View Taxi Fleet",
    listEyebrow: "Curated Itineraries",
    listTitle: "Explore Himachal Tour Packages",
    filters: [
      { key: "All", label: "All" },
      { key: "Short Trip", label: "Short Trip" },
      { key: "Multi-Day Tour", label: "Multi-Day Tour" },
    ],
    includesLbl: "Includes:",
    excludesLbl: "Excludes:",
    inquireBtn: "Inquire on WhatsApp",
    callUsBtn: "Call Us",
    tourPackages: [
      {
        id: "barot-valley",
        title: "Barot Valley Nature Escape",
        duration: "1 Night / 2 Days",
        category: "Short Trip",
        startingFrom: "Starting from ₹4,500",
        route: "Joginder Nagar → Barot → Jhatingri",
        summary:
          "Peaceful valley getaway beside the Uhl River with pine forests, trout farm visits, and calm mountain air.",
        highlights: [
          "Uhl River riverside walks & trout farm",
          "Lush deodar and pine forest viewpoints",
          "Relaxed overnight stay in Barot Valley",
        ],
        includes: "Cab, fuel & driver allowance",
        excludes: "Parking, entry fees & optional stay",
      },
      {
        id: "bir-billing",
        title: "Bir Billing Adventure & Monasteries",
        duration: "1 Night / 2 Days",
        category: "Short Trip",
        startingFrom: "Starting from ₹3,800",
        route: "Joginder Nagar → Bir → Billing",
        summary:
          "Explore India's renowned paragliding destination, peaceful Tibetan monasteries, and scenic sunset cafes.",
        highlights: [
          "Billing takeoff & Bir landing site visit",
          "Tibetan monasteries & serene stupas",
          "Sunset viewpoints & local cafe hopping",
        ],
        includes: "Cab, fuel & local hill driver",
        excludes: "Paragliding ticket, parking & meals",
      },
      {
        id: "manali-atal-tunnel",
        title: "Manali, Solang & Atal Tunnel Tour",
        duration: "3 Nights / 4 Days",
        category: "Multi-Day Tour",
        startingFrom: "Starting from ₹14,500",
        route: "Joginder Nagar → Kullu → Manali → Solang",
        summary:
          "Classic Himachal mountain circuit covering temples, valley views, adventure spots, and high-altitude pass roads.",
        highlights: [
          "Hadimba Devi Temple, Vashisht & Mall Road",
          "Solang Valley & Atal Tunnel drive",
          "Scenic Kullu Valley & river viewpoints",
        ],
        includes: "Tour cab, fuel & driver allowance",
        excludes: "Toll, parking, snow pass & stay",
      },
      {
        id: "dharamshala-mcleodganj",
        title: "Dharamshala & McLeod Ganj Trip",
        duration: "2 Nights / 3 Days",
        category: "Multi-Day Tour",
        startingFrom: "Starting from ₹8,500",
        route: "Joginder Nagar → Palampur → Dharamshala",
        summary:
          "A refreshing blend of tea gardens, hilltop monasteries, waterfalls, and Dhauladhar mountain views.",
        highlights: [
          "Palampur tea gardens & scenic drive",
          "McLeod Ganj, Dalai Lama Temple & Bhagsunag",
          "HPCA Stadium & Naddi Sunset Point",
        ],
        includes: "Cab, fuel & experienced hill driver",
        excludes: "Toll, parking, entry tickets & stay",
      },
    ],
    routesEyebrow: "Frequent Corridors",
    routesTitle: "Popular Travel Routes",
    routesDesc:
      "Need point-to-point cab travel or a custom multi-stop route? Click any route for a quick WhatsApp quote.",
    popularRoutes: [
      { route: "Joginder Nagar ↔ Barot Valley", startingFrom: "Starting from ₹1,800" },
      { route: "Joginder Nagar ↔ Bir Billing", startingFrom: "Starting from ₹1,500" },
      { route: "Joginder Nagar ↔ Palampur & Baijnath", startingFrom: "Starting from ₹1,600" },
      { route: "Joginder Nagar ↔ Dharamshala & McLeod Ganj", startingFrom: "Starting from ₹2,400" },
      { route: "Joginder Nagar ↔ Kullu & Manali", startingFrom: "Starting from ₹4,200" },
      { route: "Joginder Nagar ↔ Chandigarh / Delhi Airport", startingFrom: "Starting from ₹4,500" },
    ],
    customTitle: "Want a Custom Himachal Tour Plan?",
    customDescStart: "Call ",
    customDescMid1: ", WhatsApp ",
    customDescMid2: ", or email ",
    customDescEnd: " to plan your trip.",
    contactBtn: "Contact Us",
  },
  hi: {
    badge: "हिमाचल टूर पैकेजेस और रूट्स",
    heroTitleStart: "जोगिंदर नगर से टूर रूट्स और पैकेजेस — ",
    heroDesc:
      "Badwal Tour & Travel के साथ वीकेंड ट्रिप या कई दिन के हिमाचल टूर की योजना बनाएं। परिवार, कपल्स और ग्रुप के अनुसार हर प्लान कस्टमाइज़ किया जा सकता है।",
    callPrefix: "कॉल करें",
    fleetBtn: "टैक्सी फ्लीट देखें",
    listEyebrow: "चुनिंदा यात्रा प्लान",
    listTitle: "हिमाचल टूर पैकेजेस देखें",
    filters: [
      { key: "All", label: "सभी" },
      { key: "Short Trip", label: "छोटी ट्रिप" },
      { key: "Multi-Day Tour", label: "मल्टी-डे टूर" },
    ],
    includesLbl: "शामिल है:",
    excludesLbl: "शामिल नहीं:",
    inquireBtn: "WhatsApp पर पूछताछ करें",
    callUsBtn: "कॉल करें",
    tourPackages: [
      {
        id: "barot-valley",
        title: "बरोट वैली नेचर एस्केप",
        duration: "1 रात / 2 दिन",
        category: "Short Trip",
        startingFrom: "शुरुआती ₹4,500 से",
        route: "जोगिंदर नगर → बरोट → झटिंगरी",
        summary:
          "उहल नदी के किनारे चीड़ के जंगलों, ट्राउट फार्म और शांत पहाड़ी हवा के बीच सुकूनभरी वैली ट्रिप।",
        highlights: [
          "उहल नदी किनारे वॉक और ट्राउट फार्म",
          "देवदार और चीड़ के जंगलों के व्यूप्वाइंट्स",
          "बरोट वैली में आरामदायक रात का ठहराव",
        ],
        includes: "कैब, फ्यूल और ड्राइवर भत्ता",
        excludes: "पार्किंग, एंट्री फीस और वैकल्पिक स्टे",
      },
      {
        id: "bir-billing",
        title: "बीर बिलिंग एडवेंचर और मठ",
        duration: "1 रात / 2 दिन",
        category: "Short Trip",
        startingFrom: "शुरुआती ₹3,800 से",
        route: "जोगिंदर नगर → बीर → बिलिंग",
        summary:
          "भारत के प्रसिद्ध पैराग्लाइडिंग स्थल, शांत तिब्बती मठों और खूबसूरत सनसेट कैफे का अनुभव करें।",
        highlights: [
          "बिलिंग टेकऑफ और बीर लैंडिंग साइट विज़िट",
          "तिब्बती मठ और शांत स्तूप",
          "सनसेट व्यूप्वाइंट्स और लोकल कैफे",
        ],
        includes: "कैब, फ्यूल और लोकल पहाड़ी ड्राइवर",
        excludes: "पैराग्लाइडिंग टिकट, पार्किंग और भोजन",
      },
      {
        id: "manali-atal-tunnel",
        title: "मनाली, सोलंग और अटल टनल टूर",
        duration: "3 रात / 4 दिन",
        category: "Multi-Day Tour",
        startingFrom: "शुरुआती ₹14,500 से",
        route: "जोगिंदर नगर → कुल्लू → मनाली → सोलंग",
        summary:
          "मंदिरों, वैली नज़ारों, एडवेंचर स्पॉट्स और ऊंचे पहाड़ी दर्रों वाला लोकप्रिय हिमाचल सर्किट।",
        highlights: [
          "हिडिंबा देवी मंदिर, वशिष्ठ और मॉल रोड",
          "सोलंग वैली और अटल टनल ड्राइव",
          "खूबसूरत कुल्लू वैली और नदी व्यूप्वाइंट्स",
        ],
        includes: "टूर कैब, फ्यूल और ड्राइवर भत्ता",
        excludes: "टोल, पार्किंग, स्नो पास और स्टे",
      },
      {
        id: "dharamshala-mcleodganj",
        title: "धर्मशाला और मैक्लोडगंज ट्रिप",
        duration: "2 रात / 3 दिन",
        category: "Multi-Day Tour",
        startingFrom: "शुरुआती ₹8,500 से",
        route: "जोगिंदर नगर → पालमपुर → धर्मशाला",
        summary:
          "चाय बागानों, पहाड़ी मठों, झरनों और धौलाधार पर्वतमाला के नज़ारों का बेहतरीन संगम।",
        highlights: [
          "पालमपुर चाय बागान और खूबसूरत ड्राइव",
          "मैक्लोडगंज, दलाई लामा मंदिर और भागसूनाग",
          "HPCA स्टेडियम और नड्डी सनसेट प्वाइंट",
        ],
        includes: "कैब, फ्यूल और अनुभवी पहाड़ी ड्राइवर",
        excludes: "टोल, पार्किंग, एंट्री टिकट और स्टे",
      },
    ],
    routesEyebrow: "लोकप्रिय रूट्स",
    routesTitle: "प्रमुख यात्रा रूट्स",
    routesDesc:
      "पॉइंट-टू-पॉइंट कैब या कस्टम मल्टी-स्टॉप रूट चाहिए? तुरंत WhatsApp कोट के लिए किसी भी रूट पर क्लिक करें।",
    popularRoutes: [
      { route: "जोगिंदर नगर ↔ बरोट वैली", startingFrom: "शुरुआती ₹1,800 से" },
      { route: "जोगिंदर नगर ↔ बीर बिलिंग", startingFrom: "शुरुआती ₹1,500 से" },
      { route: "जोगिंदर नगर ↔ पालमपुर और बैजनाथ", startingFrom: "शुरुआती ₹1,600 से" },
      { route: "जोगिंदर नगर ↔ धर्मशाला और मैक्लोडगंज", startingFrom: "शुरुआती ₹2,400 से" },
      { route: "जोगिंदर नगर ↔ कुल्लू और मनाली", startingFrom: "शुरुआती ₹4,200 से" },
      { route: "जोगिंदर नगर ↔ चंडीगढ़ / दिल्ली एयरपोर्ट", startingFrom: "शुरुआती ₹4,500 से" },
    ],
    customTitle: "क्या आपको कस्टम हिमाचल टूर प्लान चाहिए?",
    customDescStart: "अपनी ट्रिप प्लान करने के लिए ",
    customDescMid1: " पर कॉल करें, WhatsApp ",
    customDescMid2: " पर मैसेज करें या ",
    customDescEnd: " पर ईमेल करें।",
    contactBtn: "संपर्क करें",
  },
};

export default function PackagesPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? packagesCopy.hi : packagesCopy.en;

  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredPackages =
    selectedFilter === "All"
      ? t.tourPackages
      : t.tourPackages.filter((pkg) => pkg.category === selectedFilter);

  const handlePackageInquiry = (
    title: string,
    duration: string,
    startingFrom: string
  ) => {
    const message = isHindi
      ? `नमस्ते Badwal Tour & Travel,%0Aमुझे इस टूर पैकेज की जानकारी और किराया चाहिए:%0A• पैकेज: ${title} (${duration})%0A• दिखाया गया रेट: ${startingFrom}`
      : `Hello Badwal Tour & Travel,%0AI would like itinerary details and pricing for this tour package:%0A• Package: ${title} (${duration})%0A• Shown Rate: ${startingFrom}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const handleRouteInquiry = (route: string, startingFrom: string) => {
    const message = isHindi
      ? `नमस्ते Badwal Tour & Travel,%0Aमुझे इस रूट का किराया और कैब विवरण चाहिए: *${route}* (${startingFrom})।`
      : `Hello Badwal Tour & Travel,%0AI would like fare and cab details for route: *${route}* (${startingFrom}).`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            {t.badge}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                {t.heroTitleStart}
                <span className="text-yellow-400">
                  {isHindi ? "Badwal Tour & Travel" : "Joginder Nagar"}
                </span>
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

      {/* Filter & Packages Grid */}
      <section className="py-14 sm:py-18 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                {t.listEyebrow}
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
                {t.listTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.filters.map((tab) => (
                <button
                  type="button"
                  key={tab.key}
                  onClick={() => setSelectedFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedFilter === tab.key
                      ? "bg-yellow-400 text-slate-950 shadow"
                      : "bg-slate-950 text-slate-300 border border-slate-700 hover:border-yellow-400/40 hover:text-yellow-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </ScrollLitText>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {filteredPackages.map((pkg) => (
              <SpotlightTiltCard key={pkg.id} className="h-full">
                <div className="bg-slate-950 rounded-2xl border border-slate-800 hover:border-yellow-400/40 overflow-hidden shadow-md hover:shadow-xl transition flex flex-col justify-between h-full">
                  <div>
                    <div className="h-56 overflow-hidden">
                      <img
                        src={PACKAGE_IMAGES[pkg.id]}
                        alt={pkg.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-yellow-300 mb-2">
                        <span className="inline-flex items-center gap-1 bg-yellow-400/15 border border-yellow-400/30 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5 text-yellow-400" />
                          {pkg.duration}
                        </span>
                        <span className="text-yellow-400 font-bold">
                          {pkg.startingFrom}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {pkg.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-1.5 mt-1.5">
                        <MapPin className="w-4 h-4 text-yellow-400 shrink-0" />
                        <span>{pkg.route}</span>
                      </p>

                      <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                        {pkg.summary}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300">
                        {pkg.highlights.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-3 border-t border-slate-800 space-y-1 text-xs text-slate-400">
                        <p className="flex items-start gap-2 text-slate-300">
                          <Check className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-white">
                              {t.includesLbl}
                            </strong>{" "}
                            {pkg.includes}
                          </span>
                        </p>
                        <p className="flex items-start gap-2">
                          <X className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-slate-300">
                              {t.excludesLbl}
                            </strong>{" "}
                            {pkg.excludes}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3 relative z-20">
                    <MagneticButton className="flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          handlePackageInquiry(
                            pkg.title,
                            pkg.duration,
                            pkg.startingFrom
                          )
                        }
                        className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-sm font-semibold py-3 px-4 rounded-xl transition cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {t.inquireBtn}
                      </button>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href={`tel:${CALL_PHONE}`}
                        className="inline-flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-yellow-400/40 text-yellow-300 text-sm font-semibold py-3 px-4 rounded-xl transition"
                      >
                        <Phone className="w-4 h-4 text-yellow-400" />
                        {t.callUsBtn}
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes Section */}
      <section className="py-14 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              {t.routesEyebrow}
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              {t.routesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              {t.routesDesc}
            </p>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.popularRoutes.map((item, i) => (
              <SpotlightTiltCard key={i}>
                <button
                  type="button"
                  onClick={() => handleRouteInquiry(item.route, item.startingFrom)}
                  className="w-full text-left rounded-xl border border-slate-800 hover:border-yellow-400/35 bg-slate-900 px-4 py-3.5 text-sm font-medium text-slate-200 flex items-center justify-between gap-3 transition cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" />
                    <span>{item.route}</span>
                  </span>
                  <span className="text-xs font-bold text-yellow-400 shrink-0">
                    {item.startingFrom}
                  </span>
                </button>
              </SpotlightTiltCard>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-slate-900 border border-yellow-400/25 text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold">{t.customTitle}</h3>
              <p className="text-sm text-slate-300 mt-1">
                {t.customDescStart}
                <span className="text-yellow-400 font-semibold">
                  {CALL_PHONE_DISPLAY}
                </span>
                {t.customDescMid1}
                <span className="text-yellow-400 font-semibold">
                  {WHATSAPP_DISPLAY}
                </span>
                {t.customDescMid2}
                <span className="text-yellow-400 font-semibold">
                  {BUSINESS_EMAIL}
                </span>
                {t.customDescEnd}
              </p>
            </div>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition shrink-0"
              >
                {t.contactBtn}
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}