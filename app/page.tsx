"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Compass,
  Clock,
  Award,
  MapPin,
  Phone,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Calculator,
  Star,
  Sparkles,
  Car,
  Users,
  Briefcase,
  Check,
  X as XIcon,
} from "lucide-react";
import Hero from "@/components/Hero";
import TrustDetails from "@/components/TrustDetails";
import { useLanguage } from "@/components/LanguageProvider";
import MagneticButton from "@/components/MagneticButton";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";
import ScrollLitText from "@/components/ScrollLitText";

const WHATSAPP_NUMBER = "919805493778";
const WHATSAPP_DISPLAY = "+91 98054 93778";
const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";

const PACKAGE_IMAGES = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80",
];

const FLEET_IMAGES = [
  "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=1000&q=80",
];

const ROUTE_IMAGES = [
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1511919884226-fade39734ada?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80",
];

const cabCategories: Record<string, { label: string; factor: number }> = {
  alto_wagonr: { label: "Alto / WagonR (4+1)", factor: 1 },
  swift_dzire: { label: "Swift / Dzire (4+1)", factor: 1.2 },
  etios: { label: "Toyota Etios (4+1)", factor: 1.25 },
  aura_amaze: { label: "Hyundai Aura / Amaze (4+1)", factor: 1.25 },
  ertiga: { label: "Maruti Ertiga (6+1)", factor: 1.45 },
  bolero: { label: "Mahindra Bolero / Camper (7+1)", factor: 1.5 },
  scorpio: { label: "Mahindra Scorpio / Scorpio-N (7+1)", factor: 1.7 },
  innova_crysta: { label: "Innova Crysta (7+1)", factor: 1.85 },
  fortuner: { label: "Toyota Fortuner (6+1)", factor: 2.3 },
  tempo_traveller: { label: "Tempo Traveller (12 / 17 Seater)", factor: 2.4 },
  urbania_coach: { label: "Force Urbania / Mini Coach", factor: 2.85 },
};

