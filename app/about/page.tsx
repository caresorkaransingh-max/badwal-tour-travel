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
];

const milestones = [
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
];

export default function AboutPage() {
  const whatsappInquiryUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello Badwal Tour & Travel, I would like to know more about your taxi and tour services."
  )}`;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Banner */}
      <section className="bg-slate-950 text-white py-14 sm:py-18 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            About Badwal Tour & Travel • Joginder Nagar, Himachal Pradesh
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
                Trusted Hill Travel from{" "}
                <span className="text-yellow-400">Joginder Nagar</span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Badwal Tour & Travel is dedicated to safe, comfortable, and
                well-paced road travel across Himachal Pradesh and neighboring
                routes—combining local familiarity with dependable cab service.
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
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  Contact Us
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
              Our Story & Approach
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              Built on Local Knowledge, Punctuality, and Care
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Traveling through Himachal Pradesh is about more than reaching a
              destination—it is about enjoying winding pine roads, river
              valleys, and mountain passes without stress. Operating from
              Joginder Nagar in District Mandi, Badwal Tour & Travel helps
              visitors and local travelers move smoothly between valleys,
              hill towns, and major travel hubs.
            </p>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Whether guests are heading to Barot Valley for quiet nature time,
              Bir Billing for adventure and monasteries, Manali or Dharamshala
              for a multi-day tour, or catching a flight or train in Chandigarh
              or Delhi, we focus on clear communication and steady driving.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton>
                <Link
                  href="/taxi"
                  className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-slate-950 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  Explore Taxi Fleet
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 bg-slate-950 border border-slate-700 hover:border-yellow-400/40 text-yellow-300 px-5 py-3 rounded-xl text-sm font-semibold transition"
                >
                  Browse Tour Routes
                </Link>
              </MagneticButton>
            </div>
          </ScrollLitText>

          <div className="lg:col-span-5 grid sm:grid-cols-1 gap-4">
            {milestones.map((item, idx) => (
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
              Why Travelers Trust Us
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1">
              What Sets Badwal Tour & Travel Apart
            </h2>
          </ScrollLitText>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((feature, index) => {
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
              <h3 className="text-xl sm:text-2xl font-bold">
                Planning a Trip from Joginder Nagar?
              </h3>
              <p className="text-sm text-slate-300 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-yellow-400" />
                  {BUSINESS_PHONE_DISPLAY}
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
                  Chat on WhatsApp
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-block bg-slate-950 hover:bg-slate-800 border border-yellow-400/30 text-yellow-300 font-semibold text-sm px-5 py-3 rounded-xl transition"
                >
                  Contact Page
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}