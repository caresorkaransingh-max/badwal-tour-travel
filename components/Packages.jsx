"use client";

import { Clock, MapPin, MessageCircle, Sparkles, Check, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import SpotlightTiltCard from "./SpotlightTiltCard";
import ScrollLitText from "./ScrollLitText";

const WHATSAPP_NUMBER = "919805493778";

const packagesData = [
  {
    title: "Barot Valley Nature Escape",
    duration: "1 Night / 2 Days",
    route: "Joginder Nagar → Barot → Jhatingri",
    startingFrom: "Starting from ₹4,500",
    highlights: [
      "Uhl River Trout Fishing",
      "Pine Forest Walks",
      "Peaceful Riverside Stay",
    ],
    includes: "Cab, fuel & driver allowance",
    excludes: "Parking, entry fees & optional stay",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Bir Billing Adventure & Monasteries",
    duration: "1 Night / 2 Days",
    route: "Joginder Nagar → Bir → Billing",
    startingFrom: "Starting from ₹3,800",
    highlights: [
      "World-Famous Paragliding",
      "Tibetan Monasteries",
      "Sunset Café & Landing Site",
    ],
    includes: "Cab, fuel & local hill driver",
    excludes: "Paragliding ticket, parking & meals",
    image:
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Manali, Solang & Atal Tunnel Tour",
    duration: "3 Nights / 4 Days",
    route: "Joginder Nagar → Kullu → Manali",
    startingFrom: "Starting from ₹14,500",
    highlights: [
      "Hadimba Temple & Mall Road",
      "Solang Valley Snow & Adventure",
      "Atal Tunnel & Sissu",
    ],
    includes: "Tour cab, fuel & driver allowance",
    excludes: "Toll, parking, snow pass & stay",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Dharamshala & McLeod Ganj Trip",
    duration: "2 Nights / 3 Days",
    route: "Joginder Nagar → Palampur → Dharamshala",
    startingFrom: "Starting from ₹8,500",
    highlights: [
      "Dalai Lama Temple & Bhagsunag",
      "HPCA Stadium & Tea Gardens",
      "Naddi Sunset Point",
    ],
    includes: "Cab, fuel & experienced hill driver",
    excludes: "Toll, parking, entry tickets & stay",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Packages() {
  const bookPackage = (pkgTitle, duration, startingFrom) => {
    const msg = `Hello Badwal Tour & Travel,%0AI would like details and pricing for this tour package:%0A• Package: ${pkgTitle} (${duration})%0A• Shown Rate: ${startingFrom}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="packages"
      className="py-20 sm:py-24 bg-slate-950 border-t border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollLitText className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-yellow-300 bg-yellow-400/15 border border-yellow-400/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            Himachal Packages
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Popular Tour Packages from Joginder Nagar
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Customized itineraries, clean cabs, and trusted local hill guidance.
          </p>
        </ScrollLitText>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packagesData.map((pkg, idx) => (
            <SpotlightTiltCard key={idx} className="h-full">
              <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-md hover:border-yellow-400/40 hover:shadow-xl transition flex flex-col justify-between h-full">
                <div>
                  <div className="h-48 overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-yellow-400 mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {pkg.duration}
                      </span>
                      <span className="text-yellow-300 font-bold">
                        {pkg.startingFrom}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                      {pkg.route}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                      {pkg.highlights.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 pt-3 border-t border-slate-800 space-y-1 text-[11px] text-slate-400">
                      <p className="flex items-start gap-1.5 text-slate-300">
                        <Check className="w-3.5 h-3.5 text-yellow-400 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white">Includes:</strong>{" "}
                          {pkg.includes}
                        </span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <X className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-slate-300">Excludes:</strong>{" "}
                          {pkg.excludes}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 relative z-20">
                  <MagneticButton className="w-full">
                    <button
                      type="button"
                      onClick={() =>
                        bookPackage(pkg.title, pkg.duration, pkg.startingFrom)
                      }
                      className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-sm font-semibold py-2.5 rounded-xl transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Inquire on WhatsApp
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </SpotlightTiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}