const pageCopy = {
  en: {
    seasonal:
      "Seasonal Highlights: Snow Season Cabs for Solang & Manali • Paragliding & Valley Trips to Bir Billing & Barot",
    stripRight: "Local Joginder Nagar Drivers • Verified Cabs • 24/7 Support",
    whyEyebrow: "Why Travel With Us",
    whyTitle: "Built for Smooth Mountain Journeys",
    whySub:
      "Every trip from Joginder Nagar combines local road experience, clean vehicles, and direct human support.",
    whyChooseUs: [
      {
        icon: Compass,
        title: "Local Hill Road Mastery",
        description:
          "Based in Joginder Nagar, our drivers know mountain bends, valley routes, seasonal weather shifts, and scenic viewpoints across Himachal.",
      },
      {
        icon: ShieldCheck,
        title: "Safe & Well-Kept Cabs",
        description:
          "Clean interiors, dependable brakes and hill power, and calm driving make every ride comfortable for families, elders, and solo travelers.",
      },
      {
        icon: Clock,
        title: "24/7 Pickup & Support",
        description:
          "Early morning airport drops, late evening pickups, or multi-day tour itineraries—we stay reachable by call and WhatsApp round the clock.",
      },
      {
        icon: Award,
        title: "Transparent & Flexible Plans",
        description:
          "Pick from budget hatchbacks, sedans, spacious SUVs, or tempo travellers with route plans tailored to your pace and stops.",
      },
    ],
    pkgEyebrow: "Himachal Packages",
    pkgTitle: "Popular Tour Packages from Joginder Nagar",
    pkgSub: "Customized itineraries, clean cabs, and trusted local hill guidance.",
    pkgIncludesLbl: "Includes:",
    pkgExcludesLbl: "Excludes:",
    pkgCta: "Inquire on WhatsApp",
    packages: [
      {
        title: "Barot Valley Nature Escape",
        duration: "1 Night / 2 Days",
        price: "Starting from ₹4,500",
        route: "Joginder Nagar → Barot → Jhatingri",
        highlights: [
          "Uhl River Trout Fishing",
          "Pine Forest Walks",
          "Peaceful Riverside Stay",
        ],
        includes: "Cab, fuel & driver allowance",
        excludes: "Parking, entry fees & optional stay",
        waMsg: "Barot Valley Nature Escape (1N/2D)",
      },
      {
        title: "Bir Billing Adventure & Monasteries",
        duration: "1 Night / 2 Days",
        price: "Starting from ₹3,800",
        route: "Joginder Nagar → Bir → Billing",
        highlights: [
          "World-Famous Paragliding",
          "Tibetan Monasteries",
          "Sunset Café & Landing Site",
        ],
        includes: "Cab, fuel & local hill driver",
        excludes: "Paragliding ticket, parking & meals",
        waMsg: "Bir Billing Adventure & Monasteries (1N/2D)",
      },
      {
        title: "Manali, Solang & Atal Tunnel Tour",
        duration: "3 Nights / 4 Days",
        price: "Starting from ₹14,500",
        route: "Joginder Nagar → Kullu → Manali",
        highlights: [
          "Hadimba Temple & Mall Road",
          "Solang Valley Snow & Adventure",
          "Atal Tunnel & Sissu",
        ],
        includes: "Tour cab, fuel & driver allowance",
        excludes: "Toll, parking, snow pass & stay",
        waMsg: "Manali, Solang & Atal Tunnel Tour (3N/4D)",
      },
      {
        title: "Dharamshala & McLeod Ganj Trip",
        duration: "2 Nights / 3 Days",
        price: "Starting from ₹8,500",
        route: "Joginder Nagar → Palampur → Dharamshala",
        highlights: [
          "Dalai Lama Temple & Bhagsunag",
          "HPCA Stadium & Tea Gardens",
          "Naddi Sunset Point",
        ],
        includes: "Cab, fuel & experienced hill driver",
        excludes: "Toll, parking, entry tickets & stay",
        waMsg: "Dharamshala & McLeod Ganj Trip (2N/3D)",
      },
    ],
    fleetEyebrow: "Our Taxi Fleet",
    fleetTitle: "Cabs Ready for Himachal Roads",
    fleetSub:
      "Choose from hatchbacks, sedans, SUVs, and tempo travellers based on your group size and luggage.",
    fleetCta: "Book Cab on WhatsApp",
    fleet: [
      {
        badge: "Budget Hatchback",
        name: "Alto / WagonR",
        rate: "Starting from ₹14/km",
        desc: "Best for solo travelers, couples, and quick local/valley rides.",
        seats: "4+1 Seats",
        bags: "2 Bags",
      },
      {
        badge: "Comfortable Sedan",
        name: "Swift / Dzire / Etios / Aura",
        rate: "Starting from ₹16/km",
        desc: "Smooth highway and hill comfort for families and airport drops.",
        seats: "4+1 Seats",
        bags: "2–3 Bags",
      },
      {
        badge: "Family MUV / Hill SUV",
        name: "Maruti Ertiga / Bolero",
        rate: "Starting from ₹20/km",
        desc: "Spacious seating and strong hill capability for Himachal tours.",
        seats: "6+1 / 7+1 Seats",
        bags: "3–4 Bags",
      },
      {
        badge: "Premium & Power SUV",
        name: "Scorpio / Innova Crysta / Fortuner",
        rate: "Starting from ₹25/km",
        desc: "High road clearance, long-route comfort, and strong mountain pull.",
        seats: "6+1 / 7+1 Seats",
        bags: "4–5 Bags",
      },
      {
        badge: "Group Tour Van",
        name: "Tempo Traveller (12 / 17 Seater)",
        rate: "Starting from ₹32/km",
        desc: "Ideal for family groups, friends, and multi-day Himachal trips.",
        seats: "12–17 Seats",
        bags: "6–10 Bags",
      },
      {
        badge: "Large Group Coach",
        name: "Force Urbania / Mini Coach",
        rate: "On Request",
        desc: "Spacious group travel for larger tours, events, and outstation trips.",
        seats: "17–26 Seats",
        bags: "10+ Bags",
      },
    ],
    routesEyebrow: "Frequent Corridors",
    routesTitle: "Popular Taxi Routes",
    routesSub:
      "Indicative starting rates shown below. Click any route to ask for instant cab options and fare details on WhatsApp.",
    seeAllRoutes: "See All Tour Routes",
    getQuote: "Get Quote for This Route",
    featuredRoutes: [
      {
        fromTo: "Joginder Nagar ↔ Barot Valley",
        tag: "Nature & Trout",
        startingFrom: "Starting from ₹1,800",
        note: "Peaceful riverside & pine forest drive via Jhatingri or Ghatasani.",
      },
      {
        fromTo: "Joginder Nagar ↔ Bir Billing",
        tag: "Adventure & Monasteries",
        startingFrom: "Starting from ₹1,500",
        note: "Quick hill ride to paragliding takeoff/landing sites and monasteries.",
      },
      {
        fromTo: "Joginder Nagar ↔ Kullu & Manali",
        tag: "Multi-Day Hill Tour",
        startingFrom: "Starting from ₹4,200",
        note: "Scenic valley drive toward Manali, Solang Valley, and Atal Tunnel.",
      },
      {
        fromTo: "Joginder Nagar ↔ Dharamshala & McLeod Ganj",
        tag: "Dhauladhar Views",
        startingFrom: "Starting from ₹2,400",
        note: "Via Palampur tea gardens to monasteries, waterfalls, and Naddi.",
      },
      {
        fromTo: "Joginder Nagar ↔ Chandigarh Airport / City",
        tag: "Airport & Highway",
        startingFrom: "Starting from ₹4,500",
        note: "Dependable pick-and-drop transfers for flights, trains, and family visits.",
      },
      {
        fromTo: "Joginder Nagar ↔ Delhi / NCR",
        tag: "Outstation Drop",
        startingFrom: "Starting from ₹9,500",
        note: "Comfortable long-distance cab travel with planned rest and meal stops.",
      },
    ],
    estEyebrow: "Approx Fare Estimate",
    estTitle: "Check Quick Trip Estimate",
    estSub:
      "Approx starting estimate based on distance and vehicle type (excluding tolls, parking, or state taxes unless agreed).",
    estRouteLbl: "Route / Distance",
    estDistLbl: "Distance (km)",
    estCabLbl: "Cab Category",
    estApproxPrefix: "Approx Estimate",
    estStartingPrefix: "Starting from",
    estSelectedPrefix: "Selected:",
    estConfirmBtn: "Confirm Estimate on WhatsApp",
    farePresets: [
      { label: "Bir Billing (Approx. 35 km)", km: 35, baseStarting: 1500 },
      { label: "Barot Valley (Approx. 45 km)", km: 45, baseStarting: 1800 },
      { label: "Dharamshala / McLeod Ganj (Approx. 70 km)", km: 70, baseStarting: 2400 },
      { label: "Kullu / Manali (Approx. 135 km)", km: 135, baseStarting: 4200 },
      { label: "Chandigarh Airport / City (Approx. 235 km)", km: 235, baseStarting: 4500 },
      { label: "Custom Distance (Enter km)", km: 100, baseStarting: 2500 },
    ],
    stepsEyebrow: "How It Works",
    stepsTitle: "Book Your Ride in 3 Easy Steps",
    stepsSub: "No complicated forms—just direct, fast coordination for your trip.",
    bookingSteps: [
      {
        step: "01",
        title: "Share Route & Date",
        text: "Tell us your pickup point, destination, travel date, and group size via the booking form, WhatsApp, or a quick phone call.",
      },
      {
        step: "02",
        title: "Choose Your Cab or Package",
        text: "Pick a Hatchback, Sedan, SUV, or Tempo Traveller—or go with a ready or custom Himachal tour route.",
      },
      {
        step: "03",
        title: "On-Time Pickup & Ride",
        text: "Your driver arrives on schedule from Joginder Nagar for a smooth, safe, and memorable journey.",
      },
    ],
    bannerTitle: "Ready to Plan Your Next Himachal Trip?",
    bannerSub: `Call ${CALL_PHONE_DISPLAY} or WhatsApp ${WHATSAPP_DISPLAY} or email ${BUSINESS_EMAIL} for cabs, tour routes, and custom itineraries.`,
    contactPageBtn: "Contact Page",
    reviewsEyebrow: "Traveler Feedback",
    reviewsTitle: "What Riders Say",
    customerReviews: [
      {
        name: "Sunil",
        route: "Joginder Nagar → Barot Valley",
        rating: "★★★★★",
        review:
          "Smooth pickup and calm hill driving even on narrow valley turns. Clean cab and helpful driver throughout the trip.",
      },
      {
        name: "Karan",
        route: "Joginder Nagar → Bir Billing",
        rating: "★★★★★",
        review:
          "Booked cab for paragliding and monastery sightseeing. On-time arrival and clear communication on WhatsApp.",
      },
      {
        name: "Balbir",
        route: "Chandigarh → Joginder Nagar",
        rating: "★★★★★",
        review:
          "Reliable airport pickup with family luggage. Felt safe and comfortable on highway and mountain stretches.",
      },
      {
        name: "Santosh",
        route: "Joginder Nagar → Manali & Solang",
        rating: "★★★★★",
        review:
          "Great local knowledge of weather and road conditions. Flexible halts and polite service for a multi-day family tour.",
      },
    ],
    faqEyebrow: "Common Questions",
    faqTitle: "Traveler FAQs",
    faqs: [
      {
        q: "How do I book a taxi or tour package?",
        a: `You can message directly on WhatsApp (${WHATSAPP_DISPLAY}), call ${CALL_PHONE_DISPLAY}, or use the route quote buttons for fast confirmation.`,
      },
      {
        q: "Do you provide airport and railway station pickups?",
        a: "Yes, we offer pickup and drop cab services connecting Joginder Nagar and nearby areas with Chandigarh, Kangra (Gaggal), Amritsar, Pathankot, and Delhi.",
      },
      {
        q: "Can we customize our Himachal tour stops?",
        a: "Yes. Whether you want extra sightseeing halts in Barot, Bir Billing, Palampur, Dharamshala, or Manali, we can adjust the plan around your group's comfort.",
      },
      {
        q: "What payment methods are accepted?",
        a: "We accept UPI, bank transfer, and cash. Advance confirmation and balance terms are shared clearly before your trip starts.",
      },
      {
        q: "Are there extra night charges, tolls, or parking fees?",
        a: "Base fares are indicative starting estimates. State border taxes, toll plazas, parking charges, or late-night/early-morning driving allowances (if applicable) are confirmed upfront.",
      },
      {
        q: "What about luggage space and trip changes or cancellation?",
        a: "Please share your luggage count in advance so we can suggest the right boot space (Hatchback, Sedan, SUV, or Tempo Traveller). For date changes or cancellation, contact us as early as possible.",
      },
    ],
  },
  hi: {
    seasonal:
      "सीज़नल खास: सोलंग और मनाली के लिए स्नो सीज़न कैब • बीर बिलिंग और बरोट के लिए पैराग्लाइडिंग व वैली ट्रिप्स",
    stripRight: "जोगिंदर नगर के लोकल ड्राइवर • जांची-परखी गाड़ियां • 24/7 सहायता",
    whyEyebrow: "हमें क्यों चुनें",
    whyTitle: "पहाड़ी सफर के लिए भरोसेमंद सर्विस",
    whySub:
      "जोगिंदर नगर से हर यात्रा में लोकल रास्तों का अनुभव, साफ़ गाड़ियां और सीधी सहायता मिलती है।",
    whyChooseUs: [
      {
        icon: Compass,
        title: "पहाड़ी रास्तों की पूरी जानकारी",
        description:
          "जोगिंदर नगर में स्थित हमारे ड्राइवरों को पहाड़ी मोड़ों, वैली रूट्स, मौसम बदलाव और बेहतरीन व्यूप्वाइंट्स की अच्छी समझ है।",
      },
      {
        icon: ShieldCheck,
        title: "सुरक्षित और अच्छी तरह रखी गाड़ियां",
        description:
          "साफ़ इंटीरियर, भरोसेमंद ब्रेक और पहाड़ी ताकत वाली गाड़ियों के साथ परिवार, बुजुर्गों और अकेले यात्रियों के लिए आरामदायक सफर।",
      },
      {
        icon: Clock,
        title: "24/7 पिकअप और सहायता",
        description:
          "सुबह जल्दी एयरपोर्ट ड्रॉप, देर शाम पिकअप या कई दिन का टूर प्लान—हम कॉल और WhatsApp पर हर समय उपलब्ध रहते हैं।",
      },
      {
        icon: Award,
        title: "स्पष्ट और लचीले प्लान",
        description:
          "बजट हैचबैक, सेडान, SUV या टेम्पो ट्रैवलर चुनें और अपनी सुविधा व स्टॉप के अनुसार रूट प्लान करवाएं।",
      },
    ],
    pkgEyebrow: "हिमाचल पैकेजेस",
    pkgTitle: "जोगिंदर नगर से लोकप्रिय टूर पैकेजेस",
    pkgSub: "कस्टमाइज़्ड यात्रा प्लान, साफ़ कैब और भरोसेमंद पहाड़ी मार्गदर्शन।",
    pkgIncludesLbl: "शामिल है:",
    pkgExcludesLbl: "शामिल नहीं:",
    pkgCta: "WhatsApp पर पूछताछ करें",
    packages: [
      {
        title: "बरोट वैली नेचर एस्केप",
        duration: "1 रात / 2 दिन",
        price: "शुरुआती ₹4,500 से",
        route: "जोगिंदर नगर → बरोट → झटिंगरी",
        highlights: [
          "उहल नदी ट्राउट फिशिंग",
          "चीड़ के जंगलों में वॉक",
          "नदी किनारे शांत ठहराव",
        ],
        includes: "कैब, फ्यूल और ड्राइवर भत्ता",
        excludes: "पार्किंग, एंट्री फीस और वैकल्पिक स्टे",
        waMsg: "बरोट वैली नेचर एस्केप (1 रात / 2 दिन)",
      },
      {
        title: "बीर बिलिंग एडवेंचर और मठ",
        duration: "1 रात / 2 दिन",
        price: "शुरुआती ₹3,800 से",
        route: "जोगिंदर नगर → बीर → बिलिंग",
        highlights: [
          "विश्व प्रसिद्ध पैराग्लाइडिंग",
          "तिब्बती मठ (मठ दर्शन)",
          "सनसेट कैफे और लैंडिंग साइट",
        ],
        includes: "कैब, फ्यूल और लोकल पहाड़ी ड्राइवर",
        excludes: "पैराग्लाइडिंग टिकट, पार्किंग और भोजन",
        waMsg: "बीर बिलिंग एडवेंचर और मठ (1 रात / 2 दिन)",
      },
      {
        title: "मनाली, सोलंग और अटल टनल टूर",
        duration: "3 रात / 4 दिन",
        price: "शुरुआती ₹14,500 से",
        route: "जोगिंदर नगर → कुल्लू → मनाली",
        highlights: [
          "हिडिंबा मंदिर और मॉल रोड",
          "सोलंग वैली स्नो और एडवेंचर",
          "अटल टनल और सिस्सू",
        ],
        includes: "टूर कैब, फ्यूल और ड्राइवर भत्ता",
        excludes: "टोल, पार्किंग, स्नो पास और स्टे",
        waMsg: "मनाली, सोलंग और अटल टनल टूर (3 रात / 4 दिन)",
      },
      {
        title: "धर्मशाला और मैक्लोडगंज ट्रिप",
        duration: "2 रात / 3 दिन",
        price: "शुरुआती ₹8,500 से",
        route: "जोगिंदर नगर → पालमपुर → धर्मशाला",
        highlights: [
          "दलाई लामा मंदिर और भागसूनाग",
          "HPCA स्टेडियम और चाय बागान",
          "नड्डी सनसेट प्वाइंट",
        ],
        includes: "कैब, फ्यूल और अनुभवी पहाड़ी ड्राइवर",
        excludes: "टोल, पार्किंग, एंट्री टिकट और स्टे",
        waMsg: "धर्मशाला और मैक्लोडगंज ट्रिप (2 रात / 3 दिन)",
      },
    ],
    fleetEyebrow: "हमारी टैक्सी फ्लीट",
    fleetTitle: "हिमाचल की सड़कों के लिए तैयार गाड़ियां",
    fleetSub:
      "अपने ग्रुप साइज और सामान के अनुसार हैचबैक, सेडान, SUV या टेम्पो ट्रैवलर चुनें।",
    fleetCta: "WhatsApp पर कैब बुक करें",
    fleet: [
      {
        badge: "बजट हैचबैक",
        name: "Alto / WagonR",
        rate: "शुरुआती ₹14/किमी से",
        desc: "अकेले यात्रियों, कपल्स और लोकल/वैली राइड्स के लिए बेहतरीन।",
        seats: "4+1 सीट्स",
        bags: "2 बैग्स",
      },
      {
        badge: "आरामदायक सेडान",
        name: "Swift / Dzire / Etios / Aura",
        rate: "शुरुआती ₹16/किमी से",
        desc: "परिवार और एयरपोर्ट ड्रॉप के लिए हाईवे व पहाड़ पर स्मूद सफर।",
        seats: "4+1 सीट्स",
        bags: "2–3 बैग्स",
      },
      {
        badge: "फैमिली MUV / हिल SUV",
        name: "Maruti Ertiga / Bolero",
        rate: "शुरुआती ₹20/किमी से",
        desc: "हिमाचल टूर के लिए पर्याप्त सीटिंग और पहाड़ी रास्तों की मज़बूत क्षमता।",
        seats: "6+1 / 7+1 सीट्स",
        bags: "3–4 बैग्स",
      },
      {
        badge: "प्रीमियम और पावर SUV",
        name: "Scorpio / Innova Crysta / Fortuner",
        rate: "शुरुआती ₹25/किमी से",
        desc: "बेहतर ग्राउंड क्लीयरेंस, लंबे रूट का आराम और दमदार पहाड़ी परफॉर्मेंस।",
        seats: "6+1 / 7+1 सीट्स",
        bags: "4–5 बैग्स",
      },
      {
        badge: "ग्रुप टूर वैन",
        name: "Tempo Traveller (12 / 17 सीटर)",
        rate: "शुरुआती ₹32/किमी से",
        desc: "फैमिली ग्रुप, दोस्तों और कई दिन की हिमाचल ट्रिप्स के लिए आदर्श।",
        seats: "12–17 सीट्स",
        bags: "6–10 बैग्स",
      },
      {
        badge: "लार्ज ग्रुप कोच",
        name: "Force Urbania / Mini Coach",
        rate: "अनुरोध पर",
        desc: "बड़े टूर, इवेंट्स और आउटस्टेशन यात्राओं के लिए आरामदायक ग्रुप ट्रैवल।",
        seats: "17–26 सीट्स",
        bags: "10+ बैग्स",
      },
    ],
    routesEyebrow: "लोकप्रिय रूट्स",
    routesTitle: "प्रमुख टैक्सी रूट्स",
    routesSub:
      "नीचे शुरुआती अनुमानित किराया दिया गया है। कैब विकल्प और किराए के लिए किसी भी रूट पर WhatsApp कोट लें।",
    seeAllRoutes: "सभी टूर रूट्स देखें",
    getQuote: "इस रूट का किराया जानें",
    featuredRoutes: [
      {
        fromTo: "जोगिंदर नगर ↔ बरोट वैली",
        tag: "प्रकृति और ट्राउट",
        startingFrom: "शुरुआती ₹1,800 से",
        note: "झटिंगरी या घटासनी के रास्ते नदी किनारे और चीड़ के जंगलों का शांत सफर।",
      },
      {
        fromTo: "जोगिंदर नगर ↔ बीर बिलिंग",
        tag: "एडवेंचर और मठ",
        startingFrom: "शुरुआती ₹1,500 से",
        note: "पैराग्लाइडिंग टेकऑफ/लैंडिंग साइट्स और मठों के लिए तेज़ पहाड़ी राइड।",
      },
      {
        fromTo: "जोगिंदर नगर ↔ कुल्लू और मनाली",
        tag: "मल्टी-डे हिल टूर",
        startingFrom: "शुरुआती ₹4,200 से",
        note: "मनाली, सोलंग वैली और अटल टनल की ओर खूबसूरत वैली ड्राइव।",
      },
      {
        fromTo: "जोगिंदर नगर ↔ धर्मशाला और मैक्लोडगंज",
        tag: "धौलाधार नज़ारे",
        startingFrom: "शुरुआती ₹2,400 से",
        note: "पालमपुर चाय बागानों के रास्ते मठ, झरने और नड्डी तक सफर।",
      },
      {
        fromTo: "जोगिंदर नगर ↔ चंडीगढ़ एयरपोर्ट / शहर",
        tag: "एयरपोर्ट और हाईवे",
        startingFrom: "शुरुआती ₹4,500 से",
        note: "फ्लाइट, ट्रेन और पारिवारिक यात्राओं के लिए भरोसेमंद पिक-एंड-ड्रॉप।",
      },
      {
        fromTo: "जोगिंदर नगर ↔ दिल्ली / NCR",
        tag: "आउटस्टेशन ड्रॉप",
        startingFrom: "शुरुआती ₹9,500 से",
        note: "आराम और खाने के नियोजित ठहराव के साथ लंबी दूरी की कैब यात्रा।",
      },
    ],
    estEyebrow: "अनुमानित किराया कैलकुलेटर",
    estTitle: "तुरंत ट्रिप किराया अनुमान देखें",
    estSub:
      "दूरी और गाड़ी के प्रकार के आधार पर शुरुआती अनुमान (टोल, पार्किंग या स्टेट टैक्स अलग से, यदि तय न हों)।",
    estRouteLbl: "रूट / दूरी",
    estDistLbl: "दूरी (किमी)",
    estCabLbl: "कैब श्रेणी",
    estApproxPrefix: "अनुमानित किराया",
    estStartingPrefix: "शुरुआती",
    estSelectedPrefix: "चुना गया:",
    estConfirmBtn: "WhatsApp पर अनुमान पक्का करें",
    farePresets: [
      { label: "बीर बिलिंग (लगभग 35 किमी)", km: 35, baseStarting: 1500 },
      { label: "बरोट वैली (लगभग 45 किमी)", km: 45, baseStarting: 1800 },
      { label: "धर्मशाला / मैक्लोडगंज (लगभग 70 किमी)", km: 70, baseStarting: 2400 },
      { label: "कुल्लू / मनाली (लगभग 135 किमी)", km: 135, baseStarting: 4200 },
      { label: "चंडीगढ़ एयरपोर्ट / शहर (लगभग 235 किमी)", km: 235, baseStarting: 4500 },
      { label: "कस्टम दूरी (किमी दर्ज करें)", km: 100, baseStarting: 2500 },
    ],
    stepsEyebrow: "बुकिंग प्रक्रिया",
    stepsTitle: "3 आसान स्टेप्स में राइड बुक करें",
    stepsSub: "कोई जटिल फॉर्म नहीं—आपकी यात्रा के लिए सीधा और तेज़ तालमेल।",
    bookingSteps: [
      {
        step: "01",
        title: "रूट और तारीख साझा करें",
        text: "बुकिंग फॉर्म, WhatsApp या कॉल के ज़रिए पिकअप, डेस्टिनेशन, यात्रा की तारीख और यात्रियों की संख्या बताएं।",
      },
      {
        step: "02",
        title: "कैब या पैकेज चुनें",
        text: "हैचबैक, सेडान, SUV या टेम्पो ट्रैवलर चुनें—या तैयार/कस्टम हिमाचल टूर रूट लें।",
      },
      {
        step: "03",
        title: "समय पर पिकअप और सफर",
        text: "आपका ड्राइवर जोगिंदर नगर से तय समय पर पहुंचकर सुरक्षित और यादगार यात्रा कराता है।",
      },
    ],
    bannerTitle: "क्या आप अपनी अगली हिमाचल ट्रिप की तैयारी कर रहे हैं?",
    bannerSub: `कैब, टूर रूट्स और कस्टम प्लान के लिए ${CALL_PHONE_DISPLAY} पर कॉल करें, WhatsApp ${WHATSAPP_DISPLAY} पर मैसेज करें या ${BUSINESS_EMAIL} पर ईमेल करें।`,
    contactPageBtn: "संपर्क पेज",
    reviewsEyebrow: "यात्रियों के अनुभव",
    reviewsTitle: "यात्री क्या कहते हैं",
    customerReviews: [
      {
        name: "सुनील",
        route: "जोगिंदर नगर → बरोट वैली",
        rating: "★★★★★",
        review:
          "समय पर पिकअप और वैली के संकरे मोड़ों पर भी शांत ड्राइविंग। गाड़ी साफ़ थी और ड्राइवर मददगार थे।",
      },
      {
        name: "करण",
        route: "जोगिंदर नगर → बीर बिलिंग",
        rating: "★★★★★",
        review:
          "पैराग्लाइडिंग और मठ घूमने के लिए कैब बुक की थी। समय पर आए और WhatsApp पर स्पष्ट जानकारी मिली।",
      },
      {
        name: "बलबीर",
        route: "चंडीगढ़ → जोगिंदर नगर",
        rating: "★★★★★",
        review:
          "परिवार और सामान के साथ भरोसेमंद एयरपोर्ट पिकअप। हाईवे और पहाड़ी दोनों हिस्सों में सुरक्षित लगा।",
      },
      {
        name: "संतोष",
        route: "जोगिंदर नगर → मनाली और सोलंग",
        rating: "★★★★★",
        review:
          "मौसम और सड़क की स्थिति की अच्छी जानकारी। कई दिन की फैमिली ट्रिप में लचीले स्टॉप और विनम्र सेवा मिली।",
      },
    ],
    faqEyebrow: "सामान्य प्रश्न",
    faqTitle: "यात्रियों के अक्सर पूछे जाने वाले सवाल",
    faqs: [
      {
        q: "टैक्सी या टूर पैकेज कैसे बुक करें?",
        a: `तेज़ कन्फर्मेशन के लिए सीधे WhatsApp (${WHATSAPP_DISPLAY}) पर मैसेज करें, ${CALL_PHONE_DISPLAY} पर कॉल करें या रूट कोट बटन का इस्तेमाल करें।`,
      },
      {
        q: "क्या एयरपोर्ट और रेलवे स्टेशन पिकअप उपलब्ध हैं?",
        a: "हाँ, हम जोगिंदर नगर और आसपास के क्षेत्रों से चंडीगढ़, कांगड़ा (गग्गल), अमृतसर, पठानकोट और दिल्ली के लिए पिक-एंड-ड्रॉप सेवा देते हैं।",
      },
      {
        q: "क्या हम हिमाचल टूर के स्टॉप कस्टमाइज़ कर सकते हैं?",
        a: "हाँ। बरोट, बीर बिलिंग, पालमपुर, धर्मशाला या मनाली में अतिरिक्त स्टॉप चाहिए हों तो हम आपके ग्रुप की सुविधा के अनुसार प्लान बदल सकते हैं।",
      },
      {
        q: "कौन-कौन से पेमेंट तरीके स्वीकार किए जाते हैं?",
        a: "हम UPI, बैंक ट्रांसफर और कैश स्वीकार करते हैं। एडवांस और बाकी भुगतान की शर्तें यात्रा शुरू होने से पहले स्पष्ट बताई जाती हैं।",
      },
      {
        q: "क्या अतिरिक्त नाइट चार्ज, टोल या पार्किंग शुल्क लगते हैं?",
        a: "बेस किराया शुरुआती अनुमान है। स्टेट बॉर्डर टैक्स, टोल प्लाज़ा, पार्किंग शुल्क या देर रात/सुबह जल्दी ड्राइविंग भत्ता (यदि लागू हो) पहले ही स्पष्ट कर दिया जाता है।",
      },
      {
        q: "सामान की जगह और ट्रिप बदलने या कैंसल करने के क्या नियम हैं?",
        a: "सही बूट स्पेस (हैचबैक, सेडान, SUV या टेम्पो ट्रैवलर) के लिए सामान की संख्या पहले बता दें। तारीख बदलने या कैंसिलेशन के लिए जल्द से जल्द संपर्क करें।",
      },
    ],
  },
};

