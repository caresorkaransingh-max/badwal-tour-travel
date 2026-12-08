"use client";

import { Users, Briefcase, MessageCircle, Car } from "lucide-react";
import MagneticButton from "./MagneticButton";
import SpotlightTiltCard from "./SpotlightTiltCard";
import ScrollLitText from "./ScrollLitText";

const WHATSAPP_NUMBER = "919805493778";

const fleetData = [
  {
    name: "Alto / WagonR",
    category: "Budget Hatchback",
    seating: "4+1 Seats",
    luggage: "2 Bags",
    startingFrom: "Starting from ₹14/km",
    note: "Best for solo travelers, couples, and quick local/valley rides.",
    image:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Swift / Dzire / Etios / Aura",
    category: "Comfortable Sedan",
    seating: "4+1 Seats",
    luggage: "2–3 Bags",
    startingFrom: "Starting from ₹16/km",
    note: "Smooth highway and hill comfort for families and airport drops.",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Maruti Ertiga / Bolero",
    category: "Family MUV / Hill SUV",
    seating: "6+1 / 7+1 Seats",
    luggage: "3–4 Bags",
    startingFrom: "Starting from ₹20/km",
    note: "Spacious seating and strong hill capability for Himachal tours.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Scorpio / Innova Crysta / Fortuner",
    category: "Premium & Power SUV",
    seating: "6+1 / 7+1 Seats",
    luggage: "4–5 Bags",
    startingFrom: "Starting from ₹25/km",
    note: "High road clearance, long-route comfort, and strong mountain pull.",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Tempo Traveller (12 / 17 Seater)",
    category: "Group Tour Van",
    seating: "12–17 Seats",
    luggage: "6–10 Bags",
    startingFrom: "Starting from ₹32/km",
    note: "Ideal for family groups, friends, and multi-day Himachal trips.",
    image:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Force Urbania / Mini Coach",
    category: "Large Group Coach",
    seating: "17–26 Seats",
    luggage: "10+ Bags",
    startingFrom: "On Request",
    note: "Spacious group travel for larger tours, events, and outstation trips.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Fleet() {
  const handleBookCab = (cabName, category) => {
    const msg = `Hello Badwal Tour & Travel,%0AI would like to book this cab:%0A• Cab: ${cabName} (${category})`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="fleet"
      className="py-20 sm:py-24 bg-slate-900 border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollLitText className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 text-yellow-300 bg-yellow-400/15 border border-yellow-400/30 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            <Car className="w-3.5 h-3.5 text-yellow-400" />
            Our Taxi Fleet
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Cabs Ready for Himachal Roads
          </h2>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            Choose from hatchbacks, sedans, SUVs, and tempo travellers based on
            your group size and luggage.
          </p>
        </ScrollLitText>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fleetData.map((cab, idx) => (
            <SpotlightTiltCard key={idx} className="h-full">
              <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-md hover:border-yellow-400/40 hover:shadow-xl transition flex flex-col justify-between h-full">
                <div>
                  <div className="h-44 overflow-hidden">
                    <img
                      src={cab.image}
                      alt={cab.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-yellow-300 bg-yellow-400/15 border border-yellow-400/30 px-2.5 py-0.5 rounded-full">
                        {cab.category}
                      </span>
                      <span className="text-xs font-bold text-yellow-400">
                        {cab.startingFrom}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{cab.name}</h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {cab.note}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-yellow-400" />
                        {cab.seating}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-yellow-400" />
                        {cab.luggage}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 relative z-20">
                  <MagneticButton className="w-full">
                    <button
                      type="button"
                      onClick={() => handleBookCab(cab.name, cab.category)}
                      className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 text-sm font-semibold py-2.5 rounded-xl transition cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Book Cab on WhatsApp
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