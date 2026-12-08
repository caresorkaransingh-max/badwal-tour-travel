"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ArrowRight,
  Globe,
} from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import SpotlightTiltCard from "@/components/SpotlightTiltCard";
import ScrollLitText from "@/components/ScrollLitText";

const WHATSAPP_NUMBER = "919805493778";
const WHATSAPP_DISPLAY = "+91 98054 93778";
const CALL_PHONE = "+917018563868";
const CALL_PHONE_DISPLAY = "070185 63868";
const BUSINESS_EMAIL = "parveen92jnr@gmail.com";
const FACEBOOK_URL =
  "https://www.facebook.com/p/Badwal-Tour-Travel-100076809162327/";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("Joginder Nagar");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [serviceType, setServiceType] = useState("Taxi / Cab Booking");
  const [notes, setNotes] = useState("");

  const buildInquiryText = () => {
    return [
      "Hello Badwal Tour & Travel,",
      `Name: ${name || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      `Service: ${serviceType}`,
      `Pickup: ${pickup || "Not provided"}`,
      `Destination / Route: ${destination || "Not provided"}`,
      `Travel Date: ${travelDate || "Flexible"}`,
      `Notes: ${notes || "None"}`,
    ].join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(buildInquiryText());
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  const handleEmailInquiry = () => {
    const subject = encodeURIComponent(
      `Trip Inquiry (${serviceType}) - Badwal Tour & Travel`
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Banner */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <Phone className="w-4 h-4" />
            24/7 Support • Joginder Nagar, Himachal Pradesh
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Contact{" "}
                <span className="text-yellow-400">Badwal Tour & Travel</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Reach out for cab availability, route fares, custom Himachal tour
                packages, or airport and railway transfers from Joginder Nagar.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <MagneticButton>
                <a
                  href={`tel:${CALL_PHONE}`}
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-3 rounded-xl text-sm font-semibold transition shadow"
                >
                  <Phone className="w-4 h-4" />
                  Call {CALL_PHONE_DISPLAY}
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
                  href="/taxi"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  Taxi Fleet
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + Inquiry Form */}
      <section className="py-14 sm:py-18 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <SpotlightTiltCard>
              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-6 shadow-md space-y-5">
                <ScrollLitText>
                  <span className="text-yellow-400 font-semibold text-xs uppercase tracking-wider">
                    Get in Touch
                  </span>
                  <h2 className="text-2xl font-bold text-white mt-1">
                    Direct Contact Information
                  </h2>
                  <p className="text-sm text-slate-400 mt-1">
                    Call, email, or message on WhatsApp for quick trip
                    assistance.
                  </p>
                </ScrollLitText>

                <div className="space-y-4 text-sm">
                  <a
                    href={`tel:${CALL_PHONE}`}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-yellow-400/90">
                        Phone / Call
                      </p>
                      <p className="font-bold text-white mt-0.5">
                        {CALL_PHONE_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-yellow-400/90">
                        WhatsApp
                      </p>
                      <p className="font-bold text-white mt-0.5">
                        {WHATSAPP_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-yellow-400 text-slate-950 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-yellow-400/90">
                        Email Address
                      </p>
                      <p className="font-bold text-white mt-0.5 break-all">
                        {BUSINESS_EMAIL}
                      </p>
                    </div>
                  </a>

                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-yellow-400/35 transition"
                  >
                    <div className="w-10 h-10 rounded-lg bg-slate-950 border border-yellow-400/30 text-yellow-400 flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-yellow-400/90">
                        Facebook Page
                      </p>
                      <p className="font-bold text-white mt-0.5">
                        Badwal Tour & Travel
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="w-10 h-10 rounded-lg bg-slate-950 border border-yellow-400/30 text-yellow-400 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-yellow-400/90">
                        Location
                      </p>
                      <p className="font-bold text-white mt-0.5">
                        Joginder Nagar, District Mandi, Himachal Pradesh
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="w-10 h-10 rounded-lg bg-slate-950 border border-yellow-400/30 text-yellow-400 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase text-yellow-400/90">
                        Service Hours
                      </p>
                      <p className="font-bold text-white mt-0.5">
                        Open 24/7 for Taxi & Tour Bookings
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightTiltCard>
          </div>

          {/* Right Column: Trip Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-md">
            <ScrollLitText>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Send a Trip or Cab Inquiry
              </h2>
              <p className="text-sm text-slate-400 mt-1 mb-6">
                Share your travel plan below and send it directly via WhatsApp or
                email.
              </p>
            </ScrollLitText>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    Service Type
                  </label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-900"
                  >
                    <option>Taxi / Cab Booking</option>
                    <option>Himachal Tour Package</option>
                    <option>Airport / Railway Transfer</option>
                    <option>Custom Group Trip</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    Travel Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white focus:outline-none focus:border-yellow-400 bg-slate-900"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    required
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                    Drop Location / Tour Route
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Barot, Bir Billing, Manali, Chandigarh"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-yellow-400/90 mb-1">
                  Additional Details (Passengers, Cab Preference, Days)
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about number of passengers, preferred vehicle, or itinerary requirements..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-700 rounded-xl text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-yellow-400 bg-slate-900"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <MagneticButton className="flex-1">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 font-semibold text-sm py-3.5 px-5 rounded-xl transition shadow cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send via WhatsApp
                  </button>
                </MagneticButton>

                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleEmailInquiry}
                    className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 font-semibold text-sm py-3.5 px-5 rounded-xl transition cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-yellow-400" />
                    Send via Email
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}