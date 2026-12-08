"use client";

import { ShieldCheck, Compass, Clock, Languages } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import SpotlightTiltCard from "./SpotlightTiltCard";
import ScrollLitText from "./ScrollLitText";

export default function TrustDetails() {
  const { t, toggleLang } = useLanguage();

  const items = [
    {
      icon: Compass,
      title: t.driverExp,
      desc: t.driverExpDesc,
    },
    {
      icon: ShieldCheck,
      title: t.vehicleCheck,
      desc: t.vehicleCheckDesc,
    },
    {
      icon: Clock,
      title: t.dispatch247,
      desc: t.dispatch247Desc,
    },
  ];

  return (
    <section className="py-14 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <ScrollLitText>
            <span className="inline-flex items-center gap-1.5 text-yellow-300 bg-yellow-400/15 border border-yellow-400/30 px-3.5 py-1 rounded-full text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-yellow-400" />
              {t.trustBadge}
            </span>
          </ScrollLitText>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-2 self-start sm:self-auto bg-slate-950 hover:bg-slate-800 border border-yellow-400/35 text-yellow-300 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            <Languages className="w-4 h-4 text-yellow-400" />
            <span>{t.toggleLabel}</span>
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SpotlightTiltCard key={idx} className="h-full">
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 h-full">
                  <div className="w-10 h-10 rounded-xl bg-yellow-400 text-slate-950 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </SpotlightTiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}