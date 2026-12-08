"use client";

import Link from "next/link";
import {
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Award,
  Clock,
  Compass,
  ArrowRight,
  MessageCircle,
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

const aboutCopy = {
  en: {
    badge: "About Badwal Tour & Travel • Joginder Nagar, Himachal Pradesh",
    heroTitleStart: "Trusted Hill Travel from ",
    heroDesc:
      "Badwal Tour & Travel is dedicated to safe, comfortable, and well-paced road travel across Himachal Pradesh and neighboring routes—combining local familiarity with dependable cab service.",
    callPrefix: "Call",
    contactBtn: "Contact Us",
    storyEyebrow: "Our Story & Approach",
    storyTitle: "Built on Local Knowledge, Punctuality, and Care",
    storyP1:
      "Traveling through Himachal Pradesh is about more than reaching a destination—it is about enjoying winding pine roads, river valleys, and mountain passes without stress. Operating from Joginder Nagar in District Mandi, Badwal Tour & Travel helps visitors and local travelers move smoothly between valleys, hill towns, and major travel hubs.",
    storyP2:
      "Whether guests are heading to Barot Valley for quiet nature time, Bir Billing for adventure and monasteries, Manali or Dharamshala for a multi-day tour, or catching a flight or train in Chandigarh or Delhi, we focus on clear communication and steady driving.",
    exploreFleetBtn: "Explore Taxi Fleet",
    browseRoutesBtn: "Browse Tour Routes",
    milestones: [
      {
        label: "Home Base",
        value: "Joginder Nagar, HP",
        detail: "Serving District Mandi, Kangra border routes, and wider Himachal",
      },
      {
        label: "Availability",
        value: "24 / 7 Support",
        detail: "Direct call and WhatsApp assistance for bookings and trip queries",
      },
      {
        label: "Travel Coverage",
        value: "Local to Outstation",
        detail: "Valley rides, sightseeing packages, and highway/airport transfers",
      },
    ],
    whyEyebrow: "Why Travelers Trust Us",
    whyTitle: "What Sets Badwal Tour & Travel Apart",
    whyChooseUs: [
      {
        icon: Compass,
        title: "Local Hill Road Expertise",
        description:
          "Based in Joginder Nagar, our drivers know mountain bends, valley routes, seasonal road conditions, and scenic stops across Himachal Pradesh.",
      },
      {
        icon: ShieldCheck,
        title: "Safe & Dependable Rides",
        description:
          "Well-maintained vehicles and careful mountain driving make every trip smooth for families, solo travelers, elders, and tour groups.",
      },
      {
        icon: Clock,
        title: "24/7 Booking & Pickup Support",
        description:
          "Whether it is an early morning airport drop, a valley excursion, or a multi-day tour plan, we keep communication simple and responsive.",
      },
      {
        icon: Award,
        title: "Flexible Local & Outstation Plans",
        description:
          "From quick rides to Barot Valley and Bir Billing to trips toward Manali, Dharamshala, Chandigarh, or Delhi, we tailor travel to your schedule.",
      },
    ],
    cardTitle: "Planning a Trip from Joginder Nagar?",
    callLbl: "Call:",
    waLbl: "WhatsApp:",
    chatWaBtn: "Chat on WhatsApp",
    contactPageBtn: "Contact Page",
    waMsg:
      "Hello Badwal Tour & Travel, I would like to know more about your taxi and tour services.",
  },
  hi: {
    badge: "Badwal Tour & Travel के बारे में • जोगिंदर नगर, हिमाचल प्रदेश",
    heroTitleStart: "जोगिंदर नगर से भरोसेमंद पहाड़ी सफर — ",
    heroDesc:
      "Badwal Tour & Travel हिमाचल प्रदेश और आसपास के रूट्स पर सुरक्षित, आरामदायक और सुकूनभरे सड़क सफर के लिए समर्पित है—लोकल अनुभव और भरोसेमंद कैब सेवा के साथ।",
    callPrefix: "कॉल करें",
    contactBtn: "संपर्क करें",
    storyEyebrow: "हमारी कहानी और तरीका",
    storyTitle: "लोकल जानकारी, समय की पाबंदी और देखभाल पर आधारित",
    storyP1:
      "हिमाचल प्रदेश में यात्रा केवल मंज़िल तक पहुंचने भर नहीं है—यह बिना तनाव चीड़ के घुमावदार रास्तों, नदी घाटियों और पहाड़ी दर्रों का आनंद लेने का अनुभव है। जिला मंडी के जोगिंदर नगर से संचालित Badwal Tour & Travel यात्रियों को घाटियों, हिल स्टेशनों और प्रमुख ट्रैवल हब के बीच आसान सफर की सुविधा देता है।",
    storyP2:
      "चाहे मेहमान शांत प्रकृति के लिए बरोट वैली जा रहे हों, एडवेंचर व मठों के लिए बीर बिलिंग, कई दिन के टूर के लिए मनाली या धर्मशाला, या चंडीगढ़ व दिल्ली में फ्लाइट/ट्रेन पकड़नी हो—हम स्पष्ट बातचीत और स्थिर ड्राइविंग पर ध्यान देते हैं।",
    exploreFleetBtn: "टैक्सी फ्लीट देखें",
    browseRoutesBtn: "टूर रूट्स देखें",
    milestones: [
      {
        label: "मुख्य केंद्र",
        value: "जोगिंदर नगर, HP",
        detail: "जिला मंडी, कांगड़ा बॉर्डर रूट्स और पूरे हिमाचल में सेवा",
      },
      {
        label: "उपलब्धता",
        value: "24 / 7 सहायता",
        detail: "बुकिंग और यात्रा संबंधी सवालों के लिए सीधे कॉल व WhatsApp सपोर्ट",
      },
      {
        label: "यात्रा दायरा",
        value: "लोकल से आउटस्टेशन",
        detail: "वैली राइड्स, साइटसीइंग पैकेजेस और हाईवे/एयरपोर्ट ट्रांसफर",
      },
    ],
    whyEyebrow: "यात्री हम पर भरोसा क्यों करते हैं",
    whyTitle: "Badwal Tour & Travel को खास क्या बनाता है",
    whyChooseUs: [
      {
        icon: Compass,
        title: "पहाड़ी रास्तों का लोकल अनुभव",
        description:
          "जोगिंदर नगर में स्थित हमारे ड्राइवरों को पहाड़ी मोड़ों, वैली रूट्स, मौसम के हिसाब से सड़क की स्थिति और खूबसूरत स्टॉप की अच्छी समझ है।",
      },
      {
        icon: ShieldCheck,
        title: "सुरक्षित और भरोसेमंद राइड्स",
        description:
          "अच्छी तरह रखी गई गाड़ियां और सावधानीपूर्वक पहाड़ी ड्राइविंग परिवार, सोलो यात्रियों, बुजुर्गों और टूर ग्रुप के लिए सफर को आसान बनाती है।",
      },
      {
        icon: Clock,
        title: "24/7 बुकिंग और पिकअप सपोर्ट",
        description:
          "सुबह जल्दी एयरपोर्ट ड्रॉप हो, वैली ट्रिप हो या कई दिन का टूर प्लान—हम हर समय सरल और तेज़ बातचीत बनाए रखते हैं।",
      },
      {
        icon: Award,
        title: "लचीले लोकल और आउटस्टेशन प्लान",
        description:
          "बरोट वैली और बीर बिलिंग की छोटी राइड्स से लेकर मनाली, धर्मशाला, चंडीगढ़ या दिल्ली तक—हम आपके समय के अनुसार सफर तय करते हैं।",
      },
    ],
    cardTitle: "क्या आप जोगिंदर नगर से ट्रिप प्लान कर रहे हैं?",
    callLbl: "कॉल:",
    waLbl: "WhatsApp:",
    chatWaBtn: "WhatsApp पर बात करें",
    contactPageBtn: "संपर्क पेज",
    waMsg:
      "नमस्ते Badwal Tour & Travel, मुझे आपकी टैक्सी और टूर सेवाओं के बारे में अधिक जानकारी चाहिए।",
  },
};

export default function AboutPage() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";
  const t = isHindi ? aboutCopy.hi : aboutCopy.en;

  const whatsappInquiryUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    t.waMsg
  )}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Banner */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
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
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  {t.contactBtn}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Story & Highlights */}
      <section className="py-14 sm:py-18 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <ScrollLitText className="lg:col-span-7 space-y-5">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              {t.storyEyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              {t.storyTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.storyP1}
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {t.storyP2}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton>
                <Link
                  href="/taxi"
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  {t.exploreFleetBtn}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 bg-slate-950 border border-slate-700 hover:border-yellow-400/40 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  {t.browseRoutesBtn}
                </Link>
              </MagneticButton>
            </div>
          </ScrollLitText>

          <div className="lg:col-span-5 grid sm:grid-cols-1 gap-4">
            {t.milestones.map((item, idx) => (
              <SpotlightTiltCard key={idx}>
                <div className="rounded-2xl bg-slate-950 border border-slate-800 hover:border-yellow-400/35 p-6 shadow-md">
                  <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                    {item.label}
                  </p>
                  <h3 className="text-2xl font-bold text-white mt-1">
                    {item.value}
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5">{item.detail}</p>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 sm:py-18 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              {t.whyEyebrow}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              {t.whyTitle}
            </h2>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyChooseUs.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <SpotlightTiltCard key={index} className="h-full">
                  <div className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-yellow-400/35 p-6 hover:shadow-lg transition h-full">
                    <div className="w-11 h-11 rounded-xl bg-yellow-400 text-slate-950 flex items-center justify-center mb-4">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </SpotlightTiltCard>
              );
            })}
          </div>

          {/* Direct Contact Card */}
          <div className="mt-12 rounded-2xl bg-slate-900 border border-yellow-400/25 text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold">{t.cardTitle}</h3>
              <p className="text-sm text-slate-300 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-yellow-400" />
                  {t.callLbl} {CALL_PHONE_DISPLAY}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-yellow-400" />
                  {t.waLbl} {WHATSAPP_DISPLAY}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-yellow-400" />
                  {BUSINESS_EMAIL}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton>
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.chatWaBtn}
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