"use client";
import { useState } from "react";
import {
  MapPin,
  Calendar,
  Send,
  ShieldCheck,
  Phone,
  Mail,
  Snowflake,
  ArrowDown,
} from "lucide-react";
import MagneticButton from "./MagneticButton";

const WHATSAPP_NUMBER = "917018563868";
const BUSINESS_PHONE = "+917018563868";
const BUSINESS_PHONE_DISPLAY = "+91 70185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";

const PRIMARY_BANNER_IMG =
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=85";

const SNOW_BUBBLES = [
  { left: "4%", size: 6, duration: "9s", delay: "0s", drift: "18px", opacity: 0.75 },
  { left: "10%", size: 10, duration: "13s", delay: "-3s", drift: "-22px", opacity: 0.55 },
  { left: "16%", size: 5, duration: "8s", delay: "-5s", drift: "14px", opacity: 0.8 },
  { left: "22%", size: 12, duration: "14s", delay: "-2s", drift: "26px", opacity: 0.45 },
  { left: "28%", size: 7, duration: "10s", delay: "-7s", drift: "-16px", opacity: 0.7 },
  { left: "34%", size: 9, duration: "12s", delay: "-4s", drift: "20px", opacity: 0.6 },
  { left: "40%", size: 5, duration: "8.5s", delay: "-1s", drift: "-12px", opacity: 0.85 },
  { left: "46%", size: 11, duration: "13.5s", delay: "-6s", drift: "24px", opacity: 0.5 },
  { left: "52%", size: 6, duration: "9.5s", delay: "-8s", drift: "-18px", opacity: 0.75 },
  { left: "58%", size: 8, duration: "11s", delay: "-2.5s", drift: "16px", opacity: 0.65 },
  { left: "64%", size: 13, duration: "15s", delay: "-5.5s", drift: "-25px", opacity: 0.45 },
  { left: "70%", size: 6, duration: "9s", delay: "-3.5s", drift: "15px", opacity: 0.8 },
  { left: "76%", size: 10, duration: "12.5s", delay: "-7.5s", drift: "-20px", opacity: 0.55 },
  { left: "82%", size: 5, duration: "8s", delay: "-4.5s", drift: "12px", opacity: 0.85 },
  { left: "88%", size: 9, duration: "11.5s", delay: "-1.5s", drift: "-19px", opacity: 0.65 },
  { left: "94%", size: 7, duration: "10.5s", delay: "-6.5s", drift: "21px", opacity: 0.7 },
];

