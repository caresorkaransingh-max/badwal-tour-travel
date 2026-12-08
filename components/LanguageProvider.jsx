"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "badwal_tour_lang";
const EVENT_NAME = "badwal-lang-change";

const translations = {
  en: {
    trustBadge: "Verified Local Hill Drivers • Clean & Insured Cabs",
    driverExp: "Experienced Mountain Drivers",
    driverExpDesc:
      "Familiar with Barot, Bir Billing, Manali, Dharamshala, and highway routes.",
    vehicleCheck: "Verified & Road-Ready Cabs",
    vehicleCheckDesc:
      "Regularly checked hatchbacks, sedans, SUVs, and tempo travellers for hill travel.",
    dispatch247: "24/7 Joginder Nagar Support",
    dispatch247Desc:
      "Direct call and WhatsApp booking assistance for local and outstation trips.",
  },
  hi: {
    trustBadge: "अनुभवी पहाड़ी ड्राइवर • साफ़ और जांची-परखी गाड़ियां",
    driverExp: "पहाड़ी रास्तों के अनुभवी ड्राइवर",
    driverExpDesc:
      "बरोट, बीर बिलिंग, मनाली, धर्मशाला और हाईवे रूट्स की पूरी जानकारी।",
    vehicleCheck: "जांची-परखी और सुरक्षित गाड़ियां",
    vehicleCheckDesc:
      "पहाड़ी सफर के लिए हैचबैक, सेडान, SUV और टेम्पो ट्रैवलर नियमित जांच के साथ।",
    dispatch247: "24/7 जोगिंदर नगर सहायता",
    dispatch247Desc:
      "लोकल और आउटस्टेशन ट्रिप्स के लिए सीधे कॉल और WhatsApp बुकिंग सुविधा।",
  },
};

function readInitialLang() {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

function writeLang(nextLang) {
  const target = nextLang === "hi" ? "hi" : "en";
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: target }));
  }
  return target;
}

const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    setLangState(readInitialLang());

    const handleChange = (e) => {
      const next = e?.detail === "hi" ? "hi" : "en";
      setLangState(next);
    };

    const handleStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setLangState(e.newValue === "hi" ? "hi" : "en");
      }
    };

    window.addEventListener(EVENT_NAME, handleChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, handleChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const setLang = (nextLang) => {
    const updated = writeLang(nextLang);
    setLangState(updated);
  };

  const toggleLang = () => {
    setLang(lang === "hi" ? "en" : "hi");
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: translations[lang] || translations.en,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  const [lang, setLangState] = useState(() => ctx?.lang || readInitialLang());

  useEffect(() => {
    if (ctx?.lang && ctx.lang !== lang) {
      setLangState(ctx.lang);
    }
  }, [ctx?.lang]);

  useEffect(() => {
    setLangState(readInitialLang());

    const handleChange = (e) => {
      const next = e?.detail === "hi" ? "hi" : "en";
      setLangState(next);
    };

    window.addEventListener(EVENT_NAME, handleChange);
    return () => window.removeEventListener(EVENT_NAME, handleChange);
  }, []);

  const setLang = (nextLang) => {
    const updated = writeLang(nextLang);
    setLangState(updated);
    if (ctx?.setLang) {
      ctx.setLang(updated);
    }
  };

  const toggleLang = () => {
    setLang(lang === "hi" ? "en" : "hi");
  };

  return {
    lang,
    setLang,
    toggleLang,
    t: translations[lang] || translations.en,
  };
}

export default LanguageProvider;