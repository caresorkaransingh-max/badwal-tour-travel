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
import MagneticButton from "@/components/MagneticButton";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";
import ScrollLitText from "@/components/ScrollLitText";

const WHATSAPP_NUMBER = "917018563868";
const BUSINESS_PHONE = "+917018563868";
const BUSINESS_PHONE_DISPLAY = "+91 70185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";

const taxiFleet = [
  {
    name: "Hatchback (Alto / WagonR)",
    category: "Budget Hill Cab",
    seats: "4+1 Seater",
    luggage: "2 Small Bags",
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
    description:
      "Designed for group outings, family events, destination travel, and corporate teams exploring Himachal Pradesh together.",
    highlights: [
      "Push-back seats and group-friendly cabin",
      "Ample space for bags and travel gear",
      "Coordinated support for group itineraries",
    ],
  },
];

const serviceTypes = [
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
];

export default function TaxiPage() {
  const handleBookCab = (cabName: string) => {
    const message = `Hello Badwal Tour & Travel,%0AI would like to book a *${cabName}* taxi.%0APickup: Joginder Nagar / Location%0APlease share availability and fare details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Banner */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <ShieldCheck className="w-4 h-4" />
            24/7 Taxi Fleet • Joginder Nagar, Himachal Pradesh
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Taxi & Cab Fleet in{" "}
                <span className="text-yellow-400">Joginder Nagar</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Book a Hatchback, Sedan, SUV, or Tempo Traveller with Badwal Tour
                & Travel based on your group size and route. Driven by
                experienced local hill drivers with fast booking support.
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
                  href="/packages"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  Tour Routes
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
              Choose Your Vehicle
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              Available Taxis for Hire
            </h2>
          </ScrollLitText>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {taxiFleet.map((cab, index) => (
              <SpotlightTiltCard key={index} className="h-full">
                <div className="bg-slate-950 rounded-2xl border border-slate-800 hover:border-yellow-400/40 p-6 sm:p-7 shadow-md hover:shadow-xl transition flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-yellow-400/15 text-yellow-300 border border-yellow-400/30 px-3 py-1 rounded-full">
                        <Car className="w-3.5 h-3.5" />
                        {cab.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-900 text-slate-200 border border-slate-700 px-3 py-1 rounded-full">
                        <Users className="w-3.5 h-3.5 text-yellow-400" />
                        {cab.seats}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {cab.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Luggage Capacity: {cab.luggage}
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
                        onClick={() => handleBookCab(cab.name)}
                        className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm py-3 px-4 rounded-xl transition cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Book on WhatsApp
                      </button>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href={`tel:${BUSINESS_PHONE}`}
                        className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 font-semibold text-sm py-3 px-4 rounded-xl transition"
                      >
                        <Phone className="w-4 h-4 text-yellow-400" />
                        Call Now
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
              How We Serve You
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Reliable cab support for short local rides, sightseeing, and
              outstation Himachal journeys.
            </p>
          </ScrollLitText>

          <div className="grid md:grid-cols-3 gap-6">
            {serviceTypes.map((service, i) => (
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
                Joginder Nagar, Himachal Pradesh
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">
                Need a Custom Route or Fare Quote?
              </h3>
              <p className="text-sm text-slate-300">
                Call{" "}
                <span className="text-yellow-400 font-semibold">
                  {BUSINESS_PHONE_DISPLAY}
                </span>{" "}
                or email{" "}
                <span className="text-yellow-400 font-semibold">
                  {BUSINESS_EMAIL}
                </span>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton>
                <a
                  href={`tel:${BUSINESS_PHONE}`}
                  className="inline-block bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm px-5 py-3 rounded-xl transition"
                >
                  Call {BUSINESS_PHONE_DISPLAY}
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-block bg-slate-950 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 font-semibold text-sm px-5 py-3 rounded-xl transition"
                >
                  Go to Contact Page
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}