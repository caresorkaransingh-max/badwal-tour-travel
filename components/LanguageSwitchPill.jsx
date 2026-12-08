"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitchPill() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="relative z-30 inline-flex items-center rounded-full bg-slate-900 border border-yellow-400/40 p-0.5 select-none shrink-0"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setLang("hi");
        }}
        className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wide transition cursor-pointer ${
          lang === "hi"
            ? "bg-yellow-400 text-slate-950 shadow-sm"
            : "text-slate-300 hover:text-yellow-300"
        }`}
      >
        हिंदी
      </button>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setLang("en");
        }}
        className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wide transition cursor-pointer ${
          lang === "en"
            ? "bg-yellow-400 text-slate-950 shadow-sm"
            : "text-slate-300 hover:text-yellow-300"
        }`}
      >
        EN
      </button>
    </div>
  );
}