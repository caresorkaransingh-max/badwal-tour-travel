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
} from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";
import ScrollLitText from "@/components/ScrollLitText";

const WHATSAPP_NUMBER = "917018563868";
const BUSINESS_PHONE = "+917018563868";
const BUSINESS_PHONE_DISPLAY = "+91 70185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";

const tourPackages = [
  {
    id: "barot-valley",
    title: "Barot Valley Nature Escape",
    duration: "1 Night / 2 Days",
    category: "Short Trip",
    route: "Joginder Nagar → Barot → Jhatingri",
    summary:
      "Peaceful valley getaway beside the Uhl River with pine forests, trout farm visits, and calm mountain air.",
    highlights: [
      "Uhl River riverside walks & trout farm",
      "Lush deodar and pine forest viewpoints",
      "Relaxed overnight stay in Barot Valley",
    ],
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bir-billing",
    title: "Bir Billing Adventure & Monasteries",
    duration: "1 Night / 2 Days",
    category: "Short Trip",
    route: "Joginder Nagar → Bir → Billing",
    summary:
      "Explore India's renowned paragliding destination, peaceful Tibetan monasteries, and scenic sunset cafes.",
    highlights: [
      "Billing takeoff & Bir landing site visit",
      "Tibetan monasteries & serene stupas",
      "Sunset viewpoints & local cafe hopping",
    ],
    image:
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "manali-atal-tunnel",
    title: "Manali, Solang & Atal Tunnel Tour",
    duration: "3 Nights / 4 Days",
    category: "Multi-Day Tour",
    route: "Joginder Nagar → Kullu → Manali → Solang",
    summary:
      "Classic Himachal mountain circuit covering temples, valley views, adventure spots, and high-altitude pass roads.",
    highlights: [
      "Hadimba Devi Temple, Vashisht & Mall Road",
      "Solang Valley & Atal Tunnel drive",
      "Scenic Kullu Valley & river viewpoints",
    ],
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "dharamshala-mcleodganj",
    title: "Dharamshala & McLeod Ganj Trip",
    duration: "2 Nights / 3 Days",
    category: "Multi-Day Tour",
    route: "Joginder Nagar → Palampur → Dharamshala",
    summary:
      "A refreshing blend of tea gardens, hilltop monasteries, waterfalls, and Dhauladhar mountain views.",
    highlights: [
      "Palampur tea gardens & scenic drive",
      "McLeod Ganj, Dalai Lama Temple & Bhagsunag",
      "HPCA Stadium & Naddi Sunset Point",
    ],
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
  },
];

const popularRoutes = [
  "Joginder Nagar ↔ Barot Valley",
  "Joginder Nagar ↔ Bir Billing",
  "Joginder Nagar ↔ Palampur & Baijnath",
  "Joginder Nagar ↔ Dharamshala & McLeod Ganj",
  "Joginder Nagar ↔ Kullu & Manali",
  "Joginder Nagar ↔ Chandigarh / Delhi Airport",
];

export default function PackagesPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filteredPackages =
    selectedFilter === "All"
      ? tourPackages
      : tourPackages.filter((pkg) => pkg.category === selectedFilter);

  const handlePackageInquiry = (title: string, duration: string) => {
    const message = `Hello Badwal Tour & Travel,%0AI would like itinerary details and pricing for this tour package:%0A• Package: ${title} (${duration})`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Himachal Tour Packages & Routes
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Tour Routes & Packages from{" "}
                <span className="text-yellow-400">Joginder Nagar</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Plan weekend getaways or multi-day Himachal tours with Badwal
                Tour & Travel. Every itinerary can be customized for families,
                couples, and groups.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticButton>
                <a
                  href={`tel:${BUSINESS_PHONE}`}
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-3 rounded-xl text-sm font-semibold transition shadow"
                >
                  <Phone className="w-4 h-4" />
                  Call {BUSINESS_PHONE_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/taxi"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  View Taxi Fleet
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
                Curated Itineraries
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
                Explore Himachal Tour Packages
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Short Trip", "Multi-Day Tour"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selectedFilter === tab
                      ? "bg-yellow-400 text-slate-950 shadow"
                      : "bg-slate-950 text-slate-300 border border-slate-700 hover:border-yellow-400/40 hover:text-yellow-300"
                  }`}
                >
                  {tab}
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
                        src={pkg.image}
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
                        <span className="text-slate-400">{pkg.category}</span>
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
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex flex-col sm:flex-row gap-3 relative z-20">
                    <MagneticButton className="flex-1">
                      <button
                        onClick={() =>
                          handlePackageInquiry(pkg.title, pkg.duration)
                        }
                        className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-sm font-semibold py-3 px-4 rounded-xl transition cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Inquire on WhatsApp
                      </button>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href={`tel:${BUSINESS_PHONE}`}
                        className="inline-flex items-center justify-center gap-2 bg-slate-900 border border-slate-700 hover:border-yellow-400/40 text-yellow-300 text-sm font-semibold py-3 px-4 rounded-xl transition"
                      >
                        <Phone className="w-4 h-4 text-yellow-400" />
                        Call Us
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
              Frequent Corridors
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              Popular Travel Routes
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Need point-to-point cab travel or a custom multi-stop route? Reach
              out anytime.
            </p>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularRoutes.map((route, i) => (
              <SpotlightTiltCard key={i}>
                <div className="rounded-xl border border-slate-800 hover:border-yellow-400/35 bg-slate-900 px-4 py-3.5 text-sm font-medium text-slate-200 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0" />
                  <span>{route}</span>
                </div>
              </SpotlightTiltCard>
            ))}
          </div>

          <div className="mt-10 rounded-2xl bg-slate-900 border border-yellow-400/25 text-white p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold">
                Want a Custom Himachal Tour Plan?
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Call{" "}
                <span className="text-yellow-400 font-semibold">
                  {BUSINESS_PHONE_DISPLAY}
                </span>{" "}
                or email{" "}
                <span className="text-yellow-400 font-semibold">
                  {BUSINESS_EMAIL}
                </span>{" "}
                to plan your trip.
              </p>
            </div>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition shrink-0"
              >
                Contact Us
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
    </div>
  );
}