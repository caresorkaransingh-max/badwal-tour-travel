"use client";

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
} from "lucide-react";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import Fleet from "@/components/Fleet";
import MagneticButton from "@/components/MagneticButton";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";
import ScrollLitText from "@/components/ScrollLitText";

const WHATSAPP_NUMBER = "917018563868";
const BUSINESS_PHONE = "+917018563868";
const BUSINESS_PHONE_DISPLAY = "+91 70185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";

const whyChooseUs = [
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
];

const featuredRoutes = [
  {
    fromTo: "Joginder Nagar ↔ Barot Valley",
    tag: "Nature & Trout",
    note: "Peaceful riverside & pine forest drive via Jhatingri or Ghatasani.",
  },
  {
    fromTo: "Joginder Nagar ↔ Bir Billing",
    tag: "Adventure & Monasteries",
    note: "Quick hill ride to paragliding takeoff/landing sites and monasteries.",
  },
  {
    fromTo: "Joginder Nagar ↔ Kullu & Manali",
    tag: "Multi-Day Hill Tour",
    note: "Scenic valley drive toward Manali, Solang Valley, and Atal Tunnel.",
  },
  {
    fromTo: "Joginder Nagar ↔ Dharamshala & McLeod Ganj",
    tag: "Dhauladhar Views",
    note: "Via Palampur tea gardens to monasteries, waterfalls, and Naddi.",
  },
  {
    fromTo: "Joginder Nagar ↔ Chandigarh Airport / City",
    tag: "Airport & Highway",
    note: "Dependable pick-and-drop transfers for flights, trains, and family visits.",
  },
  {
    fromTo: "Joginder Nagar ↔ Delhi / NCR",
    tag: "Outstation Drop",
    note: "Comfortable long-distance cab travel with planned rest and meal stops.",
  },
];

const bookingSteps = [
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
];

const faqs = [
  {
    q: "How do I book a taxi or tour package?",
    a: `You can fill out the quick booking form above, message directly on WhatsApp (${BUSINESS_PHONE_DISPLAY}), or call us directly for fast confirmation.`,
  },
  {
    q: "Do you provide airport and railway station pickups?",
    a: "Yes, we offer pickup and drop cab services connecting Joginder Nagar and nearby areas with Chandigarh, Kangra (Gaggal), Amritsar, Pathankot, and Delhi.",
  },
  {
    q: "Can we customize our Himachal tour stops?",
    a: "Yes. Whether you want extra sightseeing halts in Barot, Bir Billing, Palampur, Dharamshala, or Manali, we can adjust the plan around your group's comfort.",
  },
];

export default function HomePage() {
  const handleRouteQuote = (routeName: string) => {
    const msg = `Hello Badwal Tour & Travel,%0AI would like fare and cab availability for route: *${routeName}*.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* 1. Full Modern Hero with Snow Bubbles */}
      <Hero />

      {/* 2. Why Choose Badwal Tour & Travel */}
      <section
        id="why-us"
        className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              Why Travel With Us
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
              Built for Smooth Mountain Journeys
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base leading-relaxed">
              Every trip from Joginder Nagar combines local road experience,
              clean vehicles, and direct human support.
            </p>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => {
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
      <Packages />

      {/* 4. Taxi Fleet */}
      <Fleet />

      {/* 5. Popular Routes & Airport/Outstation Transfers */}
      <section className="py-20 sm:py-24 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                Frequent Corridors
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2">
                Popular Taxi Routes
              </h2>
              <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
                Click any route to ask for instant cab options and fare details
                on WhatsApp.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition"
            >
              <span>See All Tour Routes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRoutes.map((route, idx) => (
              <SpotlightTiltCard key={idx} className="h-full">
                <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-md hover:border-yellow-400/40 hover:shadow-lg transition flex flex-col justify-between h-full">
                  <div>
                    <span className="inline-block text-xs font-semibold bg-yellow-400/15 text-yellow-300 border border-yellow-400/30 px-3 py-1 rounded-full mb-3">
                      {route.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-1" />
                      <span>{route.fromTo}</span>
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                      {route.note}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800 relative z-20">
                    <button
                      type="button"
                      onClick={() => handleRouteQuote(route.fromTo)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-yellow-400 hover:text-yellow-300 transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-yellow-400" />
                      <span>Get Quote for This Route</span>
                    </button>
                  </div>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Simple 3-Step Booking Process */}
      <section className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold mt-2">
              Book Your Ride in 3 Easy Steps
            </h2>
            <p className="text-slate-400 mt-3 text-sm sm:text-base">
              No complicated forms—just direct, fast coordination for your
              trip.
            </p>
          </ScrollLitText>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {bookingSteps.map((item) => (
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
                Ready to Plan Your Next Himachal Trip?
              </h3>
              <p className="text-sm sm:text-base font-medium text-slate-900/90">
                Call or WhatsApp {BUSINESS_PHONE_DISPLAY} or email{" "}
                {BUSINESS_EMAIL} for cabs, tour routes, and custom itineraries.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticButton>
                <a
                  href={`tel:${BUSINESS_PHONE}`}
                  className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-yellow-400 px-6 py-3.5 rounded-xl font-semibold text-sm transition"
                >
                  <Phone className="w-4 h-4 text-yellow-400" />
                  Call {BUSINESS_PHONE_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition"
                >
                  <span>Contact Page</span>
                  <ArrowRight className="w-4 h-4 text-yellow-400" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Quick Travel FAQs */}
      <section className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollLitText className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
              Traveler FAQs
            </h2>
          </ScrollLitText>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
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