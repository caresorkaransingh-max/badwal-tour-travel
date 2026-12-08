"use client";
import { Users, Car, CheckCircle2, PhoneCall } from "lucide-react";
import MagneticButton from "./MagneticButton";
import SpotlightTiltCard from "./SpotlightTiltCard";
import ScrollLitText from "./ScrollLitText";

const fleetData = [
  {
    name: "Hatchback (Alto / WagonR)",
    seats: "4+1 Seater",
    bestFor:
      "Solo travelers, couples & local Joginder Nagar, Bir, or Barot trips",
    features: [
      "Budget-friendly fare",
      "Easy on narrow mountain roads",
      "Clean & well-maintained cabin",
    ],
  },
  {
    name: "Sedan (Swift Dzire / Etios)",
    seats: "4+1 Seater",
    bestFor:
      "Family tours, Manali & Dharamshala trips, and Chandigarh airport drops",
    features: [
      "Comfortable luggage boot space",
      "Smooth highway & hill driving",
      "AC & heater available",
    ],
  },
  {
    name: "SUV / MUV (Ertiga / Innova Crysta)",
    seats: "6+1 / 7+1 Seater",
    bestFor: "Family & group Himachal tours with extra luggage",
    features: [
      "Spacious three-row seating",
      "Strong hill climb performance",
      "Experienced local mountain driver",
    ],
  },
  {
    name: "Tempo Traveller",
    seats: "12 / 17 Seater",
    bestFor: "Group outings, family events & corporate Himachal tours",
    features: [
      "Comfortable push-back seats",
      "Ample group luggage space",
      "Ideal for extended group travel",
    ],
  },
];

export default function Fleet() {
  const whatsappNumber = "917018563868";

  const askFare = (carName) => {
    const msg = `Hello Badwal Tour & Travel,%0AI would like to know the taxi fare and availability for *${carName}*.`;
    window.open(`https://wa.me/${whatsappNumber}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="fleet"
      className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollLitText className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
              Reliable Cabs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Our Taxi Fleet
            </h2>
            <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-2xl">
              Safe and punctual cab service driven by experienced local hill
              drivers.
            </p>
          </div>
          <a
            href="tel:+917018563868"
            className="inline-flex items-center gap-2 text-yellow-400 font-semibold text-sm hover:underline"
          >
            <PhoneCall className="w-4 h-4" />
            Direct Booking: +91 70185 63868
          </a>
        </ScrollLitText>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {fleetData.map((car, index) => (
            <SpotlightTiltCard key={index} className="h-full">
              <div className="rounded-2xl border border-slate-800 p-6 bg-slate-950/80 hover:border-yellow-400/40 hover:shadow-xl transition flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 bg-yellow-400/15 border border-yellow-400/30 text-yellow-400 rounded-xl">
                      <Car className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-800 text-yellow-300 border border-yellow-400/20 px-2.5 py-1 rounded-full">
                      <Users className="w-3.5 h-3.5" />
                      {car.seats}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{car.name}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {car.bestFor}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-slate-300">
                    {car.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 relative z-20">
                  <MagneticButton className="w-full">
                    <button
                      onClick={() => askFare(car.name)}
                      className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-sm font-semibold py-2.5 rounded-xl transition cursor-pointer"
                    >
                      Get Fare on WhatsApp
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