export default function HomePage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? pageCopy.hi : pageCopy.en;

  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [customKm, setCustomKm] = useState(100);
  const [cabType, setCabType] = useState<string>("swift_dzire");

  const activePreset = t.farePresets[selectedPresetIndex] || t.farePresets[0];
  const isCustomDistance = selectedPresetIndex === t.farePresets.length - 1;
  const effectiveKm = isCustomDistance
    ? Math.max(10, Number(customKm) || 10)
    : activePreset.km;
  const baseEstimate = isCustomDistance
    ? effectiveKm * 22
    : activePreset.baseStarting;
  const selectedCab = cabCategories[cabType] || cabCategories.swift_dzire;
  const approxFare =
    Math.round((baseEstimate * selectedCab.factor) / 100) * 100;

  const handlePackageInquiry = (waMsg: string) => {
    const text = isHindi
      ? `नमस्ते Badwal Tour & Travel, मुझे इस पैकेज की जानकारी चाहिए: *${waMsg}*`
      : `Hello Badwal Tour & Travel, I would like details for package: *${waMsg}*`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const handleFleetBooking = (cabName: string) => {
    const text = isHindi
      ? `नमस्ते Badwal Tour & Travel, मुझे यह टैक्सी बुक करनी है: *${cabName}*`
      : `Hello Badwal Tour & Travel, I would like to book taxi: *${cabName}*`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  const handleRouteQuote = (routeName: string) => {
    const msg = isHindi
      ? `नमस्ते Badwal Tour & Travel,%0Aमुझे इस रूट का किराया और कैब उपलब्धता जाननी है: *${routeName}*।`
      : `Hello Badwal Tour & Travel,%0AI would like fare and cab availability for route: *${routeName}*.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const handleEstimatorQuote = () => {
    const msg = isHindi
      ? `नमस्ते Badwal Tour & Travel,%0Aमैंने *${activePreset.label}* (${effectiveKm} किमी) और *${selectedCab.label}* के लिए शुरुआती अनुमान *₹${approxFare.toLocaleString("en-IN")}* देखा है। कृपया सही किराया और उपलब्धता बताएं।`
      : `Hello Badwal Tour & Travel,%0AI checked approx estimate *Starting from ₹${approxFare.toLocaleString("en-IN")}* for *${activePreset.label}* (${effectiveKm} km) with *${selectedCab.label}*. Please share exact fare and availability.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 1. Full Modern Hero with Snow Bubbles */}
      <Hero />

      {/* Seasonal & Trust Strip */}
      <section className="bg-slate-950 border-t border-slate-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="inline-flex items-center gap-2 text-yellow-300 font-medium">
            <Sparkles className="w-4 h-4 text-yellow-400 shrink-0" />
            <span>{t.seasonal}</span>
          </div>
          <div className="text-slate-400">{t.stripRight}</div>
        </div>
      </section>

      {/* Trust Details */}
      <TrustDetails />

      {/* 2. Why Choose Badwal Tour & Travel */}
      <section
        id="why-us"
        className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              {t.whyEyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
              {t.whyTitle}
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
              {t.whySub}
            </p>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyChooseUs.map((item, index) => {
              const IconComp = item.icon;
              return (
                <SpotlightTiltCard key={index} className="h-full">
                  <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-7 hover:border-yellow-400/40 hover:shadow-xl transition h-full">
                    <div className="w-12 h-12 rounded-xl bg-yellow-400 text-slate-950 flex items-center justify-center mb-5 shadow-sm">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </SpotlightTiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Popular Tour Packages */}
      <section
        id="packages"
        className="py-20 sm:py-24 bg-slate-950 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider bg-yellow-400/10 border border-yellow-400/25 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              {t.pkgEyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-3">
              {t.pkgTitle}
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              {t.pkgSub}
            </p>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.packages.map((pkg, idx) => (
              <SpotlightTiltCard key={idx} className="h-full">
                <div className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/40 overflow-hidden flex flex-col justify-between h-full transition">
                  <div>
                    <div className="h-44 w-full overflow-hidden bg-slate-950">
                      <img
                        src={PACKAGE_IMAGES[idx % PACKAGE_IMAGES.length]}
                        alt={pkg.title}
                        onError={(e) => {
                          e.currentTarget.src = PACKAGE_IMAGES[0];
                        }}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="text-yellow-300 font-semibold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-yellow-400" />
                          {pkg.duration}
                        </span>
                        <span className="text-yellow-400 font-bold">
                          {pkg.price}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white leading-snug">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                        <span>{pkg.route}</span>
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                        {pkg.highlights.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-1.5 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-[11px]">
                        <p className="text-slate-300 flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-white">
                              {t.pkgIncludesLbl}
                            </strong>{" "}
                            {pkg.includes}
                          </span>
                        </p>
                        <p className="text-slate-400 flex items-start gap-1.5">
                          <XIcon className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-slate-300">
                              {t.pkgExcludesLbl}
                            </strong>{" "}
                            {pkg.excludes}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => handlePackageInquiry(pkg.waMsg)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.pkgCta}</span>
                    </button>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Taxi Fleet */}
      <section
        id="fleet"
        className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider bg-yellow-400/10 border border-yellow-400/25 px-3 py-1 rounded-full">
              <Car className="w-3.5 h-3.5" />
              {t.fleetEyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-3">
              {t.fleetTitle}
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              {t.fleetSub}
            </p>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.fleet.map((car, idx) => (
              <SpotlightTiltCard key={idx} className="h-full">
                <div className="rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-400/40 overflow-hidden flex flex-col justify-between h-full transition">
                  <div>
                    <div className="h-48 w-full overflow-hidden bg-slate-900">
                      <img
                        src={FLEET_IMAGES[idx % FLEET_IMAGES.length]}
                        alt={car.name}
                        onError={(e) => {
                          e.currentTarget.src = FLEET_IMAGES[4];
                        }}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-semibold bg-yellow-400/15 text-yellow-300 border border-yellow-400/30 px-3 py-1 rounded-full">
                          {car.badge}
                        </span>
                        <span className="text-xs font-bold text-yellow-400">
                          {car.rate}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white">{car.name}</h3>
                      <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                        {car.desc}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-yellow-400" />
                          {car.seats}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5 text-yellow-400" />
                          {car.bags}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => handleFleetBooking(car.name)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold py-2.5 px-4 rounded-xl text-xs sm:text-sm transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.fleetCta}</span>
                    </button>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Popular Routes & Airport/Outstation Transfers */}
      <section className="py-20 sm:py-24 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                {t.routesEyebrow}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
                {t.routesTitle}
              </h2>
              <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
                {t.routesSub}
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition"
            >
              <span>{t.seeAllRoutes}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.featuredRoutes.map((route, idx) => (
              <SpotlightTiltCard key={idx} className="h-full">
                <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-md hover:border-yellow-400/40 hover:shadow-lg transition flex flex-col justify-between h-full">
                  <div>
                    <div className="h-40 w-full overflow-hidden bg-slate-950">
                      <img
                        src={ROUTE_IMAGES[idx % ROUTE_IMAGES.length]}
                        alt={route.fromTo}
                        onError={(e) => {
                          e.currentTarget.src = FLEET_IMAGES[1];
                        }}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-block text-xs font-semibold bg-yellow-400/15 text-yellow-300 border border-yellow-400/30 px-3 py-1 rounded-full">
                          {route.tag}
                        </span>
                        <span className="text-xs font-bold text-yellow-400">
                          {route.startingFrom}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-1" />
                        <span>{route.fromTo}</span>
                      </h3>
                      <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                        {route.note}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-800 relative z-20">
                    <button
                      type="button"
                      onClick={() => handleRouteQuote(route.fromTo)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-yellow-400" />
                      <span>{t.getQuote}</span>
                    </button>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>

          {/* Approx Fare Estimator Box */}
          <div className="mt-12 rounded-2xl bg-slate-900 border border-yellow-400/25 p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <span className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                  <Calculator className="w-4 h-4" />
                  {t.estEyebrow}
                </span>
                <h3 className="text-2xl font-bold text-white">{t.estTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-400">{t.estSub}</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 w-full lg:w-auto">
                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    {t.estRouteLbl}
                  </label>
                  <select
                    value={selectedPresetIndex}
                    onChange={(e) =>
                      setSelectedPresetIndex(Number(e.target.value))
                    }
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white bg-slate-950 focus:outline-none focus:border-yellow-400"
                  >
                    {t.farePresets.map((preset, i) => (
                      <option key={preset.label} value={i}>
                        {preset.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    {isCustomDistance ? t.estDistLbl : t.estCabLbl}
                  </label>
                  {isCustomDistance ? (
                    <input
                      type="number"
                      min={10}
                      max={2000}
                      value={customKm}
                      onChange={(e) => setCustomKm(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white bg-slate-950 focus:outline-none focus:border-yellow-400"
                    />
                  ) : (
                    <select
                      value={cabType}
                      onChange={(e) => setCabType(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white bg-slate-950 focus:outline-none focus:border-yellow-400"
                    >
                      {Object.entries(cabCategories).map(([key, item]) => (
                        <option key={key} value={key}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {isCustomDistance && (
                  <div>
                    <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                      {t.estCabLbl}
                    </label>
                    <select
                      value={cabType}
                      onChange={(e) => setCabType(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white bg-slate-950 focus:outline-none focus:border-yellow-400"
                    >
                      {Object.entries(cabCategories).map(([key, item]) => (
                        <option key={key} value={key}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex flex-col justify-end">
                  <div className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2 text-right">
                    <span className="block text-[11px] text-slate-400">
                      {t.estApproxPrefix} ({effectiveKm}{" "}
                      {isHindi ? "किमी" : "km"})
                    </span>
                    <span className="text-lg font-extrabold text-yellow-400">
                      {t.estStartingPrefix} ₹{approxFare.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                {t.estSelectedPrefix}{" "}
                <strong className="text-slate-200">{activePreset.label}</strong>{" "}
                •{" "}
                <strong className="text-slate-200">{selectedCab.label}</strong>
              </span>
              <button
                type="button"
                onClick={handleEstimatorQuote}
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.estConfirmBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Simple 3-Step Booking Process */}
      <section className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              {t.stepsEyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold mt-2">
              {t.stepsTitle}
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              {t.stepsSub}
            </p>
          </ScrollLitText>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {t.bookingSteps.map((item) => (
              <SpotlightTiltCard key={item.step} className="h-full">
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-7 h-full">
                  <span className="inline-block text-3xl sm:text-4xl font-extrabold text-yellow-400 mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>

          {/* Big Call / Contact Banner */}
          <div className="mt-14 rounded-3xl bg-yellow-400 text-slate-950 p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                {t.bannerTitle}
              </h3>
              <p className="text-sm sm:text-base font-medium text-slate-900/90">
                {t.bannerSub}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticButton>
                <a
                  href={`tel:${CALL_PHONE}`}
                  className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-yellow-400 px-6 py-3.5 rounded-xl font-semibold text-sm transition"
                >
                  <Phone className="w-4 h-4 text-yellow-400" />
                  {isHindi ? "कॉल" : "Call"} {CALL_PHONE_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-yellow-400 px-6 py-3.5 rounded-xl font-semibold text-sm transition"
                >
                  <MessageCircle className="w-4 h-4 text-yellow-400" />
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition"
                >
                  <span>{t.contactPageBtn}</span>
                  <ArrowRight className="w-4 h-4 text-yellow-400" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews / Testimonials */}
      <section className="py-20 sm:py-24 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              {t.reviewsEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.reviewsTitle}
            </h2>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.customerReviews.map((item, idx) => (
              <SpotlightTiltCard key={idx} className="h-full">
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 h-full flex flex-col justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm tracking-wider mb-3">
                      {item.rating}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      “{item.review}”
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-800">
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{item.route}</p>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Quick Travel FAQs */}
      <section className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              {t.faqEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              {t.faqTitle}
            </h2>
          </ScrollLitText>

          <div className="space-y-4">
            {t.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-950 border border-slate-800 p-6"
              >
                <h3 className="text-lg font-bold text-white flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h3>
                <p className="text-sm text-slate-400 mt-2 pl-7 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}