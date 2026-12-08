"use client";

import Link from "next/link";
import {
  Car,
  Users,
  CheckCircle2,
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Clock,
  ArrowRight,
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

const taxiCopy = {
  en: {
    badge: "24/7 Taxi Fleet • Joginder Nagar, Himachal Pradesh",
    heroTitleStart: "Taxi & Cab Fleet in ",
    heroDesc:
      "Book a Hatchback, Sedan, SUV, or Tempo Traveller with Badwal Tour & Travel based on your group size and route. Driven by experienced local hill drivers with fast booking support.",
    callPrefix: "Call",
    routesBtn: "Tour Routes",
    fleetEyebrow: "Choose Your Vehicle",
    fleetTitle: "Available Taxis for Hire",
    luggagePrefix: "Luggage Capacity:",
    bookWaBtn: "Book on WhatsApp",
    callNowBtn: "Call Now",
    taxiFleet: [
      {
        name: "Hatchback (Alto / WagonR)",
        category: "Budget Hill Cab",
        seats: "4+1 Seater",
        luggage: "2 Small Bags",
        startingFrom: "Starting from ₹14/km",
        description:
          "Ideal and budget-friendly choice for solo travelers, couples, and short or local trips around Joginder Nagar, Barot Valley, and Bir Billing.",
        highlights: [
          "Economical fare for short and local hill routes",
          "Easy maneuvering on narrow mountain roads",
          "Clean seats and dependable hill performance",
        ],
      },
      {
        name: "Sedan (Swift Dzire / Etios)",
        category: "Comfort Family Cab",
        seats: "4+1 Seater",
        luggage: "3 Medium Bags",
        startingFrom: "Starting from ₹16/km",
        description:
          "Comfortable option for family tours, Manali or Dharamshala trips, and pick-and-drop transfers to Chandigarh, Pathankot, or Delhi.",
        highlights: [
          "Practical boot space for family luggage",
          "Smooth highway and hill driving comfort",
          "AC and heater available as needed",
        ],
      },
      {
        name: "SUV / MUV (Ertiga / Innova Crysta)",
        category: "Spacious Group & Tour Cab",
        seats: "6+1 / 7+1 Seater",
        luggage: "4–5 Large Bags",
        startingFrom: "Starting from ₹20/km",
        description:
          "Best suited for larger families and groups planning multi-day Himachal tours, steep mountain climbs, and comfortable long-distance travel.",
        highlights: [
          "Generous legroom and spacious three-row seating",
          "Strong power for high-altitude mountain roads",
          "Experienced local Himachal driver",
        ],
      },
      {
        name: "Tempo Traveller",
        category: "Group & Event Coach",
        seats: "12 / 17 Seater",
        luggage: "Full Group Luggage",
        startingFrom: "Starting from ₹32/km",
        description:
          "Designed for group outings, family events, destination travel, and corporate teams exploring Himachal Pradesh together.",
        highlights: [
          "Push-back seats and group-friendly cabin",
          "Ample space for bags and travel gear",
          "Coordinated support for group itineraries",
        ],
      },
    ],
    serveTitle: "How We Serve You",
    serveDesc:
      "Reliable cab support for short local rides, sightseeing, and outstation Himachal journeys.",
    serviceTypes: [
      {
        title: "Local Sightseeing & Valley Rides",
        desc: "Flexible local cabs from Joginder Nagar to Barot Valley, Bir Billing, Palampur, and nearby scenic viewpoints.",
      },
      {
        title: "Outstation Himachal Cabs",
        desc: "One-way and round-trip taxi service to Manali, Kasol, Kullu, Dharamshala, McLeod Ganj, and Shimla.",
      },
      {
        title: "Airport & Railway Transfers",
        desc: "Punctual pick-and-drop service for Chandigarh, Kangra (Gaggal), Amritsar, or Delhi airports and railway stations.",
      },
    ],
    locBadge: "Joginder Nagar, Himachal Pradesh",
    customTitle: "Need a Custom Route or Fare Quote?",
    customDescStart: "Call ",
    customDescMid1: ", WhatsApp ",
    customDescMid2: ", or email ",
    customDescEnd: ".",
    contactPageBtn: "Go to Contact Page",
  },
  hi: {
    badge: "24/7 टैक्सी फ्लीट • जोगिंदर नगर, हिमाचल प्रदेश",
    heroTitleStart: "जोगिंदर नगर में टैक्सी और कैब फ्लीट — ",
    heroDesc:
      "अपने ग्रुप साइज और रूट के अनुसार Badwal Tour & Travel के साथ हैचबैक, सेडान, SUV या टेम्पो ट्रैवलर बुक करें। अनुभवी लोकल पहाड़ी ड्राइवरों और तेज़ बुकिंग सपोर्ट के साथ।",
    callPrefix: "कॉल करें",
    routesBtn: "टूर रूट्स",
    fleetEyebrow: "अपनी गाड़ी चुनें",
    fleetTitle: "किराए के लिए उपलब्ध टैक्सियां",
    luggagePrefix: "सामान क्षमता:",
    bookWaBtn: "WhatsApp पर बुक करें",
    callNowBtn: "अभी कॉल करें",
    taxiFleet: [
      {
        name: "हैचबैक (Alto / WagonR)",
        category: "बजट हिल कैब",
        seats: "4+1 सीटर",
        luggage: "2 छोटे बैग",
        startingFrom: "शुरुआती ₹14/किमी से",
        description:
          "अकेले यात्रियों, कपल्स और जोगिंदर नगर, बरोट वैली व बीर बिलिंग के आसपास लोकल या छोटी ट्रिप्स के लिए बेहतरीन और किफायती विकल्प।",
        highlights: [
          "लोकल और छोटे पहाड़ी रूट्स के लिए किफायती किराया",
          "संकरी पहाड़ी सड़कों पर आसान ड्राइविंग",
          "साफ़ सीट्स और भरोसेमंद पहाड़ी परफॉर्मेंस",
        ],
      },
      {
        name: "सेडान (Swift Dzire / Etios)",
        category: "आरामदायक फैमिली कैब",
        seats: "4+1 सीटर",
        luggage: "3 मीडियम बैग",
        startingFrom: "शुरुआती ₹16/किमी से",
        description:
          "फैमिली टूर, मनाली या धर्मशाला ट्रिप और चंडीगढ़, पठानकोट या दिल्ली पिक-एंड-ड्रॉप के लिए आरामदायक विकल्प।",
        highlights: [
          "परिवार के सामान के लिए व्यावहारिक बूट स्पेस",
          "हाईवे और पहाड़ दोनों पर स्मूद सफर",
          "ज़रूरत अनुसार AC और हीटर उपलब्ध",
        ],
      },
      {
        name: "SUV / MUV (Ertiga / Innova Crysta)",
        category: "स्पेशियस ग्रुप और टूर कैब",
        seats: "6+1 / 7+1 सीटर",
        luggage: "4–5 बड़े बैग",
        startingFrom: "शुरुआती ₹20/किमी से",
        description:
          "बड़े परिवारों और कई दिन के हिमाचल टूर, खड़ी चढ़ाई और लंबी दूरी के आरामदायक सफर के लिए सबसे उपयुक्त।",
        highlights: [
          "बेहतर लेगरूम और तीन-रो में आरामदायक सीटिंग",
          "ऊंचे पहाड़ी रास्तों के लिए दमदार पावर",
          "अनुभवी लोकल हिमाचल ड्राइवर",
        ],
      },
      {
        name: "टेम्पो ट्रैवलर",
        category: "ग्रुप और इवेंट कोच",
        seats: "12 / 17 सीटर",
        luggage: "पूरे ग्रुप का सामान",
        startingFrom: "शुरुआती ₹32/किमी से",
        description:
          "ग्रुप आउटिंग, पारिवारिक आयोजनों, डेस्टिनेशन ट्रैवल और हिमाचल घूमने वाली टीमों के लिए खास तौर पर तैयार।",
        highlights: [
          "पुश-बैक सीट्स और ग्रुप के अनुकूल केबिन",
          "बैग्स और ट्रैवल गियर के लिए पर्याप्त जगह",
          "ग्रुप यात्रा प्लान के लिए बेहतर तालमेल",
        ],
      },
    ],
    serveTitle: "हमारी सेवाएं कैसी हैं",
    serveDesc:
      "लोकल राइड्स, साइटसीइंग और आउटस्टेशन हिमाचल यात्राओं के लिए भरोसेमंद कैब सपोर्ट।",
    serviceTypes: [
      {
        title: "लोकल साइटसीइंग और वैली राइड्स",
        desc: "जोगिंदर नगर से बरोट वैली, बीर बिलिंग, पालमपुर और आसपास के व्यूप्वाइंट्स के लिए लचीली लोकल कैब।",
      },
      {
        title: "आउटस्टेशन हिमाचल कैब्स",
        desc: "मनाली, कसोल, कुल्लू, धर्मशाला, मैक्लोडगंज और शिमला के लिए वन-वे और राउंड-ट्रिप टैक्सी सेवा।",
      },
      {
        title: "एयरपोर्ट और रेलवे ट्रांसफर",
        desc: "चंडीगढ़, कांगड़ा (गग्गल), अमृतसर या दिल्ली एयरपोर्ट और रेलवे स्टेशनों के लिए समय पर पिक-एंड-ड्रॉप।",
      },
    ],
    locBadge: "जोगिंदर नगर, हिमाचल प्रदेश",
    customTitle: "क्या आपको कस्टम रूट या किराए का अनुमान चाहिए?",
    customDescStart: "",
    customDescMid1: " पर कॉल करें, WhatsApp ",
    customDescMid2: " पर मैसेज करें या ",
    customDescEnd: " पर ईमेल करें।",
    contactPageBtn: "संपर्क पेज पर जाएं",
  },
};

export default function TaxiPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? taxiCopy.hi : taxiCopy.en;

  const handleBookCab = (cabName: string, startingFrom: string) => {
    const message = isHindi
      ? `नमस्ते Badwal Tour & Travel,%0Aमुझे *${cabName}* टैक्सी (${startingFrom}) बुक करनी है।%0Aपिकअप: जोगिंदर नगर / लोकेशन%0Aकृपया उपलब्धता और किराए की जानकारी दें।`
      : `Hello Badwal Tour & Travel,%0AI would like to book a *${cabName}* taxi (${startingFrom}).%0APickup: Joginder Nagar / Location%0APlease share availability and fare details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Banner */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <ShieldCheck className="w-4 h-4" />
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
                  href="/packages"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  {t.routesBtn}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Cards */}
      <section className="py-14 sm:py-18 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="mb-10">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              {t.fleetEyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              {t.fleetTitle}
            </h2>
          </ScrollLitText>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {t.taxiFleet.map((cab, index) => (
              <SpotlightTiltCard key={index} className="h-full">
                <div className="bg-slate-950 rounded-2xl border border-slate-800 hover:border-yellow-400/40 p-6 sm:p-7 shadow-md hover:shadow-xl transition flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-yellow-400/15 text-yellow-300 border border-yellow-400/30 px-3 py-1 rounded-full">
                        <Car className="w-3.5 h-3.5" />
                        {cab.category}
                      </span>
                      <span className="text-xs font-bold text-yellow-400">
                        {cab.startingFrom}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {cab.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-900 text-slate-200 border border-slate-700 px-3 py-1 rounded-full">
                        <Users className="w-3.5 h-3.5 text-yellow-400" />
                        {cab.seats}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mt-1.5">
                      {t.luggagePrefix} {cab.luggage}
                    </p>

                    <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                      {cab.description}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs sm:text-sm text-slate-300">
                      {cab.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row gap-3 relative z-20">
                    <MagneticButton className="flex-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleBookCab(cab.name, cab.startingFrom)
                        }
                        className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm py-3 px-4 rounded-xl transition cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        {t.bookWaBtn}
                      </button>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href={`tel:${CALL_PHONE}`}
                        className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 font-semibold text-sm py-3 px-4 rounded-xl transition"
                      >
                        <Phone className="w-4 h-4 text-yellow-400" />
                        {t.callNowBtn}
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Taxi Service Categories */}
      <section className="py-14 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              {t.serveTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              {t.serveDesc}
            </p>
          </ScrollLitText>

          <div className="grid md:grid-cols-3 gap-6">
            {t.serviceTypes.map((service, i) => (
              <SpotlightTiltCard key={i} className="h-full">
                <div className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 p-6 h-full">
                  <div className="w-10 h-10 rounded-xl bg-yellow-400 text-slate-950 flex items-center justify-center font-bold mb-4">
                    <Clock className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>

          {/* Direct Contact Strip */}
          <div className="mt-12 rounded-2xl bg-slate-900 border border-yellow-400/25 text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-yellow-400 text-xs font-semibold uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                {t.locBadge}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">{t.customTitle}</h3>
              <p className="text-sm text-slate-300">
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

            <div className="flex flex-wrap gap-3">
              <MagneticButton>
                <a
                  href={`tel:${CALL_PHONE}`}
                  className="inline-block bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition"
                >
                  {t.callPrefix} {CALL_PHONE_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-block bg-slate-950 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 font-semibold text-sm px-5 py-3 rounded-xl transition"
                >
                  {t.contactPageBtn}
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}