export default function Hero() {
  const [pickup, setPickup] = useState("Joginder Nagar");
  const [drop, setDrop] = useState("");
  const [date, setDate] = useState("");
  const [carType, setCarType] = useState("Swift Dzire (4+1)");

  const handleWhatsAppBooking = (e) => {
    e.preventDefault();
    const message = `Hello Badwal Tour & Travel,%0AI would like to book a taxi:%0A• Pickup: ${pickup}%0A• Drop / Route: ${drop || "Not specified"}%0A• Date: ${date || "Flexible"}%0A• Taxi Type: ${carType}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] md:min-h-[96vh] flex items-center bg-slate-950 text-white py-20 md:py-28 overflow-hidden"
    >
      {/* Mountain Banner Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url('${PRIMARY_BANNER_IMG}')`,
        }}
      />

      {/* Dark Slate Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-slate-950/90 via-slate-900/75 to-slate-950/90 pointer-events-none"
      />

      {/* Falling Snow Bubbles Layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none z-[2]"
      >
        {SNOW_BUBBLES.map((flake, idx) => (
          <span
            key={idx}
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animation: `heroSnowFall ${flake.duration} linear ${flake.delay} infinite`,
              ["--snow-drift"]: flake.drift,
            }}
            className="absolute -top-6 rounded-full bg-yellow-200 shadow-[0_0_10px_rgba(250,204,21,0.75)]"
          />
        ))}
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 backdrop-blur-md border border-yellow-400/35 text-yellow-300 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium">
            <ShieldCheck className="w-4 h-4" />
            24/7 Taxi Service • Joginder Nagar, Himachal Pradesh
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06]">
            Explore Himachal with{" "}
            <span className="text-yellow-400">Badwal Tour & Travel</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl leading-relaxed">
            Dependable cabs and custom tour rides from Joginder Nagar to Barot
            Valley, Bir Billing, Manali, Dharamshala, and Chandigarh or Delhi
            Airport—backed by seasoned local mountain drivers.
          </p>

          {/* Quick Stats Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-xl pt-1">
            <div className="rounded-2xl bg-slate-900/90 backdrop-blur-md border border-yellow-400/20 p-4">
              <p className="text-xl sm:text-2xl font-bold text-yellow-400">
                24/7
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                Cab Availability
              </p>
            </div>
            <div className="rounded-2xl bg-slate-900/90 backdrop-blur-md border border-yellow-400/20 p-4">
              <p className="text-xl sm:text-2xl font-bold text-yellow-400">
                Local Hill
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                Expert Drivers
              </p>
            </div>
            <div className="rounded-2xl bg-slate-900/90 backdrop-blur-md border border-yellow-400/20 p-4">
              <p className="text-xl sm:text-2xl font-bold text-yellow-400">
                Instant
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                WhatsApp Quotes
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3.5 pt-2">
            <MagneticButton>
              <a
                href={`tel:${BUSINESS_PHONE}`}
                className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base transition shadow-lg"
              >
                <Phone className="w-4 h-4" />
                Call {BUSINESS_PHONE_DISPLAY}
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={`mailto:${BUSINESS_EMAIL}`}
                className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-yellow-400/30 text-yellow-300 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base transition"
              >
                <Mail className="w-4 h-4 text-yellow-400" />
                {BUSINESS_EMAIL}
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right Dark Slate Booking Card */}
        <div className="lg:col-span-5 bg-slate-900/95 backdrop-blur-md text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl border border-yellow-400/25">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-2xl font-bold text-white">Book a Taxi Now</h2>
            <Snowflake className="w-5 h-5 text-yellow-400" />
          </div>
          <p className="text-sm text-slate-400 mb-5">
            Enter your trip details for quick fare & WhatsApp booking
          </p>

          <form onSubmit={handleWhatsAppBooking} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                Pickup Location
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-yellow-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-950"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                Drop Location / Tour Destination
              </label>
              <input
                type="text"
                placeholder="e.g. Barot, Bir Billing, Manali, Chandigarh"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-950"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                  Travel Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-yellow-400/80 absolute left-3 top-3" />
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-9 pr-2 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-950"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                  Select Taxi
                </label>
                <select
                  value={carType}
                  onChange={(e) => setCarType(e.target.value)}
                  className="w-full px-2.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-950"
                >
                  <option>Alto / WagonR (4+1)</option>
                  <option>Swift Dzire (4+1)</option>
                  <option>Maruti Ertiga (6+1)</option>
                  <option>Innova Crysta (7+1)</option>
                  <option>Tempo Traveller (12/17 Seater)</option>
                </select>
              </div>
            </div>

            <MagneticButton className="w-full">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold py-3.5 rounded-xl transition shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Book Taxi on WhatsApp
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <a
        href="#why-us"
        className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-yellow-400 transition absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
      >
        <span>Scroll to Explore More</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </a>

      {/* Snow Bubbles Keyframes */}
      <style jsx>{`
        @keyframes heroSnowFall {
          0% {
            transform: translate3d(0, -10%, 0) scale(0.85);
          }
          50% {
            transform: translate3d(var(--snow-drift, 16px), 52vh, 0) scale(1.05);
          }
          100% {
            transform: translate3d(calc(var(--snow-drift, 16px) * -0.4), 108vh, 0)
              scale(0.9);
          }
        }
      `}</style>
    </section>
  );
}